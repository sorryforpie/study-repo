import {
  readCatalogue,
  searchRunner,
  type Start,
  type Request,
} from './search-runner.ts';

let run: ReturnType<typeof searchRunner>;
self.addEventListener('message', ({ data }: MessageEvent<Start | Request>) => {
  if ('catalogue' in data) {
    run = searchRunner(readCatalogue(data.catalogue), data.version, (reply) =>
      self.postMessage(reply),
    );
  } else run(data);
});
