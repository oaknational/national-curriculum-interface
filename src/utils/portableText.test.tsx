import { describe, test, expect, vi } from "vitest";

import { createGlossaryIndex } from "./glossary";
import { pickMathHtml, stemToLabel, stemToPortableText } from "./portableText";

import { fixtureMathHtml } from "@/fixtures/builders/mathHtml";

describe("stemToPortableText", () => {
  test("math & text", () => {
    const text =
      "Which multiplier would match coefficients for either $$x$$ or $$y$$ for equations 1) $$5x + 4y = -13$$ and 2) $$10x + 2y = -44$$:";
    const output = stemToPortableText(text, fixtureMathHtml([text]));
    expect(output.length).toEqual(1);
    expect(output[0]).toEqual({
      _type: "block",
      style: "normal",
      children: [
        {
          _type: "span",
          text: "Which multiplier would match coefficients for either ",
        },
        expect.objectContaining({ _type: "math", text: "$$x$$" }),
        { _type: "span", text: " or " },
        expect.objectContaining({ _type: "math", text: "$$y$$" }),
        { _type: "span", text: " for equations 1) " },
        expect.objectContaining({ _type: "math", text: "$$5x + 4y = -13$$" }),
        { _type: "span", text: " and 2) " },
        expect.objectContaining({ _type: "math", text: "$$10x + 2y = -44$$" }),
        { _type: "span", text: ":" },
      ],
    });
  });

  test("text only", () => {
    const output = stemToPortableText("Give me $5 please");
    expect(output.length).toEqual(1);
    expect(output[0]).toEqual({
      _type: "block",
      style: "normal",
      children: [{ _type: "span", text: "Give me $5 please" }],
    });
  });

  test("math containing an escaped dollar is parsed as math", () => {
    const text = String.raw`The price is $$\$5$$`;
    const output = stemToPortableText(text, fixtureMathHtml([text]));

    expect(output[0]).toEqual(
      expect.objectContaining({
        _type: "block",
        children: [
          { _type: "span", text: "The price is " },
          expect.objectContaining({ _type: "math", text: String.raw`$$\$5$$` }),
        ],
      }),
    );
  });

  test("multiline produces separate blocks", () => {
    const output = stemToPortableText("line one\nline two");
    expect(output).toEqual([
      {
        _type: "block",
        style: "normal",
        children: [{ _type: "span", text: "line one" }],
      },
      {
        _type: "block",
        style: "normal",
        children: [{ _type: "span", text: "line two" }],
      },
    ]);
  });

  test("dash prefix is kept as literal text", () => {
    const output = stemToPortableText("- sub item");
    expect(output).toEqual([
      {
        _type: "block",
        style: "normal",
        children: [{ _type: "span", text: "- sub item" }],
      },
    ]);
  });

  test("text with link", () => {
    const output = stemToPortableText('click <a href="example.com">here</a>');
    expect(output.length).toBe(1);
    expect(output[0]).toEqual({
      _type: "block",
      style: "normal",
      children: [
        { _type: "span", text: "click " },
        { _type: "span", text: "here", marks: ["link-0"] },
      ],
      markDefs: [{ _key: "link-0", _type: "link", href: "example.com" }],
    });
  });

  test("falls back to the source TeX when the server rendered no maths", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const output = stemToPortableText("Area is $$x^2$$");

    expect(output[0]?.children).toEqual([
      { _type: "span", text: "Area is " },
      { _type: "span", text: "$$x^2$$" },
    ]);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  describe("with a glossary", () => {
    const index = createGlossaryIndex([
      { name: "Verb", description: "", examples: [], subjectId: "1" },
    ])!;

    test("marks glossary terms alongside links", () => {
      const output = stemToPortableText(
        'a verb and <a href="example.com">here</a>',
        {},
        "normal",
        { index },
      );
      expect(output[0]).toEqual({
        _type: "block",
        style: "normal",
        children: [
          { _type: "span", text: "a " },
          { _type: "span", text: "verb", marks: ["glossary-0"] },
          { _type: "span", text: " and " },
          { _type: "span", text: "here", marks: ["link-1"] },
        ],
        markDefs: [
          { _key: "glossary-0", _type: "glossary", term: "Verb" },
          { _key: "link-1", _type: "link", href: "example.com" },
        ],
      });
    });

    test("leaves the excluded term as text", () => {
      expect(
        stemToPortableText("a verb", {}, "normal", {
          index,
          excludeTerm: "verb",
        }),
      ).toEqual(stemToPortableText("a verb"));
    });
  });
});

describe("stemToLabel", () => {
  test("reads each expression by its spoken label", () => {
    const text = 'Find $$x^2$$ of <a href="example.com">this</a>';
    expect(
      stemToLabel(text, { "$$x^2$$": { label: "x squared", svg: "" } }),
    ).toEqual("Find x squared of this");
  });

  test("joins lines with a space", () => {
    expect(stemToLabel("first\nsecond")).toEqual("first second");
  });

  test("falls back to the source TeX when the server rendered no maths", () => {
    expect(stemToLabel("Area is $$x^2$$")).toEqual("Area is $$x^2$$");
  });
});

describe("pickMathHtml", () => {
  const rendered = fixtureMathHtml(["$$x^2$$ $$y^2$$ $$z^2$$"]);

  test("keeps only the maths the texts use", () => {
    const picked = pickMathHtml(
      ["Area is $$x^2$$", "", "Volume is $$z^2$$"],
      rendered,
    );

    expect(picked).toEqual({
      "$$x^2$$": rendered["$$x^2$$"],
      "$$z^2$$": rendered["$$z^2$$"],
    });
  });

  test("leaves out maths that was never rendered, so it shows as source TeX", () => {
    expect(pickMathHtml(["Mass is $$m^3$$"], rendered)).toEqual({});
  });
});
