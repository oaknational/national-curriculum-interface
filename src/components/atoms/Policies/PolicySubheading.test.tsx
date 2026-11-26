import { describe, expect, test } from "vitest";

import { PolicySubheading } from "./PolicySubheading";

import { renderWithTheme } from "@/utils/test";

describe("PolicySubheading", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <PolicySubheading id="what-cookies-we-use-heading">
        What cookies we use
      </PolicySubheading>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("renders an h2 by default with the given id and text", () => {
    const { getByRole } = renderWithTheme(
      <PolicySubheading id="what-cookies-we-use-heading">
        What cookies we use
      </PolicySubheading>,
    );

    const heading = getByRole("heading", { level: 2 });
    expect(heading.textContent).toBe("What cookies we use");
    expect(heading.id).toBe("what-cookies-we-use-heading");
  });

  test.each([
    ["h3", 3],
    ["h4", 4],
  ] as const)("renders an %s when given that tag", (tag, level) => {
    const { getByRole } = renderWithTheme(
      <PolicySubheading tag={tag} id="nested-heading">
        Nested heading
      </PolicySubheading>,
    );

    expect(getByRole("heading", { level }).id).toBe("nested-heading");
  });
});
