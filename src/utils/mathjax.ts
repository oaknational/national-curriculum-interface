import "server-only";
import { mathjax } from "mathjax-full/js/mathjax";
import { TeX } from "mathjax-full/js/input/tex";
import { SVG } from "mathjax-full/js/output/svg";
import { AllPackages } from "mathjax-full/js/input/tex/AllPackages";
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html";
import { SerializedMmlVisitor } from "mathjax-full/js/core/MmlTree/SerializedMmlVisitor";
import { STATE } from "mathjax-full/js/core/MathItem";
import type { LiteElement } from "mathjax-full/js/adaptors/lite/Element";
import type { OptionList } from "mathjax-full/js/util/Options";

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

const mathjaxDocument = mathjax.document("", {
  InputJax: new TeX({ packages: AllPackages }),
  OutputJax: new SVG({ fontCache: "none" }),
});

const visitor = new SerializedMmlVisitor();

export function stripDisplayDelimiters(math: string) {
  return math.replaceAll(/(^\$\$)|(\$\$$)/g, "");
}

function typeset(math: string, options: OptionList = {}) {
  return mathjaxDocument.convert(stripDisplayDelimiters(math), {
    em: 8,
    ex: 16,
    display: true,
    ...options,
  });
}

export function convertToMathML(math: string) {
  // Stop after parsing: MathML doesn't need the svg.
  return visitor.visitTree(typeset(math, { end: STATE.CONVERT }));
}

/** The typeset svg, hidden from screen readers. */
export function convertToSvg(math: string) {
  const svg = adaptor.firstChild(typeset(math)) as LiteElement;
  adaptor.setAttribute(svg, "aria-hidden", "true");
  return adaptor.outerHTML(svg);
}
