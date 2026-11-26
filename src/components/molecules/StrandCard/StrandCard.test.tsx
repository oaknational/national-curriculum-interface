import { describe, expect, test } from "vitest";

import StrandCard from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureStrand } from "@/fixtures/builders/strand";

describe("StrandCard", () => {
  test("renders correctly", () => {
    const { baseElement, getAllByRole } = renderWithTheme(
      <StrandCard
        strand={fixtureStrand(
          {
            slug: "test",
            name: "Test strand name",
            description: "Test strand description",
          },
          {
            subSubjectSlug: "test",
          },
        )}
      >
        content
      </StrandCard>,
    );
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H3");
    expect(headingEls[0]?.textContent).toEqual("Test strand name");

    const paraEls = getAllByRole("paragraph");
    expect(paraEls).toHaveLength(1);
    expect(paraEls[0]?.textContent).toEqual("Test strand description");
    expect(baseElement).toMatchSnapshot();
  });

  test("renders each line of a multi-line description as its own paragraph", () => {
    const { baseElement } = renderWithTheme(
      <StrandCard
        strand={fixtureStrand(
          {
            slug: "test",
            name: "Test strand name",
            description: "First line\nSecond line",
          },
          {
            subSubjectSlug: "test",
          },
        )}
      >
        content
      </StrandCard>,
    );

    const paragraphs = Array.from(baseElement.querySelectorAll("p")).map(
      (p) => p.textContent,
    );
    expect(paragraphs).toContain("First line");
    expect(paragraphs).toContain("Second line");
  });
});
