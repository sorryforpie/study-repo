import { studyIds } from '@/lib/curriculum';
import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, BookText, Flip, Settings2, X } from './icons';
import { wikiUrl } from '@/lib/wiki';
import { wiki } from '@/lib/wiki-catalogue';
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
import type { Visit } from './navigation';

// Following a citation or Wiki link is a pause, not a rating. Keep the
// current side for Back in this tab, scoped to the learner and attempt.
const reviews = new WeakMap<
  Visit,
  {
    account: string;
    first: string | undefined;
    count: number;
    answer: string;
  }
>();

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
  const { data, user, visit, time, pending, setModal, send } = useApp();
  const part = data.parts.get(id);
  const back = part?.back ?? id;
  const origin = visit.articleOrigin;
  const returnToArticle =
    origin &&
    wiki.byTopic.get(origin.split('/').slice(1, 3).join('/'))?.id ===
      id.slice(5);
  const exitLink = returnToArticle ? '#/' + origin : url(back);
  function endReview(event?: MouseEvent<HTMLAnchorElement>) {
    if (
      event &&
      (event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0)
    )
      return;
    if (returnToArticle) {
      event?.preventDefault();
      window.history.back();
    } else if (!event) window.location.hash = exitLink;
  }
  const ids = studyIds(data, id);
  const queue = useMemo(
    () => studyQueue(ids ?? [], user, time),
    [ids, user, time],
  );
  const previous = reviews.get(visit);
  const resume = previous?.account === user.account ? previous : undefined;
  const [first, setFirst] = useState(resume?.first ?? queue.all[0]);
  const [count, setCount] = useState(resume?.count ?? 0);
  const [answer, setAnswer] = useState(resume?.answer ?? '');
  const [preview, setPreview] = useState<{ id: string; choices: number[] }>();
  const key = queue.all.includes(first) ? first : queue.all[0];
  if (first !== key) {
    setFirst(key);
    setAnswer('');
  }
  const memory = user.cards[key];
  const attempt = key + '@' + (memory?.reps ?? 0);
  const shown = !!key && answer === attempt;
  useEffect(() => {
    reviews.set(visit, {
      account: user.account,
      first: key,
      count,
      answer: shown ? attempt : '',
    });
  }, [visit, user.account, key, count, shown, attempt]);
  const face = useRef<HTMLFieldSetElement>(null);
  const turning = useRef<Animation | null>(null);
  useEffect(
    () => () => {
      turning.current?.cancel();
      turning.current = null;
    },
    [attempt],
  );
  function flip() {
    const panel = face.current;
    if (!panel || pending || turning.current) return;
    const reveal = () => {
      if (face.current === panel) setAnswer(shown ? '' : attempt);
    };
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !panel.animate
    ) {
      reveal();
      return;
    }
    const edge = (angle: number) => ({
      transform: 'perspective(1800px) rotateY(' + angle + 'deg) scale(.98)',
    });
    const flat = { transform: 'perspective(1800px) rotateY(0deg) scale(1)' };
    const out = panel.animate([flat, edge(shown ? 87 : -87)], {
      duration: 85,
      easing: 'ease-in',
      fill: 'forwards',
    });
    turning.current = out;
    out.onfinish = () => {
      if (face.current !== panel || turning.current !== out) return;
      out.cancel();
      reveal();
      const incoming = panel.animate([edge(shown ? -87 : 87), flat], {
        duration: 110,
        easing: 'ease-out',
      });
      turning.current = incoming;
      incoming.onfinish = () => {
        if (turning.current === incoming) turning.current = null;
      };
    };
  }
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
    if (!shown) {
      window.scrollTo(0, 0);
      return;
    }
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
        (!(e.target instanceof HTMLElement) ||
          !e.target.closest('button,a,input,select,summary'))
      ) {
        e.preventDefault();
        flip();
      }
      if (e.key === 'Escape') endReview();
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
        <a
          className="icon"
          href={exitLink}
          onClick={endReview}
          aria-label="End review"
        >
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
          <a className="primary" href={exitLink} onClick={endReview}>
            <ArrowLeft size={17} />
            {id.startsWith('wiki/')
              ? 'Back to Wiki'
              : id
                ? 'Back to notes'
                : 'Back to curriculum'}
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
          {/* The native flip button provides the keyboard and screen-reader
              action. A tap on the card surface invokes the same control. */}
          <fieldset
            aria-label="Flashcard"
            ref={face}
            className={'flash panel' + (shown ? ' revealed' : '')}
            key={attempt}
            onClickCapture={(e) => {
              if (
                !(e.target instanceof Element) ||
                e.target.closest('a,button,details,summary,select,input,label')
              )
                return;
              const selection = window.getSelection();
              if (
                selection &&
                !selection.isCollapsed &&
                e.currentTarget.contains(selection.anchorNode)
              )
                return;
              flip();
            }}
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
                <a className="inline-link wiki-from-card" href={wikiUrl(key)}>
                  <BookText size={16} /> Read in Wiki
                </a>
              </div>
            )}
            <button
              className={'card-flip' + (shown ? '' : ' reveal')}
              aria-expanded={shown}
              aria-keyshortcuts="Space"
              onClick={flip}
              disabled={pending}
            >
              <Flip size={18} />
              {shown ? 'Flip back' : 'Flip card'}{' '}
              <kbd aria-hidden="true">Space</kbd>
            </button>
          </fieldset>
          {shown && (
            <div className="review-controls">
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
            </div>
          )}
        </>
      )}
    </div>
  );
}
