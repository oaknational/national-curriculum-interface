# Workflows

The [CI workflow](ci.yml) checks the source code and runs the application tests
with committed mock data.

## CI triggers

- When a commit is pushed to `main`.
- When a pull request is opened, updated with new commits, reopened or marked
  ready for review.
- When GitHub requests checks for a group of changes in a merge queue.

## CI checks

| Job                 | What it checks                                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lint, check types` | Source formatting with `pnpm format:check`, ESLint with `pnpm lint`, and TypeScript with `pnpm type-check`. |
| `test`              | Unit tests with `pnpm test:ci`.                                                                             |
| `e2e tests`         | The mock browser suite with `pnpm test:e2e`, including a production build of the application.               |

Each job uses the Node.js and pnpm versions specified in
[package.json](../../package.json), installs dependencies from the committed
lockfile and generates Next.js route types before running its checks.

The shared [toolchain action](../actions/setup_node_pnpm/action.yml) installs the
dependencies. The [Playwright action](../actions/playwright/action.yml) installs
Chromium and its system dependencies, runs the browser tests and uploads their
report.

## CI results

Open the repository's **Actions** tab and select a CI run to see the result and
logs for each job. The generated Playwright HTML report is attached to the run
as an artifact with a seven-day retention period.

For local commands and setup, see [Development and checks](../../docs/development.md).
