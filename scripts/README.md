# Scripts

Utilities for preparing data for the interface. Run commands from the repository
root after completing the [setup instructions](../README.md#setup).

| Utility                            | When it runs                                                                            | Output                                                                                            |
| ---------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [render-maths.ts](render-maths.ts) | Automatically before `pnpm dev` and `pnpm build`, or directly with `pnpm render-maths`. | `exports/math-html.json`, containing rendered maths and screen-reader text for the selected data. |
| [cli.ts](cli.ts), `import-store`   | Manually, when converting a separately supplied raw store export.                       | `exports/staging.json` or `exports/production.json`, depending on the chosen dataset.             |

The maths script reads the backend selected in `.env` and replaces the generated
maths file. The import command reads the local file passed to it and replaces the
chosen dataset file. Neither utility downloads data or requires access to private
storage.

For the import command, accepted format and validation behaviour, see
[Using a local snapshot](../docs/snapshots.md#raw-store-exports). For maths
rendering, see [Maths and accessibility](../docs/architecture.md#maths-and-accessibility).
