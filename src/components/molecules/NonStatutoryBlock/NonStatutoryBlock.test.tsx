import { describe, expect, test } from "vitest";

import NonStatutoryBlock from ".";

import { renderWithTheme } from "@/utils/test";

describe("NonStatutoryBlock", () => {
  test("renders correctly", () => {
    const { baseElement, getAllByRole } = renderWithTheme(
      <NonStatutoryBlock
        title="Non-statutory guidance"
        value="Students should be able to identify algorithms."
      />,
    );
    const headings = getAllByRole("heading");
    expect(headings).toHaveLength(1);
    expect(headings[0]?.textContent).toEqual("Non-statutory guidance");
    expect(baseElement.textContent).toContain(
      "Students should be able to identify algorithms.",
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("takes its heading from the title given", () => {
    const { getAllByRole } = renderWithTheme(
      <NonStatutoryBlock
        title="Non-statutory examples"
        value="Sorting a hand of cards."
      />,
    );
    expect(getAllByRole("heading")[0]?.textContent).toEqual(
      "Non-statutory examples",
    );
  });

  test("renders nothing when there is no text", () => {
    const { baseElement } = renderWithTheme(
      <NonStatutoryBlock title="Non-statutory examples" value={[]} />,
    );
    expect(baseElement.querySelector("h6")).toBeNull();
  });
});
