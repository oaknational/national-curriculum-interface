import { describe, expect, test } from "vitest";
import { screen } from "@testing-library/react";

import { Footer } from ".";

import { renderWithTheme } from "@/utils/test";

describe("Footer", () => {
  test("renders a footer landmark with the project icons", () => {
    renderWithTheme(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(footer).toBeTruthy();
    expect(footer.contains(screen.getByTestId("footer-content"))).toBe(true);
    expect(screen.getByTestId("crown-digital")).toBeTruthy();
    expect(screen.getByTestId("ogl")).toBeTruthy();
    expect(screen.getByTestId("government-crest")).toBeTruthy();
    const content = screen.getByTestId("footer-content");

    expect(getComputedStyle(content).marginTop).toBe("1.5rem");
    expect(content.contains(screen.getByTestId("government-crest"))).toBe(true);
  });
});
