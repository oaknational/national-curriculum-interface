import { describe, expect, it } from "vitest";

import {
  composeStatement,
  DEFAULT_STEM,
  subStrandWithComposedStatement,
  withEllipsis,
} from "./statement";

function connectors(...values: (string | null)[]) {
  return values.map((connector) => ({ connector }));
}

describe("composeStatement", () => {
  // "Appreciation and analysis" shape (59 sub-strands)
  it("joins the default stem to a single 'to' connector", () => {
    expect(composeStatement(null, connectors("to"))).toBe(
      "Pupils should be taught to",
    );
  });

  // "Finance, work and the economy" shape (28 sub-strands)
  it("joins the default stem to a single 'about' connector", () => {
    expect(composeStatement(null, connectors("about"))).toBe(
      "Pupils should be taught about",
    );
  });

  // "Nouns, articles and determiners" shape (13 sub-strands)
  it("joins the default stem to a single 'how to' connector", () => {
    expect(composeStatement(null, connectors("how to"))).toBe(
      "Pupils should be taught how to",
    );
  });

  // "Digital literacy" shape (29 sub-strands)
  it("joins 'to' and 'about' with a slash", () => {
    expect(composeStatement(null, connectors("to", "about"))).toBe(
      "Pupils should be taught to/about",
    );
  });

  // "Vowels", "Consonants", "Semi-vowels" shape (20 sub-strands)
  it("returns null for the default stem with no connectors", () => {
    expect(composeStatement(null, [])).toBeNull();
    expect(composeStatement(DEFAULT_STEM, connectors(null, null))).toBeNull();
  });

  // "General and mental wellbeing", "Wellbeing online" shape
  it("returns a custom stem override verbatim when there are no connectors", () => {
    expect(composeStatement("Curriculum content:", [])).toBe(
      "Curriculum content:",
    );
  });

  // Cover combined connectors even when authoring rules restrict this combination.
  it("joins 'how to' and 'about' with a slash", () => {
    expect(composeStatement(null, connectors("how to", "about"))).toBe(
      "Pupils should be taught how to/about",
    );
  });

  it("trims a custom stem and falls back to the default when blank", () => {
    expect(composeStatement("  Curriculum content:  ", [])).toBe(
      "Curriculum content:",
    );
    expect(composeStatement("   ", connectors("to"))).toBe(
      "Pupils should be taught to",
    );
  });

  // A custom stem concatenates with its connectors
  // rather than standing alone, since it only stands alone when there are none.
  it("concatenates a custom stem override with its connectors when it has any", () => {
    expect(composeStatement("Curriculum content:", connectors("to"))).toBe(
      "Curriculum content: to",
    );
    expect(
      composeStatement("Curriculum content:", connectors("to", "about")),
    ).toBe("Curriculum content: to/about");
  });

  // A sibling descriptor missing its connector is excluded, not treated as
  // a blocking gap, so it doesn't stop the rest of the sub-strand's connectors composing.
  it("ignores a descriptor with no connector alongside one that has it", () => {
    expect(composeStatement(null, connectors("to", null))).toBe(
      "Pupils should be taught to",
    );
  });
});

describe("subStrandWithComposedStatement", () => {
  it("recomposes the statement from only the given view's own descriptors", () => {
    const subStrand = { _id: "ss-1", stem: null, statement: "stale" };
    const result = subStrandWithComposedStatement(subStrand, [
      { _subStrandId: "ss-1", connector: "about" },
      { _subStrandId: "other", connector: "to" },
    ]);

    expect(result.statement).toBe("Pupils should be taught about");
  });

  it("ignores descriptors belonging to other sub-strands", () => {
    const subStrand = { _id: "ss-1", stem: null };
    const result = subStrandWithComposedStatement(subStrand, [
      { _subStrandId: "other", connector: "to" },
    ]);

    expect(result.statement).toBeNull();
  });

  it("keeps the rest of the sub-strand unchanged", () => {
    const subStrand = { _id: "ss-1", stem: null, name: "Test" };
    const result = subStrandWithComposedStatement(subStrand, []);

    expect(result.name).toBe("Test");
  });
});

describe("withEllipsis", () => {
  it("ends the statement in an ellipsis when its descriptors have connectors", () => {
    expect(
      withEllipsis("Pupils should be taught to", [
        { connector: "to" },
        { connector: null },
      ]),
    ).toBe("Pupils should be taught to...");
  });

  it("leaves the statement as authored when no descriptor has a connector", () => {
    expect(withEllipsis("Curriculum content:", [{ connector: null }, {}])).toBe(
      "Curriculum content:",
    );
    expect(withEllipsis("Curriculum content:", [])).toBe("Curriculum content:");
  });

  it("does not double an ellipsis that is already there", () => {
    expect(
      withEllipsis("Pupils should be taught about...", [
        { connector: "about" },
      ]),
    ).toBe("Pupils should be taught about...");
  });
});
