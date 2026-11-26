import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import MainWrapper from ".";

import { renderWithTheme } from "@/utils/test";

vi.mock("@/components/atoms/AlphaCallout", () => ({
  default: () => <div>Alpha callout</div>,
}));

describe("MainWrapper", () => {
  it("renders the global shell with the top nav slot", () => {
    renderWithTheme(
      <MainWrapper topNav={<nav>Top nav</nav>}>
        <main>Page content</main>
      </MainWrapper>,
    );

    expect(screen.getByText("Alpha callout")).toBeTruthy();
    expect(screen.getByText("Skip to content")).toBeTruthy();
    expect(screen.getByText("Top nav")).toBeTruthy();
    expect(screen.getByText("Page content")).toBeTruthy();
    expect(getComputedStyle(screen.getAllByRole("main")[0]!).flexGrow).toBe(
      "1",
    );
  });

  it("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <MainWrapper topNav={<nav>Top nav</nav>}>
        <main>Page content</main>
      </MainWrapper>,
    );
    expect(baseElement).toMatchSnapshot();
  });
});
