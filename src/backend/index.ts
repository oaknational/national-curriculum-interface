import * as mockBackend from "./mock";
import * as fileBackend from "./file";
import type {
  SluggedStoreKey as SluggedStoreKeyFromShared,
  Store as StoreFromShared,
  StoreKey as StoreKeyFromShared,
} from "./shared";

export type Store = StoreFromShared;
export type StoreKey = StoreKeyFromShared;
export type SluggedStoreKey = SluggedStoreKeyFromShared;

export type BackendKey = "mock" | "file";
const BACKEND_KEYS: string[] = ["mock", "file"];

function parseBackendFromString(
  key: string | undefined,
  dflt: BackendKey,
): BackendKey {
  if (key && BACKEND_KEYS.includes(key)) {
    return key as BackendKey;
  }
  return dflt;
}

const BACKEND: BackendKey = parseBackendFromString(process.env.BACKEND, "mock");

export function getBackend() {
  if (BACKEND === "file") {
    return fileBackend;
  } else {
    return mockBackend;
  }
}

export async function getMany<T extends StoreKey>(
  modelSlug: T,
  queryParamsRaw?: Record<string, string | string[] | undefined>,
): Promise<Store[T]> {
  return getBackend().getMany(modelSlug, queryParamsRaw);
}

export async function getOne<T extends SluggedStoreKey>(
  modelSlug: T,
  slug: string,
): Promise<Store[T][number] | undefined> {
  return getBackend().getOne(modelSlug, slug);
}
