import { describe, expect, test } from "vitest";

import { parseStem } from "./stem";

describe("parseStem", () => {
  test("returns plain text as a text segment", () => {
    expect(parseStem("Add two numbers")).toEqual([
      [{ type: "text", value: "Add two numbers" }],
    ]);
  });

  test("parses mixed text, maths and links in order", () => {
    expect(
      parseStem('Solve $$x^2$$ using <a href="example.com">this method</a>.'),
    ).toEqual([
      [
        { type: "text", value: "Solve " },
        { type: "math", value: "$$x^2$$" },
        { type: "text", value: " using " },
        { type: "link", text: "this method", href: "example.com" },
        { type: "text", value: "." },
      ],
    ]);
  });

  test("preserves escaped dollars inside maths", () => {
    expect(parseStem(String.raw`The price is $$\$5$$`)).toEqual([
      [
        { type: "text", value: "The price is " },
        { type: "math", value: String.raw`$$\$5$$` },
      ],
    ]);
  });

  test("returns separate trimmed lines and omits blank lines", () => {
    expect(parseStem(" line one \n\n line $$x$$ ")).toEqual([
      [{ type: "text", value: "line one" }],
      [
        { type: "text", value: "line " },
        { type: "math", value: "$$x$$" },
      ],
    ]);
  });

  test("keeps unmatched delimiters as text", () => {
    expect(parseStem("Use $$x + 1")).toEqual([
      [{ type: "text", value: "Use $$x + 1" }],
    ]);
  });
});
