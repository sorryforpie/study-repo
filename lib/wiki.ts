import type { Library } from './curriculum.ts';

// Article identities use the first topic's permanent key. Aliases in the
// directory and section titles can change without invalidating bookmarks.
export type WikiLine = [to: string, text: string, keys: string[]];
export type Passage = { text: string; keys: string[] };
export type WikiBlock =
  | { kind: 'prose'; passage: Passage }
  | { kind: 'heading'; id: string; title: string }
  | { kind: 'list'; items: Passage[] }
  | { kind: 'table'; columns: string[]; rows: Passage[] };

export type WikiTopic = { id: string; title: string };
export type WikiEntry = {
  id: string;
  title: string;
  aliases: string[];
  topics: WikiTopic[];
};
export type WikiPart = WikiTopic & { blocks: WikiBlock[] };
export type WikiArticle = WikiEntry & {
  lead: Passage[];
  parts: WikiPart[];
  related: string[];
};
export type WikiCatalogue = {
  version: string;
  entries: WikiEntry[];
};

export const wikiKey = (id: string) => 'wiki/' + id;
export const wikiUrl = (id = '') => '#/wiki' + (id ? '/' + id : '');
export const comparisonAnchor = (card: string, row: number) =>
  card.replace(/\/([^/]+)$/, '/~c$1.' + row);

export function validComparison(data: Library, id: string) {
  const m = id.match(/^([^/]+\/[^/]+)\/~c([a-z0-9-]+)\.(\d+)$/);
  if (!m) return false;
  const key = m[1] + '/' + m[2];
  return (
    !!data.concepts.get(key)?.comparison?.[Number(m[3])] &&
    comparisonAnchor(key, Number(m[3])) === id
  );
}
export const wikiPlain = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replaceAll('**', '')
    .replace(/ *\| */g, ' · ');

export function passages(block: WikiBlock): Passage[] {
  switch (block.kind) {
    case 'heading':
      return [];
    case 'prose':
      return [block.passage];
    case 'table':
      return block.rows;
    case 'list':
      return block.items;
  }
}

export function wikiDirectory(entries: WikiEntry[]) {
  const byTopic = new Map<string, WikiEntry>();
  const byKey = new Map<string, WikiEntry>();
  const chapters = new Map<string, WikiEntry[]>();
  for (const entry of entries) {
    const chapter = entry.id.split('/')[0];
    if (!chapters.has(chapter)) chapters.set(chapter, []);
    chapters.get(chapter)!.push(entry);
    byKey.set(wikiKey(entry.id), entry);
    for (const topic of entry.topics) byTopic.set(topic.id, entry);
  }
  return { byTopic, byKey, chapters, entries };
}

export function addArticleDecks(data: Library, entries: WikiEntry[]) {
  // Subsets belong to the reader. They never add a review or an extra
  // appearance of a shared card to any other deck.
  for (const entry of entries) {
    const key = wikiKey(entry.id);
    const cards = new Set(
      entry.topics.flatMap((t) => data.decks.get(t.id) ?? []),
    );
    data.parts.set(key, { title: entry.title, ids: [...cards], back: key });
  }
}
