import { describe, expect, it } from "vitest";

import { markdownLink, markdownText } from "./text";

describe("Markdown source fidelity", () => {
  it("leaves ordinary full stops, ellipses and decimal points readable", () => {
    const prose =
      "Sculpture description.\nPupils should be taught how to...\nA measurement of 1.5 cm.";
    expect(markdownText(prose)).toBe(
      "Sculpture description.  \nPupils should be taught how to...  \nA measurement of 1.5 cm.",
    );
  });

  it("still escapes full stops that would turn source text into an ordered list", () => {
    expect(markdownText("1. First point\n  2. Second point\n3.")).toBe(
      "1\\. First point  \n  2\\. Second point  \n3\\.",
    );
  });

  it.each([
    "$$\\frac{1}{2}$$",
    "$$x^2 + y_1$$",
    "$$\\sqrt{a^2+b^2}$$",
    "$$\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
    "$$P(A \\mid B)$$",
    "$$\\{x \\in \\mathbb{R}: x \\geq 0\\}$$",
    "$$\\text{cost} = \\pounds 2.50$$",
  ])("preserves the LaTeX with inline delimiters amid prose: %s", (tex) => {
    expect(markdownText(`Compare [a] *b* ${tex} # next`)).toBe(
      `Compare \\[a\\] \\*b\\* ${tex.slice(1, -1)} \\# next`,
    );
  });

  it("escapes authored Markdown and HTML while retaining lines and Unicode", () => {
    expect(markdownText("# noun\n[a|b] <script>x</script> & garçon")).toBe(
      "\\# noun  \n\\[a\\|b\\] &lt;script&gt;x&lt;/script&gt; &amp; garçon",
    );
  });

  it("keeps multiple maths and authored links in order", () => {
    expect(
      markdownText(
        'Use $$x_1$$ then <a href="/accessibility">Accessibility [guide]</a> and $$x^2$$',
      ),
    ).toBe(
      "Use $x_1$ then [Accessibility \\[guide\\]](</accessibility>) and $x^2$",
    );
  });

  it("resolves relative links against the website, and declines executable links", () => {
    expect(markdownLink("Subject", "subjects/english")).toBe(
      "[Subject](</subjects/english>)",
    );
    expect(markdownLink("Unsafe", "javascript:alert(1)")).toBe("Unsafe");
    expect(
      markdownLink("External", "https://example.org/a(b)?q=hello world"),
    ).toBe("[External](<https://example.org/a(b)?q=hello%20world>)");
  });
});
