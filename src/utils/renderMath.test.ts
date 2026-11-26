// @vitest-environment node
// (Under jsdom, the speech engine fetches its rules from a CDN.)
import { describe, expect, test } from "vitest";

import { renderMath } from "./renderMath";

describe("renderMath", () => {
  test("labels the maths with its spoken form", async () => {
    const { label } = await renderMath("$$\\frac{8}{a} = 6$$");
    expect(label).toEqual("8 over a equals 6");
  });

  test("pairs the label with the hidden svg", async () => {
    const { svg } = await renderMath("$$x^2$$");
    expect(svg).toMatch(/^<svg [^>]*aria-hidden="true"/);
  });

  test("labels TeX that fails to parse, which has no speech, with its source", async () => {
    const { label, svg } = await renderMath("$$x^{$$");
    expect(svg).toContain('data-mml-node="merror"');
    expect(label).toEqual("x^{");
  });
});
