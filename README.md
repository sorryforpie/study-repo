# CanPrep Psychiatry

A Canadian psychiatry study companion for residents preparing for the Royal College examination. Read the curriculum, follow links between related topics, or review a fixed deck using FSRS. The [coverage report](docs/coverage.md) lists the current section and card counts.

CanPrep is an independent educational project. It has no Royal College affiliation. Clinical decisions require current local guidance, product information and professional judgement.

[See the laptop, phone and tablet screens](docs/preview.md)

## Run locally

Use an up-to-date Node.js 24 release with npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev -- --port 3000 --host 127.0.0.1
```

Open [CanPrep on localhost](http://127.0.0.1:3000). Startup compiles the curriculum, applies local D1 migrations and starts vinext with the Sites development plug-in. Development sign-in is simulated on loopback. No cloud database credentials are needed.

| Goal                                       | Location                                      |
| ------------------------------------------ | --------------------------------------------- |
| Read, bookmark or study a topic            | Study → section → topic                       |
| Find a term, dose, source or page          | Search, ⌘ K on Mac or Ctrl K on Windows       |
| Review a part of a topic                   | Study button next to the heading              |
| Review everything scheduled                | Today’s review                                |
| Reveal an answer and rate recall           | Space, then 1–4 for Again, Hard, Good or Easy |
| Change scheduling, time zone or appearance | Study settings                                |
| Restore a hidden card                      | Profile → Hidden cards                        |
| Inspect publications and editions          | Sources                                       |

## Verification

```sh
npm run check
npm run report
npm run build
```

The check runs TypeScript, lint, unit tests and a strict source audit. The report updates [docs/coverage.md](docs/coverage.md) and a local machine-readable map. A production build stays local.

Install Playwright browsers once for browser tests. On Linux, the `--with-deps` option can require system package installation.

```sh
npx playwright install --with-deps chromium firefox webkit
npm run test:browser
```

Playwright starts the built worker on loopback at port 8787 with a separate database under `.wrangler/qa`. It exercises keyboard and touch input, phone, tablet and desktop layouts, accessibility checks, review sessions and concurrent devices. The profile integration test can also run against this worker. Start `npm run start:test` in one terminal and `npm run test:profile` in another. Restart an already running worker after rebuilding.

## Architecture

- **Reading and search** use React with vinext. The build emits the reader data and a versioned, compressed MiniSearch index. The browser can find sections, topics and key concepts while the full index loads. A browser worker handles indexing and queries. If workers are unavailable, the page runs the same engine. Search terms stay in the tab and out of URLs.
- **Review** uses the FSRS-6 model and scheduler from [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs). A card can belong to multiple topics. Rating it updates one memory record and one daily count, across all study modes.
- **Accounts** use the ChatGPT Sites gateway and its signed-in user identity. The same person gets the same D1 profile on different devices. A separate preview without a Sites identity can save locally on that device. Local preview data stays separate from account data.
- **Storage** uses a D1 binding named `DB`, defined in [the hosting configuration](.openai/hosting.json). Schema changes live in [db/schema.ts](db/schema.ts) and [drizzle](drizzle). The local database ID is a placeholder.

The profile endpoint relies on trusted Sites identity headers. Keep the development and test servers on loopback. A public host must authenticate requests and strip client-supplied identity headers before passing requests to the worker. See [account and scheduling behaviour](docs/sync.md) for data handling and the outstanding checks on a real signed-in site.

## Maintaining the curriculum

Read the [editorial guide](docs/curriculum.md) before changing card keys, links or citations. The [source review](docs/sources.md) records scope, editions, differing recommendations and access limitations. The repository contains authored study material and reference metadata. The source files supplied for review, downloaded articles, local databases and generated bundles are excluded.
