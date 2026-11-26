import { describe, expect, test } from "vitest";

import { PolicyList } from "./PolicyList";

import { renderWithTheme } from "@/utils/test";

const items = ["Strictly necessary", "Statistics", "Marketing"];

describe("PolicyList", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <PolicyList items={items} aria-labelledby="cookies-heading" />,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("renders each item as a list item in a labelled list", () => {
    const { getByRole, getAllByRole } = renderWithTheme(
      <PolicyList items={items} aria-labelledby="cookies-heading" />,
    );

    expect(getByRole("list").getAttribute("aria-labelledby")).toBe(
      "cookies-heading",
    );
    expect(getAllByRole("listitem").map((li) => li.textContent)).toEqual(items);
  });

  test("spaces a nested list 12px below its lead-in", () => {
    const { getAllByRole } = renderWithTheme(
      <PolicyList
        items={[
          <>
            You agree:
            <PolicyList nested items={["to use the website lawfully"]} />
          </>,
        ]}
      />,
    );

    const [outer, nested] = getAllByRole("list");
    expect(getComputedStyle(outer!).marginTop).toBe("0rem");
    expect(getComputedStyle(nested!).marginTop).toBe("0.75rem");
  });
});
