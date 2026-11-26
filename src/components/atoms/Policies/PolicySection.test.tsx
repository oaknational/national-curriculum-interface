import { describe, expect, test } from "vitest";

import { PolicySection } from "./PolicySection";
import { PolicySubheading } from "./PolicySubheading";

import { renderWithTheme } from "@/utils/test";

const section = (
  <PolicySection id="managing-cookies">
    <PolicySubheading id="managing-cookies-heading">
      Managing cookies
    </PolicySubheading>
    <p>Section body</p>
  </PolicySection>
);

describe("PolicySection", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(section);

    expect(baseElement).toMatchSnapshot();
  });

  test("renders a region labelled by its heading, containing its children", () => {
    const { getByRole, getByText } = renderWithTheme(section);

    const region = getByRole("region", { name: "Managing cookies" });
    expect(region.id).toBe("managing-cookies");
    expect(region.getAttribute("aria-labelledby")).toBe(
      "managing-cookies-heading",
    );
    expect(getByText("Section body")).toBeTruthy();
  });
});
