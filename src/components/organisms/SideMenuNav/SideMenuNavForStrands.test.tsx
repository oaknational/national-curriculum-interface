import { describe, test, expect } from "vitest";

import { fixtures } from "./SideMenuNavForStrands.fixtures";
import { SideMenuNavForStrands } from "./SideMenuNavForStrands";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { renderWithTheme } from "@/utils/test";

describe("SideMenuNavForStrands", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <SideMenuNavForStrands {...fixtures}>
        <TestPlaceholder />
      </SideMenuNavForStrands>,
    );
    expect(baseElement).toMatchSnapshot();
  });
  test("labels the nav with a non-heading title so it stays out of the heading outline", () => {
    const { getByTestId, queryAllByRole, getByRole } = renderWithTheme(
      <SideMenuNavForStrands {...fixtures} />,
    );
    expect(queryAllByRole("heading")).toHaveLength(0);
    const nav = getByTestId("side-menu-nav-for-strands");
    const labelId = nav.getAttribute("aria-labelledby");
    const label = document.getElementById(labelId ?? "");
    expect(label?.tagName).toEqual("SPAN");
    expect(label?.textContent).toEqual("Strands");
    expect(getByRole("navigation", { name: "Strands" })).toBe(nav);
  });
});
