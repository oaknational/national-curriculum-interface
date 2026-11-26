import "server-only";

import { renderMath } from "@/utils/renderMath";
import { mathTokens, type MathHtmlMap } from "@/utils/portableText";

/** Build time only. See "Maths (MathJax)" in the README. */
export async function collectMathHtml(
  texts: Iterable<string>,
): Promise<MathHtmlMap> {
  const mathHtml: MathHtmlMap = {};

  for (const token of mathTokens(texts)) {
    mathHtml[token] = await renderMath(token);
  }

  return mathHtml;
}
