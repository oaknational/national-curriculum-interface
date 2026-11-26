import { readFile } from "fs/promises";
import path from "path";

import { z } from "zod";

import { schemas, SluggedStoreKey, Store, StoreKey } from "./shared";

import { paramFilter, parseQueryQueryString } from "@/utils/data";
import { getDataset } from "@/utils/dataset";

type FileStore = { [K in StoreKey]?: Store[K] };

// The export is a build-time snapshot, so it is parsed once per process and the
// promise shared by every query. A rejected read is evicted so it can retry.
const dataByDataset = new Map<string, Promise<FileStore>>();

function loadFileData(): Promise<FileStore> {
  const dataset = getDataset();
  const cached = dataByDataset.get(dataset);
  if (cached) {
    return cached;
  }

  const filePath = path.join(process.cwd(), `exports/${dataset}.json`);
  const pending = readFile(filePath, "utf-8").then(
    (file) => JSON.parse(file) as FileStore,
  );
  pending.catch(() => {
    if (dataByDataset.get(dataset) === pending) {
      dataByDataset.delete(dataset);
    }
  });
  dataByDataset.set(dataset, pending);
  return pending;
}

async function getModel<T extends StoreKey>(modelSlug: T): Promise<Store[T]> {
  const data = await loadFileData();
  return (data[modelSlug] ?? []) as Store[T];
}

export async function getMany<T extends StoreKey>(
  modelSlug: T,
  queryParamsRaw?: Record<string, string | string[] | undefined>,
) {
  const queryParams = parseQueryQueryString(queryParamsRaw);
  const model = await getModel(modelSlug);
  const rawData = model.filter(paramFilter(queryParams));
  const schema = schemas[modelSlug];
  try {
    return z.array(schema).parse(rawData) as Store[T];
  } catch (err) {
    console.log({ modelSlug, rawData });
    throw err;
  }
}

export async function getOne<T extends SluggedStoreKey>(
  modelSlug: T,
  slug: string,
) {
  const model = await getModel(modelSlug);
  const found = model.find((s) => s.slug === slug);
  if (!found) {
    return undefined;
  }
  const schema = schemas[modelSlug];
  return schema.parse(found) as Store[T][number];
}
