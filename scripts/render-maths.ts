/** Renders every `$$…$$` in the data to exports/math-html.json. See docs/architecture.md. */
import "dotenv/config";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { collectMathHtml } from "@/utils/portableText.server";
import { allMathTexts, MATH_HTML_FILE } from "@/utils/subject-math";

async function main() {
  const mathHtml = await collectMathHtml(await allMathTexts());

  await mkdir(path.dirname(MATH_HTML_FILE), { recursive: true });
  await writeFile(MATH_HTML_FILE, JSON.stringify(mathHtml));
  console.log(
    `[render-maths] Rendered ${Object.keys(mathHtml).length} expressions -> ${MATH_HTML_FILE}`,
  );
}

main().catch((err: unknown) => {
  console.error(`[render-maths] ${err instanceof Error ? err.message : err}`);
  process.exit(1);
});
