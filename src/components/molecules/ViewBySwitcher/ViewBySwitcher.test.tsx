import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { getViewBySwitcherProps } from "./props";

import ViewBySwitcher from ".";

import { Category } from "@/config/constants";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

const keyStageDescriptor = fixtureContentDescriptor(
  { slug: "algorithms", keystage: "ks2" },
  { subStrandSlug: "programming" },
);
const yearGroupDescriptor = fixtureContentDescriptor(
  { slug: "algorithms-year-5", keystage: "ks2", yeargroup: "year5" },
  { subStrandSlug: "programming" },
);

describe("getViewBySwitcherProps", () => {
  test("returns the strand overview configuration for key-stage views", () => {
    expect(
      getViewBySwitcherProps("computing", Category.BY_KEY_STAGE, []),
    ).toEqual({
      icon: "strand",
      href: "/subjects/computing/by-strand/overview",
      linkText: "View by strands",
      description: "Understand how learning progresses over time",
      toViewMode: "by_strand",
    });
  });

  test("returns key-stage-only copy for strand views without year groups", () => {
    expect(
      getViewBySwitcherProps("computing", Category.BY_STRAND, [
        keyStageDescriptor,
      ]),
    ).toEqual({
      icon: "class-grouping",
      href: "/subjects/computing/by-keystage/overview",
      linkText: "View by key stage",
      description: "Find what to teach for a key stage",
      toViewMode: "by_keystage",
    });
  });

  test("returns key-stage-and-year-group copy when the subject has years", () => {
    expect(
      getViewBySwitcherProps("english", Category.BY_STRAND, [
        keyStageDescriptor,
        yearGroupDescriptor,
      ]),
    ).toEqual({
      icon: "class-grouping",
      href: "/subjects/english/by-keystage/overview",
      linkText: "View by key stage & year group",
      description: "Find what to teach for a key stage & year group",
      toViewMode: "by_keystage",
    });
  });

  test("returns phase copy for phase-grouped subjects", () => {
    expect(
      getViewBySwitcherProps(
        "relationships-sex-and-health-education",
        Category.BY_STRAND,
        [yearGroupDescriptor],
      ),
    ).toEqual({
      icon: "class-grouping",
      href: "/subjects/relationships-sex-and-health-education/by-keystage/overview",
      linkText: "View by phase",
      description: "Find what to teach for a phase",
      toViewMode: "by_keystage",
    });
  });
});

describe("ViewBySwitcher", () => {
  beforeEach(() => {
    trackMock.mockClear();
    history.replaceState(null, "", "/subjects/computing/by-keystage/overview");
  });

  test("renders its link, description, and decorative icon", () => {
    const props = getViewBySwitcherProps(
      "computing",
      Category.BY_KEY_STAGE,
      [],
    );
    const { container } = renderWithTheme(<ViewBySwitcher {...props} />);

    expect(
      screen
        .getByRole("link", { name: "View by strands" })
        .getAttribute("href"),
    ).toBe("/subjects/computing/by-strand/overview");
    expect(
      screen.getByText("Understand how learning progresses over time"),
    ).toBeTruthy();
    expect(container.querySelector("img")?.getAttribute("alt")).toBe("");
  });

  test("top-aligns the icon box and applies the navy icon filter", () => {
    const props = getViewBySwitcherProps("english", Category.BY_STRAND, [
      yearGroupDescriptor,
    ]);
    const { container } = renderWithTheme(<ViewBySwitcher {...props} />);

    expect(
      getComputedStyle(screen.getByTestId("view-by-switcher")).alignItems,
    ).toBe("flex-start");
    expect(getComputedStyle(container.querySelector("img")!).filter).toContain(
      "invert(21%)",
    );
  });

  test("tracks the destination view mode when switched", () => {
    const props = getViewBySwitcherProps(
      "computing",
      Category.BY_KEY_STAGE,
      [],
    );
    renderWithTheme(<ViewBySwitcher {...props} />);

    screen.getByRole("link", { name: "View by strands" }).click();

    expect(trackMock).toHaveBeenCalledOnce();
    expect(trackMock).toHaveBeenCalledWith("view_mode_selected", {
      to_view_mode: "by_strand",
      link_text: "View by strands",
    });
  });
});
