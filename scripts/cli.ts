#!/usr/bin/env ./node_modules/.bin/tsx
import "dotenv/config";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { ingestImport } from "./commands/ingestImport";
import { mkdir, writeFile } from "fs/promises";
import { dirname, relative } from "path";

yargs(hideBin(process.argv))
  .command(
    "import-store <path> [dataset]",
    "convert an ingest-pipeline store export into exports/<dataset>.json",
    (yargs) => {
      return yargs
        .positional("path", {
          describe: "path to the ingest store.json",
          type: "string",
        })
        .positional("dataset", {
          describe: "dataset file to write",
          choices: ["staging", "production"],
          default: "staging",
        })
        .demandOption("path");
    },
    async (argv) => {
      const json = await ingestImport({ path: argv.path });
      const filepath = `${__dirname}/../exports/${argv.dataset}.json`;
      await mkdir(dirname(filepath), { recursive: true });
      await writeFile(filepath, JSON.stringify(json, null, 2));
      const relFilepath = relative(process.cwd(), filepath);
      console.log(`🏁 written to: ${relFilepath}`);
      process.exit(0);
    },
  )
  .parse();
