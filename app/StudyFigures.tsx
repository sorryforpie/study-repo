import { createContext, useContext } from 'react';
import {
  antidepressants,
  classComparisons,
  forestScale,
  type Estimate,
} from '@/lib/estimates';
import {
  charts,
  circuit,
  hypnogram,
  measures,
  placements,
  psychosisTiming,
  sleepMinutes,
  sleepStages,
  thoughtColumns,
  withdrawalPeriods,
} from '@/lib/figures';
import { guides, type Guide } from '@/lib/guides';
import { doses, type DoseGuide } from '@/lib/doses';
import { sources } from '@/lib/sources';
import { ArrowRight, ChevronRight, ChevronDown } from './icons';
import { Citations, url, useApp, useVisitValue } from './ui';

// An article can contain several interactive illustrations on the same visit.
const FigureTopic = createContext('');
function useFigureSelection(initial = 0) {
  const [value, select] = useVisitValue(
    'figure/' + useContext(FigureTopic),
    String(initial),
  );
  return [Number(value), (n: number) => select(String(n))] as const;
}

function Switch({
  labels,
  selected,
  onChange,
  name,
}: {
  labels: string[];
  selected: number;
  onChange: (index: number) => void;
  name: string;
}) {
  return (
    <fieldset className="figure-switch" aria-label={name}>
      {labels.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={i === selected}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </fieldset>
  );
}

type IntervalRow = { name: string; contrast?: string; interval: Estimate };
function Forest({
  rows,
  ratio,
  lower,
}: {
  rows: IntervalRow[];
  ratio: boolean;
  lower: boolean;
}) {
  const { ticks, position, neutral } = forestScale(ratio);
  return (
    <div className="intervals">
      <div className="interval-row interval-heading">
        <span>{ratio ? 'Medication' : 'Study'}</span>
        <div className="estimate-line" aria-hidden="true">
          {ticks.map((value) => (
            <span
              className="tick"
              style={{ left: position(value) + '%' }}
              key={value}
            >
              {String(value).replace('-', '−')}
            </span>
          ))}
        </div>
        <span>{ratio ? 'OR (95% CrI)' : 'Difference (95% CI)'}</span>
      </div>
      <dl>
        {rows.map(({ name, interval: [estimate, lo, hi], contrast }) => {
          const crosses = lo <= neutral && hi >= neutral;
          const favourable = lower ? estimate < neutral : estimate > neutral;
          const precision = ratio || name === 'CUtLASS 2' ? 2 : 1;
          const format = (n: number) => n.toFixed(precision).replace('-', '−');
          return (
            <div key={name} className="interval-row">
              <dt>
                {name}
                {contrast && <small>{contrast}</small>}
              </dt>
              <dd>
                <span
                  className={
                    'estimate-line ' +
                    (crosses ? 'crosses' : favourable ? 'favours' : 'opposes')
                  }
                  aria-hidden="true"
                >
                  <i
                    className="null-line"
                    style={{ left: position(neutral) + '%' }}
                  />
                  <i
                    className="whisker"
                    style={{
                      left: position(lo) + '%',
                      width: position(hi) - position(lo) + '%',
                    }}
                  />
                  <i
                    className="point"
                    style={{ left: position(estimate) + '%' }}
                  />
                </span>
                <span className="estimate-label">
                  <b>{format(estimate)}</b> ({format(lo)} to {format(hi)})
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
function AntidepressantPlot() {
  const [selected, change] = useFigureSelection();
  const [scope, show] = useVisitValue('antidepressants', 'key');
  const all = scope === 'all',
    dropout = selected === 1;
  const key = dropout ? 'withdrawal' : 'placebo';
  return (
    <figure className="illustration panel forest">
      <figcaption>Cipriani · Antidepressants vs placebo</figcaption>
      <Switch
        name="Antidepressant outcome"
        selected={selected}
        onChange={change}
        labels={['Response', 'All-cause dropout']}
      />
      <div aria-live="polite">
        <h3>
          {dropout
            ? 'Lower odds favour treatment'
            : 'Higher odds favour treatment'}
        </h3>
        <div className="interval-meta">
          Odds ratios with 95% credible intervals · Log scale
        </div>
        <Forest rows={antidepressants(dropout, all)} ratio lower={dropout} />
        <button
          className="inline-link expand-drugs"
          aria-expanded={all}
          onClick={() => show(all ? 'key' : 'all')}
        >
          {all ? 'Show key results' : 'Show all 21 drugs'}
          <ChevronDown size={16} />
        </button>
        <p>
          {dropout
            ? 'Only agomelatine and fluoxetine had significantly fewer discontinuations than placebo. Clomipramine had significantly more. The other intervals include 1.'
            : 'All 21 drugs increased the odds of response over placebo. The order of these estimates cannot establish which drugs outperform each other.'}
        </p>
        <div className="figure-foot">
          <Citations refs={'cip Figure 3' + (dropout ? 'B' : 'A')} />
          <a className="inline-link" href={url('studies/cipriani/' + key)}>
            Results
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </figure>
  );
}
function AntipsychoticPlot() {
  const [selected, change] = useFigureSelection();
  const symptoms = selected === 1;
  const rows = classComparisons.map(
    ({ name, contrast, quality, symptoms: pan }) => ({
      name,
      contrast,
      interval: symptoms ? pan : quality,
    }),
  );
  return (
    <figure className="illustration panel forest">
      <figcaption>CUtLASS · Treatment effects over one year</figcaption>
      <Switch
        name="CUtLASS outcome"
        selected={selected}
        onChange={change}
        labels={['Quality of life', 'Symptoms']}
      />
      <div aria-live="polite">
        <h3>
          {symptoms
            ? 'Lower PANSS favours the first treatment'
            : 'Higher QLS favours the first treatment'}
        </h3>
        <div className="interval-meta">
          Mean difference in points with 95% confidence intervals · Weeks 12, 26
          and 52
        </div>
        <Forest rows={rows} ratio={false} lower={symptoms} />
        <p>
          {symptoms
            ? 'The symptom difference was significant only in CUtLASS 2. Clozapine reduced PANSS scores by about five points relative to other second-generation agents.'
            : 'Quality of life was the primary outcome. Both intervals include zero. CUtLASS 1 excluded a five-point benefit for second-generation drugs over first-generation drugs.'}
        </p>
        <div className="figure-foot">
          <Citations
            refs={
              'cutlass Table ' + (symptoms ? '5' : '4') + ' + cutlass2 Table 6'
            }
          />
          <a
            className="inline-link"
            href={url('studies/cutlass/' + (symptoms ? 'qol' : 'endpoint'))}
          >
            Results
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </figure>
  );
}

function StudyChart({ topic }: { topic: string }) {
  const { data } = useApp();
  const [selected, setSelected] = useFigureSelection();
  const chart = charts[topic];
  const active = chart.series[selected];
  const card = data.concepts.get(topic + '/' + active.key)!;
  return (
    <figure className="illustration panel">
      <figcaption>{chart.title}</figcaption>
      {chart.series.length > 1 && (
        <Switch
          labels={chart.series.map((s) => s.label)}
          selected={selected}
          onChange={setSelected}
          name={chart.title}
        />
      )}
      <div aria-live="polite">
        <h3>{active.measure}</h3>
        <dl className="trial-bars">
          {active.values.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <div className="bar-track" aria-hidden="true">
                  <span style={{ width: value + '%' }} />
                </div>
                <b>{value}%</b>
              </dd>
            </div>
          ))}
        </dl>
        <p>{active.note}</p>
        <div className="figure-foot">
          <Citations refs={card.refs} />
          <a className="inline-link" href={url(card.id)}>
            {card.label}
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </figure>
  );
}

function TwoByTwo() {
  const { data } = useApp();
  const [selected, setSelected] = useFigureSelection();
  const { key, numerator, other } = measures[selected];
  const card = data.concepts.get('research/diagnosis/' + key)!;
  const cell = (code: string, label: string) => (
    <td className={code === numerator ? 'hit' : code === other ? 'base' : ''}>
      <strong>{code}</strong>
      {label}
    </td>
  );
  return (
    <figure className="illustration panel two-by-two">
      <figcaption>Test result and reference standard</figcaption>
      <Switch
        name="Diagnostic measure"
        labels={measures.map((m) => m.name)}
        selected={selected}
        onChange={setSelected}
      />
      <table aria-label="Diagnostic test classifications">
        <thead>
          <tr>
            <th scope="col">Test</th>
            <th scope="col">Condition present</th>
            <th scope="col">Condition absent</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Positive</th>
            {cell('TP', 'True positive')}
            {cell('FP', 'False positive')}
          </tr>
          <tr>
            <th scope="row">Negative</th>
            {cell('FN', 'False negative')}
            {cell('TN', 'True negative')}
          </tr>
        </tbody>
      </table>
      <div aria-live="polite" className="measure">
        <h3>{card.label}</h3>
        <div className="equation">
          <span>{numerator}</span> ÷{' '}
          <span>
            ({numerator} + {other})
          </span>
        </div>
        <p>{card.question}</p>
      </div>
      <Citations refs={card.refs} />
    </figure>
  );
}

function Malan() {
  const { data } = useApp();
  const topic = 'psychotherapy/brief/';
  const triangle = (key: string, title: string, nodes: string[][]) => (
    <a href={url(topic + key)} className="triangle">
      <h3>{title}</h3>
      <svg viewBox="-6 -9 312 205" aria-hidden="true">
        <path d="M48 33H252L150 153Z" />
        {nodes.map(([code, label], i) => (
          <g
            key={code}
            transform={
              'translate(' + [48, 252, 150][i] + ' ' + [33, 33, 153][i] + ')'
            }
          >
            <circle r="19" />
            <text y="6">{code}</text>
            <text className="vertex" y={i === 2 ? 32 : -24}>
              {label}
            </text>
          </g>
        ))}
      </svg>
      <span className="sr-only">
        {nodes.map(([code, label]) => code + ' · ' + label).join(', ')}
      </span>
    </a>
  );
  return (
    <figure className="illustration panel">
      <figcaption>Malan’s triangles</figcaption>
      <div className="triangles">
        {triangle('conflict', 'Conflict', [
          ['D', 'Defences'],
          ['A', 'Anxiety'],
          ['F', 'Feeling or impulse'],
        ])}
        {triangle('persons', 'Persons', [
          ['T', 'Therapist'],
          ['C', 'Current people'],
          ['P', 'Past figures'],
        ])}
      </div>
      <p>{data.concepts.get(topic + 'link')!.answer}</p>
      <Citations refs={data.concepts.get(topic + 'conflict')!.refs} />
    </figure>
  );
}

function RecordFlow() {
  const { data } = useApp();
  const [selected, setSelected] = useFigureSelection();
  const [key, name] = thoughtColumns[selected];
  const card = data.concepts.get('psychotherapy/restructuring/' + key)!;
  return (
    <figure className="illustration panel">
      <figcaption>Thought record</figcaption>
      <fieldset className="record-flow" aria-label="Thought record column">
        {thoughtColumns.map(([, name], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span>{i + 1}</span>
            {name}
          </button>
        ))}
      </fieldset>
      <div className="figure-detail" aria-live="polite">
        <h3>{name}</h3>
        <p>
          {selected === 3
            ? 'Which observations support the hot thought? Separate facts from interpretations.'
            : selected === 4
              ? 'Which observations weaken the hot thought or point to another explanation?'
              : card.answer}
        </p>
      </div>
      <Citations refs={card.refs} />
    </figure>
  );
}

function Activity({ label, rising }: { label: string; rising: boolean }) {
  return (
    <div className={rising ? 'motor-node rising' : 'motor-node falling'}>
      {label}
      <span aria-hidden="true">{rising ? '↑' : '↓'}</span>
      <span className="sr-only">
        {rising ? ' activity rises' : ' activity falls'}
      </span>
    </div>
  );
}

function Connection({ excitatory = false }: { excitatory?: boolean }) {
  return (
    <div className={'motor-connection' + (excitatory ? ' excitatory' : '')}>
      <span>{excitatory ? 'Excites' : 'Inhibits'}</span>
    </div>
  );
}

// The polarity of each individual projection is fixed. Only the direction
// of the change in firing reverses with the nigrostriatal input.
function MotorLoops() {
  const { data } = useApp();
  const [selected, change] = useFigureSelection();
  const more = selected === 0;
  return (
    <figure className="illustration panel motor-loops">
      <figcaption>Nigrostriatal dopamine</figcaption>
      <Switch
        name="Dopamine change"
        selected={selected}
        onChange={change}
        labels={['Dopamine rises', 'Dopamine falls']}
      />
      <div className="motor-grid">
        <div className="motor-path">
          <strong>Direct</strong>
          <Activity label="D₁ striatum" rising={more} />
          <Connection />
        </div>
        <div className="motor-path">
          <strong>Indirect</strong>
          <Activity label="D₂ striatum" rising={!more} />
          <Connection />
          <Activity label="GPe" rising={more} />
          <Connection />
          <Activity label="Subthalamic nucleus" rising={!more} />
          <Connection excitatory />
        </div>
        <Activity label="GPi and SNr" rising={!more} />
        <Connection />
        <Activity label="Thalamus" rising={more} />
        <Connection excitatory />
        <Activity label="Motor cortex" rising={more} />
      </div>
      <p aria-live="polite" aria-atomic="true">
        {more
          ? 'Both routes decrease inhibitory output to the thalamus, facilitating movement.'
          : 'Both routes increase inhibitory output to the thalamus. Reduced motor activation contributes to bradykinesia.'}
      </p>
      <Citations refs={data.concepts.get('neuroscience/basal/da')!.refs} />
    </figure>
  );
}

function Papez() {
  const { data } = useApp();
  const topic = 'neuroscience/memory/';
  return (
    <figure className="illustration panel">
      <figcaption>Classical Papez circuit</figcaption>
      <div className="circuit">
        {circuit.map(([key, name, path]) => (
          <div key={name}>
            <a href={url(topic + key)}>{name}</a>
            <span>{path}</span>
          </div>
        ))}
        <a href={url(topic + 'perforant')}>Hippocampus</a>
      </div>
      <Citations refs={data.concepts.get(topic + 'papez')!.refs} />
    </figure>
  );
}

function ReferenceGrid({ guide }: { guide: Guide }) {
  const [selected, change] = useFigureSelection();
  const { data } = useApp();
  const view = guide.views[selected];
  // Each linked note has the complete locator. Keep one short citation per
  // distinct lead work here when a comparison spans multiple publications.
  const refs =
    view.refs ??
    Array.from(
      new Set(
        view.rows.map(([, , id]) => {
          const lead = data.concepts.get(id)!.refs.split(' ')[0];
          return lead.startsWith('cited-') ? lead + ' Summary' : lead;
        }),
      ),
    ).join(' + ');
  return (
    <figure className="illustration panel">
      <figcaption>{guide.title}</figcaption>
      <Switch
        name={guide.title}
        labels={guide.views.map((d) => d.name)}
        selected={selected}
        onChange={change}
      />
      <div aria-live="polite">
        <div className="reference-grid">
          {view.rows.map(([label, text, id]) => (
            <a href={url(id)} key={label}>
              <strong>{label}</strong>
              <span>{text}</span>
              <ChevronRight size={15} />
            </a>
          ))}
        </div>
        {view.note && <p>{view.note}</p>}
        <Citations refs={refs} />
      </div>
    </figure>
  );
}

function DoseGrid({ guide }: { guide: DoseGuide }) {
  const [selected, change] = useFigureSelection();
  const view = guide.views[selected];
  const edition = sources[guide.guideline].short;
  const comparison = guide.comparison ?? 'Canadian label';
  return (
    <figure className="illustration panel dose-grid">
      <figcaption>{guide.title}</figcaption>
      <Switch
        name={guide.title}
        labels={guide.views.map((d) => d.name)}
        selected={selected}
        onChange={change}
      />
      <label className="medicine-choice">
        <select
          aria-label="Medication class"
          value={selected}
          onChange={(e) => change(Number(e.target.value))}
        >
          {guide.views.map((v, i) => (
            <option value={i} key={v.name}>
              {v.name}
            </option>
          ))}
        </select>
        <ChevronDown size={16} />
      </label>
      <div aria-live="polite">
        <div className="dose-columns" aria-hidden="true">
          <span>Medication</span>
          <span>{edition}</span>
          <span>{comparison}</span>
        </div>
        {view.rows.map(([name, chart, product, label, id]) => (
          <a className="dose-line" href={url(id)} key={name}>
            <strong>{name}</strong>
            <div>
              <span className="dose-key">{edition}</span>
              {chart}
            </div>
            <div>
              <span className="dose-key">{comparison}</span>
              {product}
              {!guide.comparison && <small>{sources[label].short}</small>}
            </div>
            <ChevronRight size={15} />
          </a>
        ))}
        <p>{view.note}</p>
        <Citations refs={view.reference ?? guide.reference} />
      </div>
    </figure>
  );
}

function MiniCog() {
  const { data } = useApp();
  const card = data.concepts.get('geriatrics/cognitive-testing/mini-score')!;
  return (
    <figure className="illustration panel cog">
      <figcaption>Mini-Cog · three-word recall</figcaption>
      <table aria-label="Mini-Cog screen by recall and clock drawing">
        <thead>
          <tr>
            <th scope="col">Words recalled</th>
            <th scope="col">Normal clock</th>
            <th scope="col">Abnormal clock</th>
          </tr>
        </thead>
        <tbody>
          {['0', '1 or 2', '3'].map((label, i) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {[0, 1].map((clock) => (
                <td key={clock} className={i <= clock ? 'positive' : ''}>
                  {i <= clock ? 'Positive' : 'Negative'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>{card.detail}</p>
      <div className="figure-foot">
        <Citations refs={card.refs} />
        <a href={url(card.id)} className="inline-link">
          Screening thresholds <ArrowRight size={15} />
        </a>
      </div>
    </figure>
  );
}

function PlacementChart() {
  const [selected, change] = useFigureSelection();
  const placement = placements[selected];
  return (
    <figure className="illustration panel placement">
      <figcaption>ECT protocols for depression</figcaption>
      <Switch
        name="Electrode placement"
        labels={placements.map((p) => p.name)}
        selected={selected}
        onChange={change}
      />
      <div className="head-layout" aria-live="polite">
        <svg className="ect-head" aria-hidden="true" viewBox="0 0 260 248">
          <path
            className="scalp"
            d="M36 108 C12 90 12 153 37 154 M224 108 C248 90 248 153 223 154 M114 23 L126 7 Q130 2 134 7 L146 23"
          />
          <path
            className="scalp"
            d="M130 18 C195 18 225 68 225 126 C225 187 187 235 130 235 C73 235 35 187 35 126 C35 68 65 18 130 18Z"
          />
          <path className="axis" d="M130 18V235M35 123H225" />
          <circle cx="130" cy="123" r="4.5" fill="currentColor" />
          <text x="18" y="179">
            L
          </text>
          <text x="241" y="179">
            R
          </text>
          {placement.points.map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="21" className="halo" />
              <circle cx={cx} cy={cy} r="14" className="electrode" />
            </g>
          ))}
        </svg>
        <div>
          <a
            className="inline-link"
            href={url('ect/placement/' + placement.key)}
          >
            {placement.name} <ArrowRight size={15} />
          </a>
          <p>{placement.summary}</p>
          <a
            className="multiple"
            href={url(
              placement.key === 'rul'
                ? 'ect/placement/tables'
                : 'depression/ect/' + placement.protocols[0][2],
            )}
          >
            <b>{placement.multiple}×</b> seizure threshold
          </a>
          {placement.protocols.map(([label, rank, key]) => (
            <a
              className="protocol"
              key={label}
              href={url('depression/ect/' + key)}
            >
              {label}
              <strong>{rank}</strong>
            </a>
          ))}
        </div>
      </div>
      <Citations refs="mddfinal Table 8.1" />
    </figure>
  );
}

function PsychosisTimeline() {
  const [value, select] = useFigureSelection();
  const view = psychosisTiming[value];
  const tracks = [
    ['Major mood episode', view.mood],
    ['Delusions or hallucinations', view.psychosis],
  ] as const;
  return (
    <figure className="illustration panel course-plot">
      <figcaption>Mood and psychosis over time</figcaption>
      <Switch
        labels={psychosisTiming.map((v) => v.label)}
        selected={value}
        onChange={select}
        name="Illness pattern"
      />
      <div className="course-rails" aria-hidden="true">
        {tracks.map(([title, [from, to]]) => (
          <div key={title}>
            <span>{title}</span>
            <div className="course-band">
              <span style={{ left: from + '%', width: to - from + '%' }} />
              {value === 0 && title === tracks[1][0] && (
                <b
                  style={{
                    left: view.mood[1] + '%',
                    width: view.psychosis[1] - view.mood[1] + '%',
                  }}
                >
                  ≥2 weeks
                </b>
              )}
            </div>
          </div>
        ))}
        <div className="course-axis">
          Schematic course <ArrowRight size={15} />
        </div>
      </div>
      <div className="course-caption" aria-live="polite" aria-atomic="true">
        <strong>{view.heading}</strong>
        <p>{view.detail}</p>
      </div>
      <Citations refs="dsm Schizoaffective disorder" />
    </figure>
  );
}

const trace = hypnogram();
const sleepPath = trace
  .map(({ start, end, y }) => start + ',' + y + ' ' + end + ',' + y)
  .join(' ');

function SleepChart() {
  const { data } = useApp();
  const [index, select] = useFigureSelection(1);
  const stage = sleepStages[index];
  const percent = Math.round((100 * sleepMinutes(stage.key)) / sleepMinutes());
  return (
    <figure className="illustration panel hypnogram">
      <figcaption>Illustrative adult hypnogram</figcaption>
      <span className="sr-only">
        Five cycles with deep sleep concentrated early in the night, longer
        periods of REM toward morning and two brief awakenings.
      </span>
      <fieldset aria-label="Sleep stage">
        {sleepStages.map(({ label, key }, i) => (
          <button
            key={key}
            type="button"
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <span>{label}</span>
          </button>
        ))}
        <svg
          viewBox="0 0 480 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 120, 240, 360, 480].map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1={10}
              y2={210}
              stroke="var(--line)"
              strokeDasharray="4 4"
            />
          ))}
          <polyline
            points={sleepPath}
            stroke="var(--muted)"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          {trace
            .filter((p) => p.key === stage.key)
            .map(({ start, end, y }) => (
              <line
                key={start}
                x1={start}
                x2={end}
                y1={y}
                y2={y}
                stroke="var(--accent)"
                strokeWidth="6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
        </svg>
      </fieldset>
      <div className="sleep-hours" aria-hidden="true">
        {[0, 2, 4, 6, 8].map((t) => (
          <span key={t}>{t} h</span>
        ))}
      </div>
      <div className="course-axis">
        Hours since lights out <ArrowRight size={15} />
      </div>
      <div className="course-caption" aria-live="polite" aria-atomic="true">
        <strong>
          {stage.title}
          {stage.key !== 'awake' && ' · ' + percent + '% of sleep'}
        </strong>
        <p>{stage.detail}</p>
      </div>
      <Citations refs={data.concepts.get('sleep/architecture/latency')!.refs} />
    </figure>
  );
}

function WithdrawalTimeline() {
  return (
    <figure className="illustration panel">
      <figcaption>Alcohol withdrawal · first 48 hours</figcaption>
      <div className="time-bands">
        <div aria-hidden="true" className="time-scale">
          {[0, 12, 24, 36, 48].map((t) => (
            <span key={t}>{t} h</span>
          ))}
        </div>
        {withdrawalPeriods.map(({ name, from, to, key }) => (
          <a key={name} href={url('substances/withdrawal/' + key)}>
            <span>{name}</span>
            <b>
              {from}–{to} h
            </b>
            <div className="bar-track" aria-hidden="true">
              <span
                style={{
                  marginLeft: (from / 48) * 100 + '%',
                  width: ((to - from) / 48) * 100 + '%',
                }}
              />
            </div>
          </a>
        ))}
      </div>
      <p>
        Times are approximate after stopping or sharply reducing intake. Most
        symptoms resolve within 5–7 days. Delirium can occur later and requires
        immediate hospital care.
      </p>
      <div className="figure-foot">
        <Citations refs="aud23 pp. 78–80, 277" />
        <a className="inline-link" href={url('substances/withdrawal/delirium')}>
          Delirium tremens <ArrowRight size={15} />
        </a>
      </div>
    </figure>
  );
}
export function StudyFigure({ topic }: { topic: string }) {
  return (
    <FigureTopic.Provider value={topic}>
      <Diagram topic={topic} />
    </FigureTopic.Provider>
  );
}
function Diagram({ topic }: { topic: string }) {
  if (topic === 'sleep/architecture') return <SleepChart />;
  if (topic === 'psychosis/schizoaffective') return <PsychosisTimeline />;
  if (Object.hasOwn(doses, topic)) return <DoseGrid guide={doses[topic]} />;
  if (topic === 'ect/placement') return <PlacementChart />;
  if (topic === 'substances/withdrawal') return <WithdrawalTimeline />;
  if (Object.hasOwn(guides, topic))
    return <ReferenceGrid guide={guides[topic]} />;
  if (topic === 'geriatrics/cognitive-testing') return <MiniCog />;
  if (topic === 'psychotherapy/brief') return <Malan />;
  if (topic === 'psychotherapy/restructuring') return <RecordFlow />;
  if (topic === 'research/diagnosis') return <TwoByTwo />;
  if (topic === 'neuroscience/basal') return <MotorLoops />;
  if (topic === 'neuroscience/memory') return <Papez />;
  if (topic === 'studies/cipriani') return <AntidepressantPlot />;
  if (topic === 'studies/cutlass') return <AntipsychoticPlot />;
  if (Object.hasOwn(charts, topic)) return <StudyChart topic={topic} />;
  return null;
}
