export type Concept = {
  id: string;
  label: string;
  question: string;
  answer: string;
  detail: string;
  refs: string;
  pages?: number[];
  comparison?: [string, string][];
};
export function allReferences(c: Concept) {
  return [
    ...new Set([
      ...c.refs.split(' + '),
      ...(c.comparison ?? []).map(([source]) => source),
    ]),
  ]
    .filter(Boolean)
    .join(' + ');
}
export type Group = { title: string; cards: Concept[] };
export type Topic = {
  id: string;
  title: string;
  summary: string;
  groups: Group[];
};
export type Section = {
  id: string;
  title: string;
  summary: string;
  category: string;
  topics: Topic[];
};
export const categories: Record<string, string[]> = {
  Disorders: [
    'depression',
    'bipolar',
    'psychosis',
    'anxiety',
    'ocd',
    'trauma',
    'personality',
    'eating',
    'substances',
    'sleep',
    'somatic',
    'sexuality',
  ],
  Lifespan: [
    'development',
    'childhood',
    'lifespan',
    'perinatal',
    'geriatrics',
    'late-life',
  ],
  Treatments: [
    'pharmacology',
    'antipsychotics',
    'stabilizers',
    'psychotherapy',
    'ect',
  ],
  Practice: [
    'assessment',
    'emergencies',
    'medical',
    'forensics',
    'ethics',
    'professional',
  ],
  Foundations: ['neuroscience', 'studies', 'research', 'epidemiology'],
};
export const sectionOrder = Object.values(categories).flat();

export function compile(file: string): Section {
  let section!: Section,
    topic!: Topic,
    group!: Group,
    source = '';
  const keys = new Set<string>();
  for (const [i, line] of file.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const fields = line.split('|').map((x) => x.trim());
    const [name, title, summary, answer, detail = '', refs = source] = fields;
    const assert = (ok: unknown) => {
      if (!ok)
        throw new Error(
          `Invalid entry at line ${i + 1}: ${line.slice(0, 110)}`,
        );
    };
    if (line.startsWith('### ')) {
      assert(fields.length === 2 && title && name.length > 4);
      group = { title: name.slice(4), cards: [] };
      topic.groups.push(group);
      source = title;
      continue;
    }
    const key = name.replace(/^#+ /, '');
    assert(/^[a-z0-9-]+$/.test(key) && summary && title);
    if (line.startsWith('# ')) {
      const category = Object.keys(categories).find((c) =>
        categories[c].includes(key),
      );
      assert(!section && fields.length === 3 && category);
      section = { id: key, title, summary, category: category!, topics: [] };
    } else if (line.startsWith('## ')) {
      assert(fields.length === 3);
      topic = { id: section.id + '/' + key, title, summary, groups: [] };
      assert(!keys.has(topic.id));
      keys.add(topic.id);
      section.topics.push(topic);
      source = '';
    } else {
      const id = topic.id + '/' + key;
      assert(fields.length <= 6 && answer && refs && source && !keys.has(id));
      keys.add(id);
      group.cards.push({
        id,
        label: title,
        question: summary,
        answer,
        detail,
        refs,
      });
    }
  }
  if (
    !section.topics.length ||
    section.topics.some(
      (t) => !t.groups.length || t.groups.some((g) => !g.cards.length),
    )
  )
    throw new Error('Empty deck');
  return section;
}
export type Entry = Section | Topic | Concept;
// The first permanent card anchors a reading group, independent of its
// displayed heading or position. These subsets never create new memories.
export function partKey(topicId: string, group?: Group) {
  return group
    ? topicId + '/part/' + group.cards[0].id.split('/')[2]
    : topicId + '/related';
}
export function indexContent(
  sections: Section[],
  shared: Record<string, string[]> = {},
) {
  const alsoIn = new Map<string, string[]>();
  const items = new Map<string, Entry>(),
    decks = new Map<string, string[]>(),
    concepts = new Map<string, Concept>();
  const parts = new Map<
    string,
    { title: string; ids: string[]; back: string }
  >();
  const all: string[] = [];
  const streams: string[][] = [];
  for (const section of sections) {
    items.set(section.id, section);
    const sectionCards: string[] = [];
    decks.set(section.id, sectionCards);
    streams.push(sectionCards);
    for (const topic of section.topics) {
      items.set(topic.id, topic);
      const topicCards: string[] = [];
      decks.set(topic.id, topicCards);
      for (const group of topic.groups) {
        const ids = group.cards.map((c) => c.id);
        parts.set(partKey(topic.id, group), {
          title: group.title,
          ids,
          back: ids[0],
        });
        for (const card of group.cards) {
          concepts.set(card.id, card);
          items.set(card.id, card);
          topicCards.push(card.id);
          sectionCards.push(card.id);
        }
      }
    }
  }
  // The global new-card order cycles through the canonical sections. Attach
  // cross-references afterwards so one concept can only enter the stream once.
  for (let offset = 0; all.length < concepts.size; offset++) {
    for (const stream of streams)
      if (offset < stream.length) all.push(stream[offset]);
  }
  for (const [topic, links] of Object.entries(shared)) {
    const section = topic.split('/')[0];
    if (!decks.has(topic) || !topic.includes('/'))
      throw new Error('Unknown topic ' + topic);
    if (links.length)
      parts.set(partKey(topic), {
        title: 'Related concepts',
        ids: links,
        back: topic,
      });
    for (const id of links) {
      if (!concepts.has(id) || decks.get(topic)!.includes(id))
        throw new Error('Invalid shared card ' + id + ' in ' + topic);
      decks.get(topic)!.push(id);
      if (!decks.get(section)!.includes(id)) decks.get(section)!.push(id);
      alsoIn.set(id, [...(alsoIn.get(id) ?? []), topic]);
    }
  }
  decks.set('', all);
  return { sections, items, decks, concepts, all, shared, alsoIn, parts };
}
export type Library = ReturnType<typeof indexContent>;
export function studyIds(data: Library, id: string) {
  return data.decks.get(id) ?? data.parts.get(id)?.ids;
}
