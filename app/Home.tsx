import {
  CalendarDays,
  ChevronDown,
  LayoutGrid,
  List,
  BookOpen,
  Layers3,
  ArrowRight,
} from './icons';
import { displayZone } from '@/lib/study';
import { categories } from '@/lib/curriculum';
import {
  art,
  Counts,
  plural,
  ProgressBar,
  Save,
  StudyButton,
  url,
  useApp,
  useLocal,
  useVisitValue,
} from './ui';

export function Home() {
  const { data, decks, time, user } = useApp();
  const [view, setView] = useLocal<'grid' | 'list'>('canprep-view', 'grid');
  const [filter, setFilter] = useVisitValue('category', 'All sections');
  const day = new Intl.DateTimeFormat('en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: displayZone(user.prefs.zone),
  }).format(time);
  const rows = data.sections.filter(
    (s) => filter === 'All sections' || s.category === filter,
  );
  return (
    <>
      <section className="hero">
        <div className="overline">
          <CalendarDays size={15} />
          {day}
        </div>
        <h1>Today’s review</h1>
        <Counts />
        <StudyButton id="" hero />
      </section>
      <section className="curriculum">
        <div className="controls">
          <h2>Curriculum</h2>
          <label className="filter">
            <select
              aria-label="Filter curriculum"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {[
                'All sections',
                ...Object.keys(categories).filter((key) =>
                  data.sections.some((s) => s.category === key),
                ),
              ].map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <div className="switcher">
            <button
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={17} />
            </button>
            <button
              aria-pressed={view === 'list'}
              aria-label="List view"
              onClick={() => setView('list')}
            >
              <List size={19} />
            </button>
          </div>
        </div>
        <div className={'tiles ' + view}>
          {rows.map((s) => (
            <div className="tile panel" key={s.id}>
              <a href={url(s.id)}>
                <img className="art" src={art(s.id)} alt="" />
                <div className="tile-body">
                  <h3>{s.title}</h3>
                  <div className="muted metadata">
                    <span>
                      <BookOpen size={14} />
                      {plural(s.topics.length, 'topic')}
                    </span>
                    <span>
                      <Layers3 size={14} />
                      {plural(decks.get(s.id)!.length, 'card')}
                    </span>
                  </div>
                </div>
                <ProgressBar id={s.id} />
              </a>
              <Save id={s.id} />
            </div>
          ))}
        </div>
        <a className="foot-link" href="#/sources">
          Sources & editions <ArrowRight size={15} />
        </a>
      </section>
    </>
  );
}
