import z from "zod";

import { schemas, SluggedStoreKey, Store, StoreKey } from "./shared";

import { store } from "@/fixtures/basic";
import { paramFilter, parseQueryQueryString } from "@/utils/data";

export async function getMany<T extends StoreKey>(
  modelSlug: T,
  queryParamsRaw?: Record<string, string | string[] | undefined>,
) {
  const queryParams = parseQueryQueryString(queryParamsRaw);
  const model: Store[T] = store[modelSlug];
  const rawData = model.filter(paramFilter(queryParams));
  const schema = schemas[modelSlug];
  return z.array(schema).parse(rawData) as Store[T];
}

export async function getOne<T extends SluggedStoreKey>(
  modelSlug: T,
  slug: string,
) {
  const model: Store[T] = store[modelSlug];
  const rawData = model.find((s) => s.slug === slug);
  const schema = schemas[modelSlug];
  return schema.optional().parse(rawData) as Store[T][number];
}
