import { useCallback, useEffect, useRef, useState } from 'react';
import {
  apply,
  applyUpdates,
  initial,
  localChange,
  type Change,
  type Profile,
  type ProfileUpdates,
  type Mutation,
} from '@/lib/study';

const LOCAL = 'canprep-device-v1';
const timezone = () => new Intl.DateTimeFormat().resolvedOptions().timeZone;
function deviceProfile(): Profile {
  const saved = localStorage.getItem(LOCAL);
  return saved ? { hidden: [], ...JSON.parse(saved) } : initial(timezone());
}
function authorize() {
  // Limit a failed redirect if cookies are blocked. Never fall back to a
  // different user's local profile on a signed-in site.
  const now = Date.now();
  try {
    if (Number(sessionStorage.getItem('canprep-redirect')) > now - 15000)
      return false;
    sessionStorage.setItem('canprep-redirect', String(now));
  } catch {
    return false;
  }
  const back = encodeURIComponent('/' + window.location.hash);
  window.location.replace('/signin-with-chatgpt?return_to=' + back);
  return true;
}
const syncWarning = 'Unable to sync. Check your connection and retry.';
export function useProfile(setTime: (time: number) => void) {
  const [profile, setProfile] = useState<Profile>();
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);
  const state = useRef<Profile | undefined>(undefined);
  const busy = useRef(false);
  const hadAccount = useRef(false);
  const offset = useRef(0);
  const clock = useCallback(() => Date.now() + offset.current, []);
  const syncClock = useCallback(
    (res: Response) => {
      const sent = Number(res.headers.get('X-CanPrep-Time'));
      if (!sent || !Number.isFinite(sent)) return;
      // A slow device or incorrect system clock must not release reviews early.
      offset.current = sent - Date.now();
      // Batch the clock and the snapshot in the same render. Study retains
      // its first prompt so a later correction would leave the wrong card up.
      setTime(sent);
    },
    [setTime],
  );
  const active = useRef<AbortController | undefined>(undefined);
  const update = useCallback((p: Profile | undefined) => {
    state.current = p;
    setProfile(p);
  }, []);
  const refresh = useCallback(
    async (
      reconciling = false,
      confirmation?: { receipt: string; accepted: boolean },
    ) => {
      if (busy.current && !reconciling) return false;
      active.current?.abort();
      const controller = new AbortController();
      active.current = controller;
      const { signal } = controller;
      const timeout = window.setTimeout(
        () => controller.abort('timeout'),
        15000,
      );
      const p = state.current;
      const query = new URLSearchParams({ zone: timezone() });
      if (p && p.account !== 'local') {
        query.set('known', p.account + '-' + p.revision);
        query.set('changes', '1');
      }
      try {
        const res = await fetch('/api/profile?' + query, {
          cache: 'no-store',
          signal,
        });
        if (res.status === 401) {
          update(undefined);
          if (!authorize())
            setNotice(
              'Unable to sign in with ChatGPT. Check browser cookies and try again.',
            );
          return false;
        }
        if (!res.ok) throw new Error();
        const incoming: Profile | ProfileUpdates | { signedIn: false } | null =
          await res.json();
        if (signal.aborted) return false;
        if (incoming && 'signedIn' in incoming) {
          const host = window.location.hostname;
          if (
            hadAccount.current ||
            /(^|\.)chatgpt(-team)?\.site$/.test(host) ||
            (process.env.NODE_ENV === 'development' &&
              ['localhost', '127.0.0.1'].includes(host))
          ) {
            update(undefined);
            if (!authorize())
              setNotice(
                'Unable to sign in with ChatGPT. Check browser cookies and try again.',
              );
            return false;
          }
          // Standalone previews have no Sites gateway. Keep them device-only.
          const local = deviceProfile();
          if (p?.account !== 'local' || p.revision !== local.revision)
            update(local);
        } else if (incoming) {
          hadAccount.current = true;
          syncClock(res);
          if ('changes' in incoming) {
            if (!p) throw new Error('Profile missing');
            update(applyUpdates(p, incoming));
            if (confirmation)
              confirmation.accepted =
                incoming.changes[0]?.receipt === confirmation.receipt;
          } else update(incoming);
          try {
            sessionStorage.removeItem('canprep-redirect');
          } catch {
            /* Optional storage. */
          }
        } else if (p?.account !== 'local') syncClock(res);
        setNotice('');
        return true;
      } catch {
        if (!signal.aborted || signal.reason === 'timeout')
          setNotice(syncWarning);
        return false;
      } finally {
        clearTimeout(timeout);
      }
    },
    [update, syncClock],
  );
  const cancel = useCallback(() => active.current?.abort(), []);
  useEffect(() => {
    const first = window.setTimeout(() => void refresh(), 0);
    const visible = () => {
      if (!document.hidden) void refresh();
    };
    const restored = (event: PageTransitionEvent) => {
      if (event.persisted) visible();
    };
    const poll = setInterval(visible, 30000);
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('focus', visible);
    window.addEventListener('online', visible);
    window.addEventListener('storage', visible);
    window.addEventListener('pageshow', restored);
    return () => {
      cancel();
      clearTimeout(first);
      clearInterval(poll);
      document.removeEventListener('visibilitychange', visible);
      window.removeEventListener('focus', visible);
      window.removeEventListener('online', visible);
      window.removeEventListener('storage', visible);
      window.removeEventListener('pageshow', restored);
    };
  }, [refresh, cancel]);

  async function send(action: Mutation) {
    const p = state.current;
    if (busy.current || !p) return false;
    busy.current = true;
    cancel();
    setPending(true);
    let reload: 'stale' | 'session' | undefined;
    let receipt: string | undefined;
    try {
      let next: Profile;
      if (p.account === 'local') {
        const change = await localChange(p, action, Date.now());
        const localNext = apply(p, change);
        const save = () => {
          if (deviceProfile().revision !== p.revision) return false;
          localStorage.setItem(LOCAL, JSON.stringify(localNext));
          return true;
        };
        const saved = navigator.locks
          ? await navigator.locks.request(LOCAL, save)
          : save();
        if (!saved) {
          reload = 'stale';
          return false;
        }
        next = localNext;
      } else {
        receipt = crypto.randomUUID();
        const request = new AbortController();
        const timeout = window.setTimeout(() => request.abort(), 20000);
        try {
          const res = await fetch('/api/profile', {
            method: 'POST',
            signal: request.signal,
            headers: {
              'Content-Type': 'application/json',
              'X-CanPrep': 'study',
            },
            body: JSON.stringify({
              account: p.account,
              revision: p.revision,
              action,
              receipt,
            }),
          });
          if (res.status === 401) {
            update(undefined);
            setNotice('');
            reload = 'session';
            return false;
          }
          if (res.status === 409) {
            reload = 'stale';
            return false;
          }
          if (!res.ok) throw new Error();
          const change = (await res.json()) as Change;
          if (change.receipt !== receipt || change.revision !== p.revision + 1)
            throw new Error();
          syncClock(res);
          next = apply(p, change);
        } finally {
          clearTimeout(timeout);
        }
      }
      update(next);
      setNotice('');
      return true;
    } catch {
      if (p.account === 'local') {
        setNotice(
          'Unable to save on this device. Check browser storage and try again.',
        );
        return false;
      }
      // The server may have committed before the response was interrupted.
      // Verify our receipt even if a second device has already written again.
      const confirmation = receipt ? { receipt, accepted: false } : undefined;
      if (!(await refresh(true, confirmation))) return false;
      const latest = state.current;
      if (latest?.account !== p.account) return false;
      if (
        confirmation?.accepted ||
        (receipt &&
          latest.revision === p.revision + 1 &&
          latest.receipt === receipt)
      )
        return true;
      setNotice(
        latest.revision !== p.revision
          ? 'Progress changed on another device. Check the updated queue.'
          : 'Change not confirmed. Please try again.',
      );
      return false;
    } finally {
      if (
        reload &&
        (await refresh(true)) &&
        reload === 'stale' &&
        state.current?.account === p.account
      ) {
        setNotice(
          'Progress changed on another device. Check the updated queue.',
        );
      }
      busy.current = false;
      setPending(false);
    }
  }
  return { profile, send, notice, pending, refresh, clock };
}
