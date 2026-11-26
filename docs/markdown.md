# Curriculum Markdown

The app formats Markdown directly from the same curriculum snapshot and selectors
as its website.

## Endpoints

Start at `/markdown`. Each subject has:

- `/markdown/subjects/{subject}`: overview, all delivered strands and glossary terms.
- `/markdown/subjects/{subject}/by-keystage/overview` (also `by-strand/overview`):
  subject overview and links to the available views.
- `/markdown/subjects/{subject}/by-keystage/{year, key stage or phase}`.
- `/markdown/subjects/{subject}/by-strand/{strand}`.
- `/markdown/subjects/{subject}/glossary` where the website has a glossary page.
- Either detailed view followed by `/content-descriptor/{slug}` or
  `/sub-content-descriptor/{slug}` for a statement and its parent context.

## Rendering and caching

The homepage and subject pages advertise their Markdown alternative in the HTTP
`Link` header. Markdown always has `Content-Type: text/markdown; charset=utf-8`,
independent of `Accept`, so there are no HTML/Markdown cache variants.

Browse views are prerendered; descriptor deep links are generated on demand and
cached by Next.js. They use the bundled dataset; rebuild to publish changed data.
See [Static generation](architecture.md#static-generation). No additional
environment variables or services are required. Missing subjects, views or
descriptors return HTTP 404.

## Content formatting

### Maths

[The text formatter](../src/markdown/text.ts) retains the LaTeX body and normalises
Oak's `$$...$$` notation for Markdown: inline expressions use `$...$`, while
standalone equations and multiline expressions use `$$` on separate lines. Prose line breaks are
preserved, so lettered answer options remain on separate lines. Empty HTML comments
provide invisible delimiter boundaries where VS Code needs them (for example,
between a fraction and a plural “s”). Nested lists add structural indentation,
which the reader removes before interpreting maths. Typesetting depends on the
reader's Markdown maths support.

### Statements and guidance

Each year/stage group has one heading and a bullet per descriptor, with child
statements nested under their own parent. A parent's guidance and examples follow
its statement, before its children. When the parent has
children, its notes use a Markdown quote block so guidance bullets cannot merge with
the child statements. Child guidance and examples stay with that child. Both retain
the website's “Non-statutory guidance” and “Non-statutory examples” labels.
Descriptor phrases use their authored names without prepending the separate
connector field, matching the website cards; the shared stem/connector statement
appears once per sub-strand. A single subject-practice statement is a paragraph;
multiple statements are bullets.

### Vocabulary and phonics

English vocabulary words retain their language-labelled
translations in a four-column table per word-list: English statutory word, French,
Spanish and German. Translations are labelled non-statutory once above each table;
word-specific examples stay in the English cell. Missing translations use a dash
without shifting the language positions. Legacy single-string guidance supplies
French only, and unexpected extra entries remain labelled alongside their word.
Phonics uses one table per year/stage group, with a row per sound and
French, Spanish and German columns. Descriptions, graphemes and non-statutory
examples stay labelled and separated by line breaks within cells; missing variants
show a dash. Pipes are escaped so authored text cannot split a cell. Vocabulary or
phoneme groups containing multiline TeX retain the list layout because table cells
cannot contain that maths block. History content choices and RSHE/science
context retain their website meaning. Query-string UI filters are not applied: a
strand export contains its complete content.

### Repeated headings

A sub-strand marked as duplicating its parent omits its repeated title; exact
parent/child title-and-description matches also collapse for older snapshots without
that flag. An identical parent description appears once; distinct child descriptions,
delivery context and all statements are retained. This does not deduplicate statements
across years, subjects or other sections.

## Tests

Run `pnpm test:ci src/markdown` for fidelity, completeness and routing checks against
the mock curriculum. `pnpm exec playwright test tests/e2e/tests/markdown.spec.ts --project=chromium`
also checks discovery headers, real HTTP responses and caching on a production build.
The formatter adds no runtime dependencies. Test-only dependencies include
Microsoft's `@vscode/markdown-it-katex` renderer and `markdown-it`, so maths
regressions exercise the actual parser instead of checking source retention alone.
Static informational pages are outside this curriculum export.
