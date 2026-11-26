import type { StemLine, StemSegment } from "./stem";
import { buildGlossaryUrl } from "./url";

import type { Glossary } from "@/schemas";

/**
 * Sub-subjects with a full glossary page; the rest only get inline terms.
 * Each needs its own page copy in `cmsGlossary.pages`.
 */
export const SUBJECTS_WITH_GLOSSARY_PAGE = ["english"];

export type GlossaryIndex = {
  /** Every term as a whole word, longest first, ignoring case. */
  pattern: RegExp;
  termsByKey: Map<string, Glossary>;
};

/** How a term is looked up: case and spacing don't matter. */
export function glossaryKey(name: string) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function createGlossaryIndex(
  glossary: Glossary[],
): GlossaryIndex | null {
  const termsByKey = new Map(
    glossary
      .filter((term) => term.name.trim())
      .map((term) => [glossaryKey(term.name), term]),
  );
  if (termsByKey.size === 0) return null;

  // Longest first, so "noun phrase" wins over "noun".
  const alternatives = [...termsByKey.keys()]
    .sort((a, b) => b.length - a.length)
    .map((key) => escapeRegExp(key).replace(/ /g, "\\s+"));

  // Letters and digits either side mean it's part of a longer word ("pronoun").
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${alternatives.join("|")})(?![\\p{L}\\p{N}])`,
    "giu",
  );

  return { pattern, termsByKey };
}

function splitTextSegment(
  text: string,
  { pattern, termsByKey }: GlossaryIndex,
  excludedKey: string | undefined,
): StemSegment[] {
  const segments: StemSegment[] = [];
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const [matched] = match;
    const key = glossaryKey(matched);
    const term = termsByKey.get(key);
    if (!term || key === excludedKey) continue;

    if (match.index > cursor) {
      segments.push({ type: "text", value: text.slice(cursor, match.index) });
    }
    segments.push({ type: "glossary", text: matched, term: term.name });
    cursor = match.index + matched.length;
  }

  if (cursor < text.length) {
    segments.push({ type: "text", value: text.slice(cursor) });
  }

  return segments;
}

/**
 * Splits every occurrence of a glossary term out of the text segments of
 * parsed stem lines into its own `glossary` segment. Maths and links are left
 * alone. `excludeTerm` is skipped, so a definition never links to itself.
 */
export function enrichDescriptorTextWithGlossary(
  lines: StemLine[],
  index: GlossaryIndex,
  excludeTerm?: string,
): StemLine[] {
  const excludedKey = excludeTerm ? glossaryKey(excludeTerm) : undefined;
  return lines.map((line) =>
    line.flatMap((segment) =>
      segment.type === "text"
        ? splitTextSegment(segment.value, index, excludedKey)
        : [segment],
    ),
  );
}

/** A stable element id for a term, e.g. "glossary-noun-phrase". */
export function glossaryTermId(name: string) {
  const slug = glossaryKey(name)
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
  return `glossary-${slug}`;
}

/**
 * Element ids for a list of terms, unique among themselves and the `taken`
 * ids already on the page: a clash gets "-2", "-3"…
 */
export function glossaryTermIds(
  names: string[],
  taken: Iterable<string> = [],
): string[] {
  const used = new Set(taken);
  return names.map((name) => {
    const base = glossaryTermId(name);
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

/** Whether this sub-subject has a full glossary page: listed, and with terms. */
export function hasGlossaryPage(subjectSlug: string, glossary: Glossary[]) {
  return (
    SUBJECTS_WITH_GLOSSARY_PAGE.includes(subjectSlug) && glossary.length > 0
  );
}

/** The full glossary page, if this sub-subject has one. */
export function getGlossaryPageUrl(
  subjectSlug: string,
  glossary: Glossary[],
): string | undefined {
  return hasGlossaryPage(subjectSlug, glossary)
    ? buildGlossaryUrl(subjectSlug)
    : undefined;
}
