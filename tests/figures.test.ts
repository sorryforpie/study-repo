import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  charts,
  hypnogram,
  illustrateAfter,
  psychosisTiming,
  circuit,
  measures,
  placements,
  sleepMinutes,
  sleepStages,
  thoughtColumns,
  withdrawalPeriods,
} from '../lib/figures.ts';
import { guides } from '../lib/guides.ts';
import { doses } from '../lib/doses.ts';
import {
  antidepressants,
  classComparisons,
  forestScale,
  type Estimate,
} from '../lib/estimates.ts';
import { references } from '../lib/sources.ts';
import { indexContent } from '../lib/curriculum.ts';

const raw = JSON.parse(readFileSync('public/curriculum.json', 'utf8'));
const data = indexContent(raw.sections, raw.shared);
void test('each Wiki figure follows an existing passage in its own topic', () => {
  for (const [topic, card] of Object.entries(illustrateAfter)) {
    const key = topic + '/' + card;
    assert(data.concepts.has(key), key);
    assert(data.decks.get(topic)?.includes(key), topic);
  }
  for (const topic of Object.keys(charts))
    assert(illustrateAfter[topic], topic);
});

void test('the adult hypnogram separates latency and wake time from the four sleep percentages', () => {
  const periods = hypnogram();
  const totals = data.concepts.get('sleep/architecture/proportion')!.answer;
  assert.equal(periods.at(-1)?.end, 8 * 60);
  assert.equal(sleepMinutes() + sleepMinutes('awake'), 8 * 60);
  assert.equal(periods[0].end, 10);
  assert.equal(periods.filter((p) => p.key === 'awake').length, 3);
  for (const stage of sleepStages) {
    assert(data.concepts.has('sleep/architecture/' + stage.key));
    if (stage.key !== 'awake') {
      const share = (100 * sleepMinutes(stage.key)) / sleepMinutes();
      assert(totals.includes(stage.label + ' ' + share + '%'));
    }
  }
  const rem = periods.filter((p) => p.key === 'rem');
  assert.equal(rem[0].start - periods[0].end, 90);
  assert.deepEqual(
    rem.map((p) => p.end - p.start),
    [10, 16, 21, 30, 38],
  );
  for (const [i, p] of periods.entries()) {
    if (p.key === 'n3' || p.key === 'rem')
      assert.equal(periods[i - 1].key, 'n2');
  }
});

void test('the schematic makes independent psychosis and majority mood duration distinct', () => {
  const [schizoaffective, affective, schizophrenia] = psychosisTiming;
  for (const course of psychosisTiming) {
    assert(data.concepts.has('psychosis/schizoaffective/' + course.key));
    for (const [start, end] of [course.mood, course.psychosis])
      assert(start >= 0 && start < end && end <= 100);
  }
  assert(schizoaffective.mood[1] - schizoaffective.mood[0] > 50);
  assert(schizoaffective.psychosis[0] < schizoaffective.mood[1]);
  assert(schizoaffective.psychosis[1] > schizoaffective.mood[1]);
  assert.match(schizoaffective.detail, /at least two weeks/);
  assert(
    affective.psychosis[0] >= affective.mood[0] &&
      affective.psychosis[1] <= affective.mood[1],
  );
  assert(schizophrenia.mood[1] - schizophrenia.mood[0] < 50);
});
void test('dose grids link to shared cards and keep values tied to the correct source column', () => {
  for (const [topic, table] of Object.entries(doses)) {
    for (const view of table.views)
      for (const [name, chart, product, source, id] of view.rows) {
        const card = data.concepts.get(id);
        assert(data.decks.get(topic)?.includes(id), topic + ' ' + id);
        assert(card?.comparison, name);
        for (const [text, reference] of [
          [chart, table.guideline],
          [product, source],
        ]) {
          const row = card.comparison.find(([key]) =>
            references(key).some((s) => s.id === reference),
          );
          assert(row, id + ' ' + reference);
          const values = (s: string): string[] =>
            s.match(/\d+(?:\.\d+)?/g) ?? [];
          for (const n of values(text))
            assert(values(row[1]).includes(n), id + ' ' + reference + ' ' + n);
        }
      }
  }
});
void test('clinical comparisons link to existing cards and cited editions', () => {
  for (const [topic, guide] of Object.entries(guides)) {
    assert(data.decks.has(topic), topic);
    for (const view of guide.views) {
      const refs = new Set<string>();
      for (const [, , id] of view.rows) {
        const card = data.concepts.get(id);
        assert(card, id);
        assert(
          data.decks.get(topic)!.includes(id),
          topic + ' is missing ' + id,
        );
        for (const ref of references(card.refs)) refs.add(ref.id);
      }
      for (const citation of references(view.refs ?? ''))
        assert(
          refs.has(citation.id),
          topic + ' ' + view.name + ' ' + citation.id,
        );
    }
  }
});
void test('the right unilateral multiple follows final Table 8.1 for both pulse widths', () => {
  for (const { key, multiple, protocols } of placements) {
    assert(data.concepts.has('ect/placement/' + key));
    assert.equal(multiple, key === 'rul' ? 6 : 1.5);
    for (const [, rank, link] of protocols) {
      const card = data.concepts.get('depression/ect/' + link)!;
      assert(card.refs.includes('mddfinal Table 8.1'));
      assert(card.answer.includes(String(multiple) + ' times'));
      assert(rank.toLowerCase().startsWith(link));
    }
  }
  assert.equal(placements[0].protocols.length, 2);
  assert.match(
    data.concepts.get('ect/placement/tables')!.answer,
    /Six times.*both brief-pulse and ultrabrief/,
  );
});
void test('the withdrawal timeline uses CRISM intervals and the clock screen uses CCCDTD5', () => {
  for (const { key, from, to } of withdrawalPeriods) {
    const card = data.concepts.get('substances/withdrawal/' + key)!;
    assert(
      card.refs.includes('aud23') &&
        card.answer.includes(from + '–' + to + ' hours'),
    );
  }
  assert(
    data.concepts
      .get('geriatrics/cognitive-testing/mini-score')!
      .refs.includes('ccc5assessment Table 3'),
  );
});
void test('every plotted percentage appears on its linked fixed card', () => {
  for (const [topic, chart] of Object.entries(charts)) {
    for (const { key, values } of chart.series) {
      const card = data.concepts.get(topic + '/' + key);
      assert(card?.refs, topic + '/' + key);
      const rates = Array.from(
        (card.answer + ' ' + card.detail).matchAll(/(\d+(?:\.\d+)?)%/g),
        (m) => Number(m[1]),
      );
      for (const [name, percentage] of values) {
        assert(
          percentage >= 0 && percentage <= 100 && rates.includes(percentage),
          name + ' ' + percentage + ' ' + card.id,
        );
      }
    }
  }
});
void test('concept diagrams use existing card IDs and the diagnostic denominators agree with the text', () => {
  const links: Record<string, string[]> = {
    'psychotherapy/restructuring': thoughtColumns.map(([key]) => key),
    'psychotherapy/brief': ['conflict', 'persons', 'link'],
    'neuroscience/memory': [...circuit.map(([key]) => key), 'perforant'],
  };
  for (const [topic, keys] of Object.entries(links))
    for (const key of keys) {
      assert(data.concepts.has(topic + '/' + key), topic + '/' + key);
    }
  for (const { key, numerator, other } of measures) {
    const c = data.concepts.get('research/diagnosis/' + key);
    assert(
      c &&
        c.answer.includes(numerator + ' ÷ (' + numerator + ' + ' + other + ')'),
      key,
    );
  }
});

void test('Cipriani forest uses two separate outcomes, 21 drugs and the null OR of one', () => {
  const response = antidepressants(false, true);
  const dropout = antidepressants(true, true);
  const scale = forestScale(true);
  assert.equal(new Set(response.map((r) => r.name)).size, 21);
  assert.equal(dropout.length, 21);
  assert.equal(scale.neutral, 1);
  assert(Math.abs(scale.position(1) * 2 - scale.position(2)) < 1e-10);
  for (const {
    name,
    interval: [value, lo, hi],
  } of [...response, ...dropout]) {
    assert(lo < value && value < hi, name);
    assert(scale.position(lo) >= 0 && scale.position(hi) <= 100, name);
  }
  assert(response.every((r) => r.interval[1] > 1));
  assert.deepEqual(
    dropout.filter((r) => r.interval[2] < 1).map((r) => r.name),
    ['Agomelatine', 'Fluoxetine'],
  );
  assert.deepEqual(
    dropout.filter((r) => r.interval[1] > 1).map((r) => r.name),
    ['Clomipramine'],
  );
  for (const [drop, key] of [
    [false, 'placebo'],
    [true, 'withdrawal'],
  ] as const) {
    const n = antidepressants(drop, false);
    assert.equal(n.length, 5);
    const card = data.concepts.get('studies/cipriani/' + key)!;
    for (const { name, interval } of n) {
      if (!card.answer.includes(name)) continue;
      for (const number of interval)
        assert(
          (card.answer + card.detail).includes(number.toFixed(2)),
          name + ' ' + number,
        );
    }
  }
});
void test('CUtLASS estimates use the published subtraction order and linear axis', () => {
  const scale = forestScale(false);
  assert.equal(scale.position(0), 50);
  for (const [i, trial] of classComparisons.entries()) {
    const check = (key: string, values: Estimate) => {
      const card = data.concepts.get('studies/cutlass/' + key)!;
      for (const value of values)
        assert(
          (card.answer + card.detail).includes(String(value).replace('-', '−')),
          key + ' ' + value,
        );
      const [estimate, low, high] = values;
      assert(low < estimate && estimate < high);
      assert(scale.position(low) >= 0 && scale.position(high) <= 100);
    };
    check(i ? 'qol' : 'endpoint', trial.quality);
    check(i ? 'qol' : 'symptoms', trial.symptoms);
    assert(trial.quality[1] < 0 && trial.quality[2] > 0);
  }
  assert(
    classComparisons[0].symptoms[1] < 0 && classComparisons[0].symptoms[2] > 0,
  );
  assert(classComparisons[1].symptoms[2] < 0);
});
