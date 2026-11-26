// @vitest-environment node
// (Under jsdom, the speech engine fetches its rules from a CDN.)
import { describe, expect, test } from "vitest";

import { collectMathHtml } from "./portableText.server";
import { stemToPortableText } from "./portableText";

describe("collectMathHtml", () => {
  test("renders every math token found, keyed by the raw token", async () => {
    const mathHtml = await collectMathHtml([
      "Solve $$2^2$$ and $$3^2$$",
      "Repeated $$2^2$$ is only rendered once",
    ]);

    expect(Object.keys(mathHtml).sort()).toEqual(["$$2^2$$", "$$3^2$$"]);
    expect(mathHtml["$$2^2$$"]?.svg).toContain("<svg");
  });

  test("pairs a hidden svg with its spoken label", async () => {
    const mathHtml = await collectMathHtml(["Area is $$x^2$$"]);

    expect(mathHtml["$$x^2$$"]?.label).toEqual("x squared");
    expect(mathHtml["$$x^2$$"]?.svg).toMatch(/^<svg [^>]*aria-hidden="true"/);
  });

  test("returns an empty map for text with no maths", async () => {
    expect(await collectMathHtml(["Pupils should be taught to read"])).toEqual(
      {},
    );
  });

  test("its output is what stemToPortableText looks up on the client", async () => {
    const text = "Standard form $$A \\times 10^n$$";
    const blocks = stemToPortableText(text, await collectMathHtml([text]));

    expect(blocks[0]?.children[1]).toEqual(
      expect.objectContaining({
        _type: "math",
        text: "$$A \\times 10^n$$",
        label: "A times 10 to the n-th power",
      }),
    );
  });
});
