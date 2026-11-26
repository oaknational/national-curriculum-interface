import { describe, expect, test } from "vitest";

import { descriptorSections } from "./sections";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import type { ContentDescriptor } from "@/schemas";
import type { DescriptorNode } from "@/utils/data";

function node(
  slug: string,
  type: ContentDescriptor["type"] = "content-descriptor",
): DescriptorNode {
  return {
    contentDescriptor: fixtureContentDescriptor(
      { slug, type },
      { subStrandSlug: "test" },
    ),
    subContentDescriptors: [],
  };
}

function summarise(nodes: DescriptorNode[]) {
  return descriptorSections(nodes).map((section) =>
    section.kind === "choice-set"
      ? `choice-set:${section.node.contentDescriptor.slug}`
      : `list:${section.nodes.map((n) => n.contentDescriptor.slug).join(",")}`,
  );
}

describe("descriptorSections", () => {
  test("keeps standard descriptors together in one list", () => {
    expect(summarise([node("a"), node("b")])).toEqual(["list:a,b"]);
  });

  test("gives each choice set its own section, even when they are adjacent", () => {
    expect(
      summarise([node("a", "choice-set"), node("b", "history-choice-set")]),
    ).toEqual(["choice-set:a", "choice-set:b"]);
  });

  test("splits the standard list around a choice set, keeping order", () => {
    expect(
      summarise([node("a"), node("b", "choice-set"), node("c"), node("d")]),
    ).toEqual(["list:a", "choice-set:b", "list:c,d"]);
  });

  test("returns nothing for an empty sub-strand", () => {
    expect(descriptorSections([])).toEqual([]);
  });
});
