import { describe, expect, it } from "vitest";

import {
  isChoiceSetDescriptor,
  nonStatutoryText,
  statementLabel,
  statementOf,
} from "./descriptor";

describe("isChoiceSetDescriptor", () => {
  it.each(["choice-set", "history-choice-set"])("is true for %s", (type) => {
    expect(isChoiceSetDescriptor({ type })).toBe(true);
  });

  it.each(["content-descriptor", "higher", "word-list"])(
    "is false for %s",
    (type) => {
      expect(isChoiceSetDescriptor({ type })).toBe(false);
    },
  );
});

describe("statementOf", () => {
  it("puts the connector back in front of the name", () => {
    expect(statementOf({ connector: "to", name: "use digital devices" })).toBe(
      "to use digital devices",
    );
    expect(
      statementOf({ connector: "how to", name: "recognise a pattern" }),
    ).toBe("how to recognise a pattern");
  });

  it("returns the name alone when there is no connector", () => {
    expect(statementOf({ name: "identify seasonal changes" })).toBe(
      "identify seasonal changes",
    );
    expect(statementOf({ connector: null, name: "identify changes" })).toBe(
      "identify changes",
    );
  });
});

describe("statementLabel", () => {
  it("reads as plain text, with the connector and spoken maths", () => {
    expect(
      statementLabel(
        { connector: "to", name: 'find $$x^2$$ in <a href="/g">area</a>' },
        { "$$x^2$$": { label: "x squared", svg: "" } },
      ),
    ).toBe("to find x squared in area");
  });
});

describe("nonStatutoryText", () => {
  it("joins the repeatable entries", () => {
    expect(nonStatutoryText(["one point", "another point"])).toBe(
      "one point\nanother point",
    );
  });

  it("accepts the legacy single string", () => {
    expect(nonStatutoryText("some guidance")).toBe("some guidance");
  });

  it("returns null when there is nothing to show", () => {
    // an empty array is truthy, so callers cannot test the raw value
    expect(nonStatutoryText([])).toBeNull();
    expect(nonStatutoryText("")).toBeNull();
    expect(nonStatutoryText("   ")).toBeNull();
    expect(nonStatutoryText(null)).toBeNull();
    expect(nonStatutoryText(undefined)).toBeNull();
  });
});
