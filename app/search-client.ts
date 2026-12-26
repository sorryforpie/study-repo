import type { Library } from '@/lib/curriculum';
import {
  searchRunner,
  type Query,
  type Reply,
  type Request,
} from '@/lib/search-runner';

type Receive = (reply: Reply) => void;
type Subscribe = (query: Query, receive: Receive) => () => void;
const clients = new WeakMap<Library, Subscribe>();

// Keep queries in this tab. Transfer the original UTF-8 bytes instead of
// fetching the catalogue twice or copying an entire parsed object graph.
export function prepareSearch(
  data: Library,
  version: string,
  catalogue: ArrayBuffer,
) {
  if (clients.has(data)) return;
  const jobs = new Map<number, { query: Query; receive: Receive }>();
  let serial = 0;
  let worker: Worker | undefined;
  let send: (request: Request) => void;
  function deliver(reply: Reply) {
    jobs.get(reply.id)?.receive(reply);
    if (reply.complete) jobs.delete(reply.id);
  }
  function fallback() {
    worker?.terminate();
    worker = undefined;
    send = searchRunner(data, version, deliver);
    for (const [id, { query }] of jobs) send({ id, query });
  }
  try {
    const task = new Worker(
      new URL('../lib/search.worker.ts', import.meta.url),
      { type: 'module' },
    );
    worker = task;
    task.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (worker === task) deliver(data);
    };
    task.onmessageerror = task.onerror = () => {
      if (worker === task) fallback();
    };
    task.postMessage({ catalogue, version }, [catalogue]);
    send = (request) => task.postMessage(request);
  } catch {
    fallback();
  }
  clients.set(data, (query, receive) => {
    const id = ++serial;
    jobs.set(id, { query, receive });
    send({ id, query });
    return () => {
      if (jobs.delete(id)) send({ id });
    };
  });
}
export function searchClient(data: Library) {
  return clients.get(data)!;
}
