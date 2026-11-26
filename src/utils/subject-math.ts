import { readFile } from "fs/promises";
import path from "path";

import { getMany } from "@/backend";
import { getSubjectTree } from "@/utils/store-helpers";
import { pickMathHtml, type MathHtmlMap } from "@/utils/portableText";

// Written by `pnpm render-maths`. See docs/architecture.md.
export const MATH_HTML_FILE = "exports/math-html.json";

/** Every string inside `value`, however deeply nested. */
function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(allStrings);
  }
  return [];
}

async function readRenderedMath(): Promise<MathHtmlMap> {
  try {
    const file = await readFile(
      path.join(process.cwd(), MATH_HTML_FILE),
      "utf-8",
    );
    return JSON.parse(file) as MathHtmlMap;
  } catch (cause) {
    throw new Error(
      `Couldn't read ${MATH_HTML_FILE}. Run \`pnpm render-maths\` to write it.`,
      { cause },
    );
  }
}

// Read once per process, like the data export it was rendered from.
let renderedMath: Promise<MathHtmlMap> | undefined;

function loadRenderedMath() {
  renderedMath ??= readRenderedMath();
  return renderedMath;
}

/** Every text in the data, for `scripts/render-maths.ts` to render. */
export async function allMathTexts() {
  const data = await Promise.all([
    getMany("subsubject"),
    getMany("contentdescriptor"),
    getMany("subcontentdescriptor"),
    getMany("glossary"),
  ]);
  return allStrings(data);
}

export async function getSubjectMathHtml(subjectSlug: string) {
  const [tree, rendered] = await Promise.all([
    getSubjectTree(subjectSlug),
    loadRenderedMath(),
  ]);
  return pickMathHtml(allStrings(tree), rendered);
}
