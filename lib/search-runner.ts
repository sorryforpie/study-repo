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
};
export type Request = { id: number; query?: Query };
export type Start = { version: string; catalogue: ArrayBuffer };
export type Reply = {
  id: number;
  complete: boolean;
  ids: string[];
  highlight: string;
  counts?: Map<string, number>;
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
  function answer(id: number, q: Query, index: SearchIndex, complete: boolean) {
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
    deliver({ id, ...hit, counts, complete });
  }
  void loadSearch(data, version).then((index) => {
    for (const [id, query] of pending) answer(id, query, index, true);
    pending.clear();
  });
  return ({ id, query }: Request) => {
    if (!query) {
      pending.delete(id);
      return;
    }
    const index = currentSearch(data);
    if (index) {
      answer(id, query, index, true);
      return;
    }
    pending.set(id, query);
    if (!query.collection && !query.counts)
      answer(id, query, navigationSearch(data), false);
  };
}
