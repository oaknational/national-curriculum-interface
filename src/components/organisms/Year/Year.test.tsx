import { describe, test, expect } from "vitest";

import { basic } from "./Year.fixtures";

import Year from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";

describe("Year", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(<Year {...basic} />);
    expect(baseElement).toMatchSnapshot();
  });

  test("only shows substrands belonging to each strand", () => {
    const strandA = fixtureStrand(
      { slug: "number" },
      { subSubjectSlug: "maths" },
    );
    const strandB = fixtureStrand(
      { slug: "geometry" },
      { subSubjectSlug: "maths" },
    );
    const subStrandA = fixtureSubStrand(
      { slug: "counting", statement: "Pupils should be taught how to..." },
      { strandSlug: "number" },
    );
    const subStrandB = fixtureSubStrand(
      { slug: "shapes", statement: "Pupils should be taught about..." },
      { strandSlug: "geometry" },
    );
    const cdA = fixtureContentDescriptor(
      { slug: "cd-a", connector: "how to" },
      { subStrandSlug: "counting" },
    );
    const cdB = fixtureContentDescriptor(
      { slug: "cd-b", connector: "about" },
      { subStrandSlug: "shapes" },
    );

    const { getAllByRole } = renderWithTheme(
      <Year
        baseUrl="#test"
        subjectSlug="computing"
        strands={[strandA, strandB]}
        subStrands={[subStrandA, subStrandB]}
        contentDescriptors={[cdA, cdB]}
        subContentDescriptors={[]}
      />,
    );

    const headings = getAllByRole("heading");
    const strandAHeadingIndex = headings.findIndex(
      (h) => h.textContent === "Number",
    );
    const strandBHeadingIndex = headings.findIndex(
      (h) => h.textContent === "Geometry",
    );
    const countingIndex = headings.findIndex(
      (h) => h.textContent === "Counting",
    );
    const shapesIndex = headings.findIndex((h) => h.textContent === "Shapes");

    expect(countingIndex).toBeGreaterThan(strandAHeadingIndex);
    expect(countingIndex).toBeLessThan(strandBHeadingIndex);
    expect(shapesIndex).toBeGreaterThan(strandBHeadingIndex);
  });
});
