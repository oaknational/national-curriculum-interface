import { describe, expect, test } from "vitest";

import AlphaCallout from ".";

import { renderWithTheme } from "@/utils/test";

describe("AlphaCallout", () => {
  test("renders correctly", () => {
    const { baseElement, getAllByRole } = renderWithTheme(<AlphaCallout />);
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H2");
    expect(headingEls[0]?.textContent).toEqual("Digital national curriculum");
    expect(baseElement).toMatchSnapshot();
  });

  test("can change heading level", () => {
    const { getAllByRole } = renderWithTheme(<AlphaCallout headingTag="h3" />);
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H3");
  });
});
