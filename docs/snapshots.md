# Using a local snapshot

Use the `file` backend if you have received a curriculum snapshot separately.
The default `mock` backend needs no snapshot or credentials.

## App-ready JSON

Place an app-ready snapshot at `exports/staging.json`, then set these values in
`.env`:

```dotenv
BACKEND=file
DATASET=staging
```

The file backend reads `exports/<DATASET>.json`. The supported dataset names are
`staging` and `production`; they select a local filename, not a remote service.

Start the development server:

```bash
pnpm dev
```

Or build and start a production server:

```bash
pnpm build
pnpm start
```

Both paths use the local file without downloading or replacing it. The store and
rendered maths are cached per process. After changing the snapshot, stop the
server and rerun `pnpm dev`, or rebuild and restart the production server.

## Raw store exports

If your supplied file is a raw `store.json` export, convert it before selecting
the file backend:

```bash
pnpm exec tsx scripts/cli.ts import-store /path/to/store.json staging
```

Replace the path with your supplied file. The optional final argument is
`staging` or `production` and defaults to `staging`. The command writes
`exports/staging.json`, replacing any existing file for that dataset.

The converter expects these collections:

- `subject`
- `subsubject`
- `strand`
- `substrand`
- `contentdescriptor`
- `subcontentdescriptor`
- `glossary`

[Contract schemas](../src/schemas/contract.ts) define the accepted raw format.
The [import command](../scripts/commands/ingestImport.ts) transforms and validates
it against the application's [store schemas](../src/backend/shared.ts).
App-ready snapshots do not need this conversion; the file backend validates
records as they are queried.

Keep raw files outside the repository and converted snapshots in `exports/`,
which Git ignores. The generated `exports/math-html.json` file is also ignored
by Git.
