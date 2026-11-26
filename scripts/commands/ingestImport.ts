import { readFile } from "fs/promises";

import z from "zod";

import { schemas, Store, storeKeys } from "@/backend/shared";
import { contractSchemas } from "@/schemas/contract";

/**
 * Convert a raw store export into the file backend's Store JSON. Checked against
 * the contract and Store schemas, so a converted file can't fail in the app.
 */
export async function ingestImport({ path }: { path: string }) {
  const raw = JSON.parse(await readFile(path, "utf-8"));

  const store: Record<string, unknown[]> = {};
  for (const key of storeKeys) {
    let rows: unknown[] = raw[key];
    if (!Array.isArray(rows)) {
      throw new Error(`ingest export is missing "${key}"`);
    }
    if (key === "contentdescriptor") {
      // Descriptors without key-stage coverage cannot be placed in a view.
      // Drop them before parsing, since the schema rejects keystages: [].
      const before = rows.length;
      rows = rows.filter(
        (row) =>
          ((row as { keystages?: unknown[] }).keystages?.length ?? 0) > 0,
      );
      const dropped = before - rows.length;
      if (dropped > 0) {
        console.warn(
          `⚠️ dropped ${dropped} content descriptors with no key-stage coverage`,
        );
      }
    }
    if (key === "subcontentdescriptor") {
      // Raw exports mirror childless content descriptors as type 'single'
      // sub-content descriptors. Drop them to avoid duplicates.
      const before = rows.length;
      rows = rows.filter((row) => (row as { type?: string }).type !== "single");
      const dropped = before - rows.length;
      if (dropped > 0) {
        console.warn(
          `⚠️ dropped ${dropped} mirror sub-content descriptors (bumped childless content descriptors)`,
        );
      }
    }
    const converted = z.array(contractSchemas[key]).parse(rows);
    store[key] = z.array(schemas[key]).parse(converted);
  }
  return store as Store;
}
