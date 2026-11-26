import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { SideMenuNavLink } from "./SideMenuNavLink";

import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("SideMenuNavLink", () => {
  beforeEach(() => {
    trackMock.mockClear();
  });

  const mobileLink = (container: HTMLElement, href: string) =>
    container.querySelectorAll<HTMLAnchorElement>(`a[href="${href}"]`)[1]!;

  test("tracks desktop side navigation", () => {
    renderWithTheme(
      <SideMenuNavLink
        id="programming"
        text="Programming"
        href="#programming"
      />,
    );

    fireEvent.click(screen.getAllByRole("link", { name: "Programming" })[0]!);

    expect(trackMock).toHaveBeenCalledOnce();
    expect(trackMock).toHaveBeenCalledWith("navigation_selected", {
      link_text: "Programming",
      link_url: "#programming",
      navigation_area: "side_nav",
    });
  });

  test("tracks mobile side navigation", () => {
    const { container } = renderWithTheme(
      <SideMenuNavLink
        id="programming"
        text="Programming"
        href="#programming"
      />,
    );

    fireEvent.click(
      container.querySelectorAll<HTMLAnchorElement>(
        'a[href="#programming"]',
      )[1]!,
    );

    expect(trackMock).toHaveBeenCalledOnce();
    expect(trackMock).toHaveBeenCalledWith("navigation_selected", {
      link_text: "Programming",
      link_url: "#programming",
      navigation_area: "side_nav",
    });
  });

  test("marks only the mobile link that was clicked as visited", () => {
    const { container } = renderWithTheme(
      <>
        <SideMenuNavLink
          id="programming"
          text="Programming"
          href="#programming"
        />
        <SideMenuNavLink id="networks" text="Networks" href="#networks" />
      </>,
    );
    const clicked = mobileLink(container, "#programming");
    const untouched = mobileLink(container, "#networks");
    const unvisitedColor = getComputedStyle(untouched).color;

    expect(getComputedStyle(clicked).color).toEqual(unvisitedColor);

    fireEvent.click(clicked);

    expect(getComputedStyle(clicked).color).not.toEqual(unvisitedColor);
    expect(getComputedStyle(untouched).color).toEqual(unvisitedColor);
  });

  test("gives the browser's visited state the same colour as unvisited", () => {
    const { container } = renderWithTheme(
      <SideMenuNavLink
        id="programming"
        text="Programming"
        href="#programming"
      />,
    );
    const link = mobileLink(container, "#programming");
    const rules = Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter(
        (rule): rule is CSSStyleRule =>
          rule instanceof CSSStyleRule &&
          Array.from(link.classList).some((name) =>
            rule.selectorText.startsWith(`.${name}`),
          ),
      );
    // The last matching rule is ours; OakLink's own comes before it.
    const visitedColor = rules
      .filter(
        (rule) =>
          rule.selectorText.includes(":visited") &&
          !rule.selectorText.includes(":hover"),
      )
      .at(-1)?.style.color;

    expect(visitedColor).toBeTruthy();
    expect(visitedColor).toEqual(getComputedStyle(link).color);
  });
});
