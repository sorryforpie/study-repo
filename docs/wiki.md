# The CanPrep Wiki

[Screen gallery](preview.md) · [Curriculum map](coverage.md) · [Sources and editions](sources.md) · [Fixed decks](curriculum.md)

The Wiki and Study are two ways into the same curriculum. Wiki articles connect symptoms, diagnosis, clinical reasoning, management and evidence in continuous prose. The Study tab keeps the original topic outlines, summaries and fixed decks. Reading an article, following a citation or turning a card leaves the review schedule unchanged.

## Reading and finding articles

- **Wiki** opens a directory by section. The A–Z view lists article titles and their sections. In longer sections, **Find an article** filters the list by name, abbreviation, heading or clinical term. The filter stays in place when you go back.
- **Contents** moves among headings. On larger screens it follows the passage in view. Links in the text go to specific topics. Related articles include links back from other chapters.
- **Search** opens in the active collection. The Study and Wiki choices share a query, section and source filter. The Wiki groups results by article. A result can lead to a paragraph, table row, heading, individual source comparison or an entire chapter. Quotation marks restrict a phrase to the wording of the text, after normalizing spelling and punctuation.
- **References** beside a passage open its comparisons, publications, available locators and corresponding Study concepts. The bibliography numbers each work once in order of first use. A reference applies to the supporting concepts in the passage. Use the named statements in the text and the individual rows under **Compare sources** for differences in population, edition and dose. Select a source in the comparison to jump to its publication details. Material with no attributable work stays visible without a citation.
- **Saved** is the bookmark in the header. It holds articles, sections, topics and individual concepts. An article bookmark opens the start of that article.

## Study from an article

An article starts a session over the union of the fixed decks for its topics. A concept shared by several topics appears once in a session. Global limits, hidden cards and the existing FSRS memory apply. The Study link under a heading opens the original topic for a narrower review. Ending an article review in the same tab returns to the earlier reading position. A fresh review link opens the top of the article on exit.

Tap a flashcard or use Space to turn it over or back. The turn takes about 195 ms and is instant when the device requests reduced motion. Selecting text, opening a citation or changing a bookmark does not turn the card. After revealing an answer, **Read in Wiki** opens a highlighted passage linked to the same concept. The browser Back action can return to that attempt. Only Again, Hard, Good or Easy records a review.

## Editing an article

Files in [wiki](../wiki) are UTF-8 text. Each file corresponds to a section of the same name in [content](../content). The prose and cards are written separately. Update both when a fact changes. Begin with a definition or orienting clinical distinction. Group related topics, explain relationships and separate advice by indication, population, formulation, jurisdiction and publication date.

The following abbreviated example illustrates the file format. A complete article needs a body passage for every concept in each of its topics.

```text
# Electroconvulsive therapy | ECT, Modified ECT
[definition timing] Electroconvulsive therapy can act rapidly when severe illness makes delay dangerous.
## selection | Clinical indications and expected benefit
[timing] [Catatonia](psychosis/catatonia) can warrant early assessment for ECT.
### Response and remission
[outcomes] **Response** and remission are separate outcomes.
| Source | Outcome |
[outcomes] | CANMAT 2023 | A response rate of 65–75% in depressive episodes. |
```

| Mark | Meaning |
| --- | --- |
| `#` | Article title and optional comma-separated aliases after a vertical bar |
| `##` | Existing topic key, vertical bar and clinical heading |
| `###` | A subheading within the topic |
| `[key other-key]` | Concept keys for the current paragraph or row |
| `[topic/key]` | Another concept from this chapter |
| `- [key]` | One list item |
| `[phrase](section/topic)` | A link to a real topic in any chapter |
| `**term**` | Emphasis within a passage |
| `| Column | Column |` | Header for two to four columns, followed by rows of the same width with concept keys |

Write one paragraph, bullet, heading or table row per line. A lead paragraph uses the first topic's keys. Cite each concept in the body of its own topic as well. The first local body passage carrying a concept key is the destination from its card. Put the relevant information there. Keep prose, measurements and source details meaningful on a phone, where longer tables stack with column labels.

Check the named papers and source editions behind each claim. Revise the linked card, comparison rows, tables, illustrations and search aliases together if needed. [Source review](sources.md) describes the limits of the available evidence. Avoid private source names, editorial identifiers, HTML and external URLs in article prose. Put publication URLs in the source registry.

## Permanent links and compilation

An article's first topic supplies its permanent key. For example, the article above uses `wiki/ect/selection` for the bookmark and `#/wiki/ect/selection` for the route. Headings can be renamed without changing keys. Preserve the first topic when reorganizing an article. Search positions within paragraphs, table rows and comparisons can move with edits.

The [compiler](../scripts/wiki.ts) checks the chapter set, unique topic homes, links, article structure, concept ownership and registered keys. The [article register](../wiki/ids.json) protects saved links. A new article needs `npm run lock:ids` and review of the resulting changes. Any move that would remove an old key requires a migration plan. Only permanent article keys are valid Wiki bookmarks in the profile API.

The build creates a small directory, a file per chapter, and a full-text file requested on the first Wiki search. Study and Wiki searches run in the browser. When full article text is unavailable, the local directory and clinical index remain searchable and offer a retry. Search can locate an amount and unit in the same passage, including the ends of ranges. It does not calculate dosing or establish a patient-specific indication.

Run `npm run check`, `npm run report` and `npm run build`. After changing article names, aliases or ranking, run `npm run audit:wiki-search` to test the full clinical vocabulary and checklist against the compiled articles. Use the [browser and profile tests](../README.md#verification) for changes affecting navigation, bookmarks, study or sync. The checks establish that the material is linked. They cannot assess every clinical interpretation or replace a qualified review of the cited evidence.
