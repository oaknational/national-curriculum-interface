import { describe, test, expect } from "vitest";

import { fixtures } from "./SideMenuNav.fixtures";

import { SideMenuNav } from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { renderWithTheme } from "@/utils/test";

describe("SideMenuNav", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <SideMenuNav {...fixtures}>
        <TestPlaceholder />
      </SideMenuNav>,
    );
    expect(baseElement).toMatchSnapshot();
  });
  test("labels the nav with a non-heading title so it stays out of the heading outline", () => {
    const { getByTestId, queryAllByRole, getByRole } = renderWithTheme(
      <SideMenuNav {...fixtures} />,
    );
    expect(queryAllByRole("heading")).toHaveLength(0);
    const nav = getByTestId("side-menu-nav");
    const labelId = nav.getAttribute("aria-labelledby");
    const label = document.getElementById(labelId ?? "");
    expect(label?.tagName).toEqual("SPAN");
    expect(label?.textContent).toEqual(fixtures.title);
    expect(getByRole("navigation", { name: fixtures.title })).toBe(nav);
  });
});
