import { WikiSearch, loadWikiText, type WikiHit } from './wiki-search.ts';
import type { Library, Section } from './curriculum.ts';
import { indexContent } from './curriculum.ts';
import {
  currentSearch,
  loadSearch,
  navigationSearch,
  type SearchIndex,
} from './search.ts';

export type Query = {
  text: string;
  section?: string;
  source?: string;
  collection?: string[];
  counts?: boolean;
  wiki?: boolean;
};
export type Request = { id: number; query?: Query };
export type Start = { version: string; catalogue: ArrayBuffer };
export type Reply = {
  id: number;
  complete: boolean;
  limited?: boolean;
  ids: string[];
  highlight: string;
  counts?: Map<string, number>;
  articles?: Map<string, WikiHit>;
};
export function readCatalogue(bytes: ArrayBuffer) {
  const { sections, shared } = JSON.parse(new TextDecoder().decode(bytes)) as {
    sections: Section[];
    shared: Record<string, string[]>;
  };
  return indexContent(sections, shared);
}

// Both the worker and the in-page fallback use exactly the same ranking.
// A provisional match can open a topic while the larger index loads. Personal
// collections and citation counts always wait for the complete index.
export function searchRunner(
  data: Library,
  version: string,
  deliver: (reply: Reply) => void,
) {
  const pending = new Map<number, Query>();
  let directory: WikiSearch | undefined;
  let reading: Promise<void> | undefined;
  let ready = false;

  function answer(id: number, q: Query, index: SearchIndex, complete: boolean) {
    let articles: ReturnType<WikiSearch['find']> | undefined;
    if (q.wiki || q.collection?.some((k) => k.startsWith('wiki/'))) {
      directory ??= new WikiSearch(data);
      articles = directory.find(q, index);
      if (q.wiki) {
        deliver({ id, ...articles, complete, limited: complete && !ready });
        return;
      }
    }
    const hit = index.lookup(
      q.text,
      q.section,
      q.source,
      q.collection ? new Set(q.collection) : undefined,
    );
    const counts = q.counts ? new Map<string, number>() : undefined;
    if (counts)
      for (const key of hit.ids) {
        for (const ref of index.rows.get(key)!.refs)
          counts.set(ref, (counts.get(ref) ?? 0) + 1);
      }
    if (articles && q.collection) {
      const matches = new Set([...articles.ids, ...hit.ids]);
      hit.ids = q.collection.filter((k) => matches.has(k));
    }
    deliver({ id, ids: hit.ids, highlight: hit.highlight, counts, complete });
  }
  function respond(id: number, q: Query, index: SearchIndex) {
    const needsText =
      q.wiki || q.collection?.some((k) => k.startsWith('wiki/'));
    if (needsText && !ready) {
      pending.set(id, q);
      directory ??= new WikiSearch(data);
      // Only download article text when a learner searches it. If an
      // asset is offline, the directory and clinical index still work.
      reading ??= loadWikiText(directory, index).then(
        () => {
          ready = true;
        },
        () => {
          directory = new WikiSearch(data);
          directory.addClinicalReferences(index);
          reading = undefined;
        },
      );
      void reading.then(() => {
        if (pending.delete(id)) answer(id, q, index, true);
      });
      if (!q.collection && !q.counts && !q.source) answer(id, q, index, false);
      return;
    }
    pending.delete(id);
    answer(id, q, index, true);
  }
  void loadSearch(data, version).then((index) => {
    for (const [id, query] of pending) respond(id, query, index);
  });
  return ({ id, query }: Request) => {
    if (!query) {
      pending.delete(id);
      return;
    }
    const index = currentSearch(data);
    if (index) {
      respond(id, query, index);
      return;
    }
    pending.set(id, query);
    if (!query.collection && !query.counts && !query.source)
      answer(id, query, navigationSearch(data), false);
  };
}
