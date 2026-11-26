let ID = 0;
const ids = new Map<string, string>();

/**
 * Generate a unique id for a [slug, scope] pair.
 * @param slug
 * @param scope
 * @returns
 */
export function generateId(slug: string, scope: string) {
  const key = [scope, slug].join(".");
  if (!ids.has(key)) {
    ids.set(key, String(ID++));
  }
  return ids.get(key)!;
}

export function nameFromSlug(value: string) {
  return value
    .split("-")
    .map((v, index) => {
      return index === 0 ? `${v[0]?.toUpperCase()}${v.slice(1)}` : v;
    })
    .join(" ");
}

/**
 * Create an {_id, slug} object to mix-in to other mock objects.
 * @param slug @see generateId
 * @param scope @see generateId
 * @returns
 */
export function generateSlugIdPair(slug: string, scope: string) {
  return {
    _id: generateId(slug, scope),
    slug,
  };
}

/**
 * Reference a previously generated [scope, slug] pair. Returns undefined if not generated.
 * @param slug @see generateId
 * @param scope @see generateId
 * @returns
 */
export function getIdForSlug(slug: string, scope: string) {
  const key = [scope, slug].join(".");
  return ids.get(key)!;
}
