// Keep filters and scroll position in tab memory, keyed by the browser's
// visit ID. Older browsers get an opaque number in their history state.
export type Visit = {
  hash: string;
  scroll?: number;
  articleOrigin?: string;
  filters: Map<string, string>;
};
// A result's originating search stays in this tab. Never put a learner's
// query, identity or filters into a link or the browser's history state.
type SearchPosition = {
  account: string;
  query: string;
  wiki: boolean;
  section: string;
  source: string;
  selected: string;
  limit: number;
};
export const pendingSearch = new WeakMap<Visit, SearchPosition>();

export function readingHistory(change: (entry: Visit) => void) {
  const scroll = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  const visits = new Map<number | string, Visit>();
  const navigation = (
    window as Window & { navigation?: { currentEntry?: { key: string } } }
  ).navigation;
  const initialState = history.state;
  let current: Visit | undefined;
  let serial = 0;
  const fragment = () => location.hash.replace(/^#\/?/, '');
  // The app router may reset scroll during the frame before hashchange.
  // Capture the departing position while the previous page is still mounted.
  let departingScroll: number | undefined;
  const remember = () => {
    if (current && current.hash !== fragment())
      departingScroll = window.scrollY;
  };
  const navigate = () => {
    if (current) current.scroll = departingScroll ?? window.scrollY;
    departingScroll = undefined;
    const hash = fragment();
    const key = navigation?.currentEntry?.key;
    const previous = visits.get(key ?? history.state?.canprepVisit);
    if (previous && previous.hash === hash) current = previous;
    else {
      // A review launched from an article can return to the exact visit.
      // Bookmarked review URLs and new tabs have no originating page.
      const articleOrigin =
        hash.startsWith('study/wiki/') && current?.hash.startsWith('wiki/')
          ? current.hash
          : undefined;
      current = { hash, articleOrigin, filters: new Map() };
      if (key) visits.set(key, current);
      else {
        try {
          // A fresh hash creates an entry with no state. Keep the router's
          // document metadata so traversals stay on the current page.
          history.replaceState(
            { ...initialState, ...history.state, canprepVisit: ++serial },
            '',
          );
          visits.set(serial, current);
        } catch {
          /* Navigation still works if history writes are unavailable. */
        }
      }
    }
    change(current);
  };
  navigate();
  window.addEventListener('popstate', remember, true);
  window.addEventListener('hashchange', navigate);
  return () => {
    window.removeEventListener('popstate', remember, true);
    window.removeEventListener('hashchange', navigate);
    history.scrollRestoration = scroll;
  };
}
