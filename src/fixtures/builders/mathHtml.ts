import type { MathHtmlMap } from "@/utils/portableText";
import { parseStem } from "@/utils/stem";

/** A stand-in for `collectMathHtml` in jsdom tests. Labels are the TeX without its `$$`s. */
export function fixtureMathHtml(texts: string[]): MathHtmlMap {
  const mathHtml: MathHtmlMap = {};
  for (const text of texts) {
    for (const segment of parseStem(text).flat()) {
      if (segment.type !== "math") continue;
      mathHtml[segment.value] = {
        label: segment.value.slice(2, -2),
        svg: '<svg aria-hidden="true" focusable="false"></svg>',
      };
    }
  }
  return mathHtml;
}
