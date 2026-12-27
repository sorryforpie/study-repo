import { getChatGPTUser } from '../../chatgpt-auth';
import { mutate, read, storage } from '@/db';
import { Conflict, validPreferences, type Mutation } from '@/lib/study';
import ids from '../../../.generated/ids.json';
import articles from '../../../.generated/wiki-ids.json';

const known = new Set(ids);
const bookmarkable = new Set(articles);
const response = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-CanPrep-Time': String(Date.now()),
    },
  });
function valid(action: Mutation) {
  if (!action || typeof action !== 'object') return false;
  if (action.type === 'prefs') return Boolean(validPreferences(action.prefs));
  if (action.type === 'save')
    return (
      typeof action.saved === 'boolean' &&
      (known.has(action.id) || bookmarkable.has(action.id))
    );
  if (!known.has(action.id)) return false;
  if (action.type === 'hide')
    return (
      action.id.split('/').length === 3 && typeof action.hidden === 'boolean'
    );
  return (
    action.type === 'rate' &&
    action.id.split('/').length === 3 &&
    [1, 2, 3, 4].includes(action.grade) &&
    Number.isSafeInteger(action.reps)
  );
}
export async function GET(req: Request) {
  const identity = await getChatGPTUser();
  if (!identity) return response({ signedIn: false });
  const search = new URL(req.url).searchParams;
  const data = await read(
    storage(),
    identity.userId,
    identity.fullName || 'Learner',
    search.get('zone') ?? '',
    search.get('known'),
    search.get('changes') === '1',
  );
  return response(data);
}
export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  if (
    !req.headers.get('content-type')?.startsWith('application/json') ||
    req.headers.get('x-canprep') !== 'study' ||
    (origin && origin !== new URL(req.url).origin)
  )
    return response({ error: 'Invalid origin' }, 403);
  const identity = await getChatGPTUser();
  if (!identity) return response({ signedIn: false }, 401);
  const raw = await req.text();
  if (raw.length > 4096) return response({ error: 'Request too large' }, 413);
  const data = await Promise.resolve()
    .then(() => JSON.parse(raw))
    .catch(() => null);
  if (
    !data ||
    !Number.isSafeInteger(data.revision) ||
    typeof data.account !== 'string' ||
    typeof data.receipt !== 'string' ||
    !/^[\da-f-]{36}$/.test(data.receipt) ||
    !valid(data.action)
  )
    return response({ error: 'Invalid change' }, 400);
  try {
    const change = await mutate(
      storage(),
      identity.userId,
      data.account,
      data.revision,
      data.action,
      Date.now(),
      data.receipt,
    );
    return response(change);
  } catch (e) {
    if (e instanceof Conflict)
      return response({ error: 'Refresh required' }, 409);
    throw e;
  }
}
