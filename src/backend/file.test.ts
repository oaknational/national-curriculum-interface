// @vitest-environment node
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { ingestImport } from "../../scripts/commands/ingestImport";

import { storeKeys } from "@/backend/shared";

describe("glossary file store", () => {
  let directory: string;
  beforeEach(async () => {
    directory = await mkdtemp(path.join(tmpdir(), "glossary-store-"));
    vi.spyOn(process, "cwd").mockReturnValue(directory);
    vi.stubEnv("DATASET", "staging");
    vi.resetModules();
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await rm(directory, { recursive: true, force: true });
  });

  async function importStore(glossary?: unknown) {
    const raw: Record<string, unknown> = Object.fromEntries(
      storeKeys.filter((key) => key !== "glossary").map((key) => [key, []]),
    );
    if (glossary !== undefined) raw.glossary = glossary;
    const source = path.join(directory, "raw.json");
    await writeFile(source, JSON.stringify(raw));
    const store = await ingestImport({ path: source });
    await mkdir(path.join(directory, "exports"), { recursive: true });
    await writeFile(
      path.join(directory, `exports/${process.env.DATASET}.json`),
      JSON.stringify(store),
    );
    return import("./file");
  }

  test.each(["staging", "production"])(
    "imports ordered examples and filters terms by subsubject ID on %s",
    async (dataset) => {
      vi.stubEnv("DATASET", dataset);
      const entry = {
        id: "term-1",
        name: "Adverb",
        description: "Modifies a verb.",
        subjectId: "english",
        examples: ["Quickly", "Yesterday"],
      };
      const backend = await importStore([
        entry,
        { ...entry, id: "term-2", subjectId: "computing" },
      ]);
      const { id: _id, ...fields } = entry;
      expect(
        await backend.getMany("glossary", { subjectId: "english" }),
      ).toEqual([fields]);
    },
  );

  test("accepts an empty glossary collection", async () => {
    const backend = await importStore([]);
    expect(await backend.getMany("glossary")).toEqual([]);
  });

  test("rejects a missing glossary collection", async () => {
    await expect(importStore()).rejects.toThrow(
      'ingest export is missing "glossary"',
    );
  });

  test.each([null, {}, [{ name: "Missing identity and subject" }]])(
    "rejects a malformed glossary collection: %j",
    async (glossary) => {
      await expect(importStore(glossary)).rejects.toThrow();
    },
  );

  test("still rejects missing established collections", async () => {
    const source = path.join(directory, "missing.json");
    await writeFile(source, JSON.stringify({ glossary: [] }));
    await expect(ingestImport({ path: source })).rejects.toThrow(
      'missing "subject"',
    );
  });
});
