# Performance tests

The Playwright suite checks page timings and resource totals against budgets in
[performance.spec.ts](tests/performance.spec.ts). Run commands from the repository
root after completing the [setup and browser installation](../../README.md#testing).

## Run the checks

```bash
pnpm test:perf
```

With `BASE_URL` and `VERCEL_URL` unset, Playwright builds and starts the mock app
on port 3000. Stop any existing server there first. The suite checks the routes
in `mockRoutes`; a route returning HTTP 404 is skipped.

Failures appear in the terminal and in `playwright-report/`. Open the report with:

```bash
pnpm test:e2e:report
```

## Measurements and budgets

Measurements come from the browser's navigation and resource timing entries after
the load event and a short settling period. Request counts and transfer sizes
cover resource entries; they do not include the main document. Cached resources
and cross-origin timing restrictions can affect the reported sizes.

| Variable                  | Default | Measurement                                                                                       |
| ------------------------- | ------- | ------------------------------------------------------------------------------------------------- |
| `PERF_BUDGET_TTFB_MS`     | `800`   | Time from navigation start to the first response byte, in milliseconds.                           |
| `PERF_BUDGET_DCL_MS`      | `2500`  | Time to the end of the DOMContentLoaded event, in milliseconds.                                   |
| `PERF_BUDGET_LOAD_MS`     | `4500`  | Time to the end of the load event, in milliseconds.                                               |
| `PERF_BUDGET_REQUESTS`    | `140`   | Number of resource timing entries.                                                                |
| `PERF_BUDGET_TRANSFER_KB` | `1800`  | Resource transfer total in KB, using the larger of transfer and encoded-body size for each entry. |

Override budgets for a run when investigating a different environment:

```bash
PERF_BUDGET_TTFB_MS=1000 pnpm test:perf
```

Compare repeated runs in the same environment before changing a budget. Local
measurements may differ from a deployed site. These tests assert budgets; they
do not export baseline metrics or automatically recommend new budgets.

## Test your own server

Set `BASE_URL` to your server's URL. Playwright then uses that server instead of
starting one locally. With `BASE_URL` set, this suite uses the `accessibility`
route list in the spec file, rather than `mockRoutes`.
Check that the routes match the dataset your server uses.
