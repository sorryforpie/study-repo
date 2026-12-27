import { test } from 'node:test';
import assert from 'node:assert/strict';
import { diagnosticTable } from '../lib/diagnosis.ts';

void test('diagnostic matrix groups results by known status before calculating predictive values', () => {
  assert.deepEqual(diagnosticTable(10, 90, 95), {
    affected: 1000,
    unaffected: 9000,
    tp: 900,
    fp: 450,
    fn: 100,
    tn: 8550,
    ppv: 2 / 3,
    npv: 8550 / 8650,
  });
  for (const p of [0, 1, 10, 45, 50, 60, 90, 99, 100]) {
    for (const s of [0, 1, 50, 90, 95, 100]) {
      for (const c of [0, 1, 50, 90, 95, 100]) {
        const { tp, fp, tn, fn, ppv, npv } = diagnosticTable(p, s, c);
        assert.equal(tp + fn, p * 100);
        assert.equal(tn + fp, 10000 - p * 100);
        assert.equal(fp, (100 - c) * (100 - p));
        assert.equal(fn, (100 - s) * p);
        assert.equal(ppv, tp + fp ? tp / (tp + fp) : null);
        assert.equal(npv, tn + fn ? tn / (tn + fn) : null);
      }
    }
  }
});
