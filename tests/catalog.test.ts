import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  indexContent,
  partKey,
  studyIds,
  type Section,
} from '../lib/curriculum.ts';
import { verifyIds } from '../scripts/ids.ts';

const text = readFileSync('public/curriculum.json', 'utf8');
const { sections, shared } = JSON.parse(text) as {
  sections: Section[];
  shared: Record<string, string[]>;
};
const catalogue = indexContent(sections, shared);
const ids: string[] = JSON.parse(readFileSync('.generated/ids.json', 'utf8'));

void test('the permanent register rejects removed IDs but allows additional cards and reordering', () => {
  assert.deepEqual(verifyIds(ids), []);
  assert.deepEqual(verifyIds([...catalogue.all].reverse()), []);
  const extra = 'bipolar/diagnosis/additional-example';
  assert.deepEqual(verifyIds([...ids, extra]), [extra]);
  assert.throws(
    () => verifyIds(catalogue.all.slice(1)),
    /Restore permanent card IDs/,
  );
});

void test('every deck and the global queue include each member exactly once', () => {
  assert.deepEqual(ids, [...catalogue.items.keys()]);
  assert.equal(catalogue.all.length, catalogue.concepts.size);
  for (const [name, deck] of catalogue.decks) {
    assert(deck.length, name);
    assert.equal(deck.length, new Set(deck).size, name);
    for (const key of deck) assert(catalogue.concepts.has(key), key);
  }
  for (const [topic, links] of Object.entries(shared)) {
    for (const card of links) {
      assert(catalogue.alsoIn.get(card)?.includes(topic), card);
      assert(catalogue.decks.get(topic)?.includes(card), topic + ' ' + card);
      assert(
        catalogue.decks.get(topic.split('/')[0])?.includes(card),
        topic + ' ' + card,
      );
    }
  }
});

void test('the public reader retains every prompt while excluding private labels and editorial introductions', () => {
  const privateData = JSON.parse(
    readFileSync('.generated/editorial.json', 'utf8'),
  );
  const editorial = indexContent(privateData.sections, privateData.shared);
  assert(
    !/personal notes|master summary notes|exam random facts|osce notes|"summary":/i.test(
      text,
    ),
  );
  assert.deepEqual(editorial.all, catalogue.all);
  for (const [id, card] of editorial.concepts) {
    const visible = catalogue.concepts.get(id)!;
    assert.equal(visible.question, card.question, id);
    assert.equal(visible.answer, card.answer, id);
    assert.equal(visible.detail, card.detail, id);
    assert.deepEqual(
      visible.comparison?.map((r) => r[1]),
      card.comparison?.map((r) => r[1]),
      id,
    );
  }
});

void test('each reading group can be studied independently using existing card IDs', () => {
  const seen = new Set<string>();
  for (const section of catalogue.sections)
    for (const topic of section.topics) {
      const all: string[] = [];
      for (const group of topic.groups) {
        const key = partKey(topic.id, group);
        assert(!seen.has(key));
        seen.add(key);
        const part = catalogue.parts.get(key)!;
        assert.equal(group.title, part.title);
        assert.equal(part.back, group.cards[0].id);
        const subset = studyIds(catalogue, key)!;
        assert.deepEqual(
          subset,
          group.cards.map((c) => c.id),
        );
        all.push(...subset);
      }
      const shared = studyIds(catalogue, partKey(topic.id)) ?? [];
      assert.deepEqual(shared, catalogue.shared[topic.id] ?? []);
      assert.deepEqual([...all, ...shared], studyIds(catalogue, topic.id));
    }
  assert.equal(
    seen.size,
    catalogue.sections.flatMap((s) => s.topics).flatMap((t) => t.groups).length,
  );
});
