import { useState } from 'react';
import { diagnosticTable } from '@/lib/diagnosis';
import { RefreshCw } from './icons';
import { formatCount } from './ui';

const initial = { Prevalence: 10, Sensitivity: 90, Specificity: 95 };
const metrics = Object.keys(initial) as (keyof typeof initial)[];
const percent = new Intl.NumberFormat('en-CA', {
  style: 'percent',
  maximumFractionDigits: 1,
});

function Estimate({ label, value }: { label: string; value: number | null }) {
  return (
    <div>
      {label}
      <strong>{value === null ? 'Undefined' : percent.format(value)}</strong>
      <div aria-hidden="true">
        <span style={{ width: 100 * (value ?? 0) + '%' }} />
      </div>
    </div>
  );
}

export function DiagnosticTable() {
  const [inputs, setInputs] = useState(initial);
  const { tp, fp, tn, fn, affected, unaffected, ppv, npv } = diagnosticTable(
    inputs.Prevalence,
    inputs.Sensitivity,
    inputs.Specificity,
  );
  return (
    <figure className="diagnostic-table">
      <figcaption>
        <div>
          <strong>Predictive values</strong>
          <span>Illustrative population of 10,000</span>
        </div>
        <button type="button" onClick={() => setInputs(initial)}>
          <RefreshCw size={15} /> Reset
        </button>
      </figcaption>
      <div className="diagnostic-parameters">
        {metrics.map((key) => (
          <label key={key}>
            <span>{key}</span>
            <strong>{inputs[key]}%</strong>
            <input
              type="range"
              min="0"
              max="100"
              aria-label={key}
              aria-valuetext={inputs[key] + '%'}
              value={inputs[key]}
              onChange={(e) =>
                setInputs({ ...inputs, [key]: e.target.valueAsNumber })
              }
            />
          </label>
        ))}
      </div>
      <table aria-label="Test results by condition">
        <thead>
          <tr>
            <th scope="col">Result</th>
            <th scope="col">Condition present</th>
            <th scope="col">Condition absent</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Positive</th>
            <td className="correct">
              TP <strong>{formatCount(tp)}</strong>
            </td>
            <td>
              FP <strong>{formatCount(fp)}</strong>
            </td>
          </tr>
          <tr>
            <th scope="row">Negative</th>
            <td>
              FN <strong>{formatCount(fn)}</strong>
            </td>
            <td className="correct">
              TN <strong>{formatCount(tn)}</strong>
            </td>
          </tr>
          <tr>
            <th scope="row">Total</th>
            <td>{formatCount(affected)}</td>
            <td>{formatCount(unaffected)}</td>
          </tr>
        </tbody>
      </table>
      <div className="diagnostic-values" aria-live="polite" aria-atomic="true">
        <Estimate label="Positive predictive value" value={ppv} />
        <Estimate label="Negative predictive value" value={npv} />
      </div>
    </figure>
  );
}
