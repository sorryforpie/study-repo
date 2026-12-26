import { studyIds } from '@/lib/curriculum';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Settings2, X } from './icons';
import { dayKey, grades, intervals, studyQueue } from '@/lib/study';
import {
  art,
  formatCount,
  plural,
  CardActions,
  Citations,
  DoseComparison,
  Counts,
  title,
  url,
  useApp,
} from './ui';
import { Missing } from './Reader';

export function duration(ms: number) {
  if (ms < 60000) return '<1m';
  if (ms < 3600000) {
    const seconds = Math.round(ms / 1000);
    return (
      Math.floor(seconds / 60) +
      'm' +
      (seconds % 60 ? ' ' + (seconds % 60) + 's' : '')
    );
  }
  if (ms < 86400000) return Math.round(ms / 3600000) + 'h';
  return Math.round(ms / 86400000) + 'd';
}
export function DueNote({ id }: { id: string }) {
  const { data, user, time, setModal } = useApp();
  const { next, blocked } = studyQueue(studyIds(data, id)!, user, time);
  return (
    <>
      {Number.isFinite(next) && (
        <p>Next scheduled card in {duration(next - time)}.</p>
      )}
      {blocked && (
        <button className="inline-link" onClick={() => setModal('settings')}>
          Daily limit reached · Review settings
        </button>
      )}
    </>
  );
}
export function Study({ id }: { id: string }) {
  const { data, user, time, pending, setModal, send } = useApp();
  const part = data.parts.get(id);
  const back = part?.back ?? id;
  const ids = studyIds(data, id);
  const queue = useMemo(
    () => studyQueue(ids ?? [], user, time),
    [ids, user, time],
  );
  const [first, setFirst] = useState(queue.all[0]);
  const [count, setCount] = useState(0);
  const [answer, setAnswer] = useState('');
  const [preview, setPreview] = useState<{ id: string; choices: number[] }>();
  const key = queue.all.includes(first) ? first : queue.all[0];
  if (first !== key) {
    setFirst(key);
    setAnswer('');
  }
  const memory = user.cards[key];
  const attempt = key + '@' + (memory?.reps ?? 0);
  const shown = !!key && answer === attempt;
  const previewId =
    attempt +
    '@' +
    dayKey(time, user.prefs.zone) +
    '@' +
    JSON.stringify(user.prefs);
  const choices = preview?.id === previewId ? preview.choices : [];
  const card = data.concepts.get(key);
  const section = key?.split('/')[0];
  const topic = key?.split('/').slice(0, 2).join('/');
  const heading =
    part?.title ??
    (id && data.items.has(id) ? title(data.items.get(id)!) : 'Today’s review');
  const backlog = count + queue.all.length;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [attempt]);
  useEffect(() => {
    if (!shown) return;
    const solution = document.querySelector('.solution');
    if (
      solution &&
      solution.getBoundingClientRect().top > window.innerHeight - 210
    ) {
      solution.scrollIntoView({ block: 'start' });
    }
  }, [shown]);
  useEffect(() => {
    let cancelled = false;
    if (shown) {
      void intervals(user, key, time).then((choices) => {
        if (!cancelled) setPreview({ id: previewId, choices });
      });
    }
    return () => {
      cancelled = true;
    };
  }, [shown, key, user, time, previewId]);
  async function grade(n: 1 | 2 | 3 | 4) {
    if (!shown || pending || !choices.length) return;
    if (
      await send({ type: 'rate', id: key, grade: n, reps: memory?.reps ?? 0 })
    ) {
      setPreview(undefined);
      setCount((c) => c + 1);
      setAnswer('');
    }
  }
  useEffect(() => {
    const keydown = (e: KeyboardEvent) => {
      if (
        !card ||
        e.repeat ||
        e.isComposing ||
        e.defaultPrevented ||
        pending ||
        document.querySelector('dialog[open]') ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      if (
        e.key === ' ' &&
        !shown &&
        (!(e.target instanceof HTMLElement) ||
          !e.target.closest('button,a,input,select'))
      ) {
        e.preventDefault();
        setAnswer(attempt);
      }
      if (e.key === 'Escape') window.location.hash = url(back);
      if (shown && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        void grade(Number(e.key) as 1 | 2 | 3 | 4);
      }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  });
  if (!ids) return <Missing />;
  return (
    <div className="study">
      <div className="session-nav">
        <a className="icon" href={url(back)} aria-label="End review">
          <X size={21} />
        </a>
        <h3>{heading}</h3>
        <button
          className="icon"
          aria-label="Study settings"
          onClick={() => setModal('settings')}
        >
          <Settings2 size={21} />
        </button>
      </div>
      {!card ? (
        <div className="session-done panel empty">
          <img src={art('summit')} width="100" height="100" alt="" />
          <h1>{count ? 'Review complete' : 'Caught up'}</h1>
          {count > 0 && <p>{plural(count, 'rating')} saved</p>}
          <DueNote id={id} />
          <a className="primary" href={url(back)}>
            <ArrowLeft size={17} />
            {id ? 'Back to notes' : 'Back to curriculum'}
          </a>
        </div>
      ) : (
        <>
          <div className="session-meter">
            <Counts id={id} />
            <span>{formatCount(queue.all.length)} remaining</span>
            <progress
              className="rail"
              aria-label="Session progress"
              value={count}
              max={backlog}
            />
          </div>
          <div
            className={'flash panel' + (shown ? ' revealed' : '')}
            key={attempt}
          >
            <div className="flash-top">
              <img width="38" height="38" src={art(section)} alt="" />
              <span>{title(data.items.get(section)!)}</span>
              <CardActions id={key} concealed={!shown} />
            </div>
            <div className="prompt">
              <span className="overline">
                {!memory
                  ? 'New'
                  : memory.scheduleStatus === 'review'
                    ? 'Review'
                    : 'Learning'}
              </span>
              <h1 aria-live="polite">{card.question}</h1>
            </div>
            {shown && (
              <div className="solution" aria-live="polite">
                <h2 className="answer-label">{card.label}</h2>
                <p>{card.answer}</p>
                {card.detail && <p className="more">{card.detail}</p>}
                <DoseComparison card={card} />
                <Citations refs={card.refs} />
                <button
                  className="inline-link"
                  onClick={() => setModal('context:' + key)}
                >
                  <BookOpen size={16} />
                  {title(data.items.get(topic)!)}
                </button>
              </div>
            )}
          </div>
          <div className="review-controls">
            {shown ? (
              <div className="grades">
                {grades.map((label, i) => (
                  <button
                    key={label}
                    aria-keyshortcuts={String(i + 1)}
                    disabled={pending || !choices.length}
                    onClick={() => void grade((i + 1) as 1 | 2 | 3 | 4)}
                  >
                    <span>{label}</span>
                    <small>{choices[i] ? duration(choices[i]) : '…'}</small>
                    <kbd>{i + 1}</kbd>
                  </button>
                ))}
              </div>
            ) : (
              <button
                className="primary reveal"
                aria-keyshortcuts="Space"
                onClick={() => setAnswer(attempt)}
              >
                Show answer <kbd>Space</kbd>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
