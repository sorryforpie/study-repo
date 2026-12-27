# Curriculum maintenance

The Study reader and the fixed decks share a source. A correction under the existing card key updates the prompt and every topic that links to it. The [Wiki](wiki.md) has separately authored prose. Check it when changing a fact, even when the source appears in both views automatically. See the [coverage report](coverage.md) for the current inventory and [source review](sources.md) for clinical scope and limitations.

## Structure

The reading order is defined in [lib/curriculum.ts](../lib/curriculum.ts). Categories group the sections. Each section has one UTF-8 file in [content](../content), named for its section key. A section and each of its topics have a fixed deck. Groups within a topic are headings for scanning the page.

| Line            | Fields separated by a vertical bar                                       |
| --------------- | ------------------------------------------------------------------------ |
| `# section-key` | Title, editorial summary                                                 |
| `## topic-key`  | Title, editorial summary                                                 |
| `### Heading`   | Default citations for the following group of cards                       |
| `card-key`      | Label, question, answer, optional detail, optional replacement citations |

Leave the detail field empty to supply only a citation override. Omitting the citation field inherits the group's references. Keep the summary fields for editorial context. The compiler removes them from the reader so that each page goes straight to the material. It rejects malformed or empty groups, duplicate keys and duplicate questions. A prompt ends with one question mark, and should assess a single recall target.

Each heading groups its own fixed set of cards for study. The first permanent ID anchors the group link. Cross-linked concepts have a separate group at the end of a topic. For a topic with only one group and no additional links, the topic button covers that group.

Keys consist of lowercase ASCII letters, digits and hyphens. An existing key is a permanent identifier. For instance, the first citalopram dosing comparison is at `depression/antidepressants/citalopram` even if its label or options change. Never assign a different fact to a retired key.

## Correct a concept

1. Find its ID in the reader URL. Find the card in its original section and topic.
2. Change the wording under the same key. Identify the source, edition, population and clinical purpose for any changed claim. Preserve a meaningful competing recommendation in [comparisons.json](../content/comparisons.json).
3. Check the linked [Wiki passages](../wiki), [figures](../lib/figures.ts), [clinical comparisons](../lib/guides.ts), [dose tables](../lib/doses.ts) and search terms. Correct each representation together.
4. Run `npm run check` and `npm run report`. Review the report change alongside the edit. For UI changes, also rebuild and run the browser tests.
5. When a development server is already running, regenerate with `npm run content` and reload the page. This refreshes browser search and the profile API’s list of accepted IDs.

## Introduce a new concept

Search both the clinical term and its alternatives first. To include an existing card in another deck, append its ID to the destination topic in [shared.json](../content/shared.json). The destination reader links back to the primary topic. Sources, hidden status, bookmarks, FSRS memory and review counts follow the original ID. Whole-section and whole-curriculum queues deduplicate the membership.

For a distinct new recall target, add one row to the appropriate group. Add synonyms, abbreviations or common queries under its ID in [shortcuts.json](../content/shortcuts.json), separated by `|`. A title change does not need a new ID. Include tests for ambiguous terms, alternative spelling and relevant source or section filters. New section keys also need a category, a matching image in `public/art` and an update to the section inventory tests.

Give each new topic a home in its [Wiki chapter](wiki.md#editing-an-article). Associate each new concept with the paragraph or table row that explains it. Run `npm run lock:ids` after reviewing new IDs. This command extends the [card register](../content/ids.json) and [article register](../wiki/ids.json). Compilation rejects the loss of a registered key and the strict audit rejects unregistered additions. A change of identity requires migration of stored memory, hidden cards, saved links and review history. Editing the register alone would leave existing users with orphaned records.

## Citations and comparisons

Separate complete references with `+`. Each begins with a source key followed by an optional locator, for instance `mdd Table 3.3 + celexa25 §4.2`. The source registry begins in [lib/sources.ts](../lib/sources.ts). Compare-source panels store an ordered list of pairs, with a reference and a self-contained statement per row. Each row needs its own support. Order the current applicable recommendation first. Where a Canadian product monograph and a treatment guideline address different questions, specify the population, formulation, indication and units.

Internal page and supplement locators allow auditing. The compiler resolves a named work whenever the page or individual claim supports attribution, distinguishes a summary from direct review and suppresses duplicate citations to the same edition. A claim with no attributable publication remains in the study text without a source badge. Numeric page tokens permit searches such as `page 569`. Keep source documents, raw extraction, account data and local audit output out of Git.

## What the checks establish

- All four parts use consecutive page numbers. The 25 excluded front-matter and divider pages are enumerated in [scripts/audit.ts](../scripts/audit.ts). Content on image-only pages stays eligible. A range of three pages or fewer counts as a narrow citation.
- The strict audit flags a content page with no links, only wide ranges or fewer than three linked cards. It also checks supplement mappings, coverage of required publications, valid locators and published reference counts.
- [Supplement links](../tests/supplements.json) use original line numbers, including gaps for blank lines. The [checklist](../tests/coverage.json) records the expected first result for each requested condition or category. Both the initial and complete search indexes run against that list.
- The report writes per-page and per-publication card IDs, unlabelled cards, comparison IDs and unresolved issues to `.generated/coverage.json`. A reference count establishes traceability. Individual answers, calculations and clinical currency still require review against the cited edition.
