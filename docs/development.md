# Development and checks

Complete the [setup instructions](../README.md#setup) before running these
commands from the repository root.

## Local development

```bash
pnpm dev         # application at http://localhost:3000
pnpm storybook   # component examples at http://localhost:6006
```

Storybook shows components with sample data. Use `pnpm storybook:build` to build
its static output.

The [mock fixtures](../src/fixtures) use synthetic display content. When adding
examples, write original sample text rather than copying curriculum passages or
private snapshots. Preserve the cases the interface needs to render, such as
missing language values, nested glossary links and combined year groups. Language
table values are invented and are not translation or pronunciation guidance.

The [dev container](../.devcontainer/devcontainer.json) provides Node and pnpm.
With Docker running, open the repository in an editor that supports dev
containers. Inside the container, install dependencies and copy `.env.example`
as described in the setup instructions.

## Unit tests and code checks

```bash
pnpm test             # unit tests in watch mode
pnpm test:ci          # run unit tests once
pnpm test:coverage    # coverage report
pnpm lint             # ESLint
pnpm lint:styles      # stylelint
pnpm exec next typegen
pnpm type-check       # requires generated route types
pnpm format:check     # source formatting
```

Unit tests fail on unexpected console output. For local debugging only,
`TEST_ALLOW_LOGGING=1` allows that output. Tests and fixtures live alongside the
code they exercise.

## Browser checks

After installing Chromium with `pnpm exec playwright install chromium`:

```bash
pnpm test:e2e             # mock regression suite
pnpm test:e2e:ui          # interactive test runner
pnpm test:e2e:headed      # visible browser
pnpm test:e2e:report      # latest HTML report
pnpm test:perf            # timing and resource budgets
```

The default configuration builds and starts the mock app on port 3000 when
`BASE_URL` and `VERCEL_URL` are unset. Stop an existing server on that port before
running the suite. Tests run against a production build so they can check
prerendering as well as browser behaviour.

Reports are written to `playwright-report/`. See the
[performance guide](../tests/e2e/README.PERFORMANCE.md) for measurements and budget
overrides.

### Accessibility checks

After the same Chromium installation, run the accessibility suite:

```bash
pnpm test:a11y
pnpm test:a11y:extended
```

The [accessibility tests](../tests/e2e/tests/accessibility.spec.ts) use axe with
the `wcag2a` and `wcag2aa` tags. The extended command uses the alternate tag list
in that file. These commands use the browser setup and reports described above.

The suite checks its configured mock routes. With `BASE_URL` set, it uses the
`accessibility` routes in the file.
Routes returning HTTP 404 are skipped, so check that the expected pages were
tested when reading the report.

An automated scan covers selected pages and rules. A full accessibility review
also needs manual checks, including keyboard navigation and screen-reader use.

## Continuous integration

The [workflow guide](../.github/workflows/README.md) describes when CI runs,
which checks it performs and how to find the results. It uses the committed mock
data and does not require access to curriculum storage or a deployed application.

Local Git hooks run `lint-staged` before commits and validate messages against
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
The pre-push hook blocks uncommitted changes, then runs lint, TypeScript checks and tests.

## Troubleshooting local setup

| Symptom                                            | What to check                                                                                                                            |
| -------------------------------------------------- |------------------------------------------------------------------------------------------------------------------------------------------|
| Installation rejects the Node version              | Select the version required by `package.json`; with nvm, run `nvm install` and `nvm use` from the repository root.                       |
| The file backend cannot find its snapshot          | Check that `exports/<DATASET>.json` exists and matches `DATASET` in `.env`. Use `BACKEND=mock` for the included example data.            |
| The app cannot read `exports/math-html.json`       | Start with `pnpm dev` or `pnpm build`, which prepare the maths automatically. Run these commands from the repository root.               |
| Changes to a snapshot do not appear                | Stop and restart with `pnpm dev`, or rebuild and restart the production server. Both the data and prepared maths are cached per process. |
| Playwright reports that browsers are missing       | Run `pnpm exec playwright install chromium` for desktop checks. For the mobile checks, also run `pnpm exec playwright install webkit`.   |
| Browser checks use an unexpected app               | Stop an existing server on port 3000 and leave `BASE_URL` and `VERCEL_URL` unset for the local mock suite.                               |

## Configuration

Copy [.env.example](../.env.example) to `.env` for local development. The example
uses mock data and leaves analytics disabled. To use a supplied dataset, follow
[Using a local snapshot](snapshots.md).

## Analytics

Interaction events are schema-first. Add their names and property shapes to
[src/analytics/events.ts](../src/analytics/events.ts) before emitting them. UI
handlers import `track` from `@/analytics/track`; they must not import
`posthog-js` directly. Handler tests should mock `@/analytics/track`.

To enable analytics in your own copy, configure your own PostHog project.
Source-map uploads are separate from runtime analytics. The build enables them
only when `POSTHOG_API_KEY`, `POSTHOG_PROJECT_ID` and `NEXT_PUBLIC_POSTHOG_HOST`
are all set, as configured in [next.config.ts](../next.config.ts).
