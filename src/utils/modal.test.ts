import { describe, expect, test } from "vitest";

import {
  resolveDescriptorModalData,
  type DescriptorModalSource,
} from "./modal";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

function buildSource(): DescriptorModalSource {
  const subSubject = fixtureSubSubject(
    { slug: "computing", name: "Computing" },
    { subjectSlug: "computing" },
  );
  const strand = fixtureStrand(
    { slug: "programming", name: "Programming" },
    { subSubjectSlug: "computing" },
  );
  const subStrand = fixtureSubStrand(
    { slug: "algorithms", name: "Algorithms" },
    { strandSlug: "programming" },
  );
  const contentDescriptor = fixtureContentDescriptor(
    { slug: "sequencing", name: "Use sequence in programs" },
    { subStrandSlug: "algorithms" },
  );
  const subContentDescriptor = fixtureSubContentDescriptor(
    { slug: "ordering", name: "Order instructions precisely" },
    { contentDescriptorSlug: "sequencing" },
  );

  return {
    subSubject,
    strands: [strand],
    subStrands: [subStrand],
    contentDescriptors: [contentDescriptor],
    subContentDescriptors: [subContentDescriptor],
  };
}

describe("resolveDescriptorModalData", () => {
  test("resolves a content descriptor with its strand context", () => {
    const source = buildSource();

    expect(
      resolveDescriptorModalData(
        { cdType: "content-descriptor", slug: "sequencing" },
        source,
      ),
    ).toEqual({
      cdType: "content-descriptor",
      contentDescriptor: source.contentDescriptors[0],
      subSubject: source.subSubject,
      strand: source.strands[0],
      subStrand: source.subStrands[0],
    });
  });

  test("resolves a sub-content descriptor via its parent", () => {
    const source = buildSource();

    expect(
      resolveDescriptorModalData(
        { cdType: "sub-content-descriptor", slug: "ordering" },
        source,
      ),
    ).toEqual({
      cdType: "sub-content-descriptor",
      subContentDescriptor: source.subContentDescriptors[0],
      contentDescriptor: source.contentDescriptors[0],
      subSubject: source.subSubject,
      strand: source.strands[0],
      subStrand: source.subStrands[0],
    });
  });

  test("returns null for a slug the page did not load", () => {
    expect(
      resolveDescriptorModalData(
        { cdType: "content-descriptor", slug: "not-on-this-page" },
        buildSource(),
      ),
    ).toBeNull();
  });

  test("returns null when the descriptor's sub-strand is missing", () => {
    const source = buildSource();

    expect(
      resolveDescriptorModalData(
        { cdType: "content-descriptor", slug: "sequencing" },
        { ...source, subStrands: [] },
      ),
    ).toBeNull();
  });

  test("returns null when a sub-content descriptor's parent is missing", () => {
    const source = buildSource();

    expect(
      resolveDescriptorModalData(
        { cdType: "sub-content-descriptor", slug: "ordering" },
        { ...source, contentDescriptors: [] },
      ),
    ).toBeNull();
  });
});
