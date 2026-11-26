import { describe, expect, test, vi } from "vitest";

import { convertToMathML, convertToSvg } from "./mathjax";

// This module must stay free of the speech engine; renderMath loads it separately.
vi.mock("mathjax-full/js/a11y/sre", () => {
  throw new Error("@/utils/mathjax must not import the speech engine");
});

describe("convertToMathML", () => {
  test("strips display delimiters and returns MathML", () => {
    const output = convertToMathML("$$2^2$$");

    expect(output).toContain("<msup>");
    expect(output).not.toContain("$$");
  });
});

describe("convertToSvg", () => {
  test("returns an svg hidden from assistive technology", () => {
    const svg = convertToSvg("$$\\frac{5}{6}$$");

    const openingTag = /^<svg [^>]*>/.exec(svg)?.[0];
    expect(openingTag).toContain('aria-hidden="true"');
    expect(openingTag).toContain('focusable="false"');
    expect(svg).toMatch(/<\/svg>$/);
  });

  test("leaves out the hidden MathML twin", () => {
    const svg = convertToSvg("$$x^2$$");
    expect(svg).not.toContain("<mjx-assistive-mml");
    expect(svg).not.toContain("<math");
  });

  test("typesets the author's TeX as-is in display mode", () => {
    const svg = convertToSvg("$$\\tag{1} x$$");
    expect(svg).toContain('data-mml-node="mlabeledtr"');
  });
});
