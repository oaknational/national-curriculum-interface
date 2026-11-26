import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import FooterNavigation from "./FooterNavigation";

import { renderWithTheme } from "@/utils/test";

describe("FooterNavigation", () => {
  test("renders the four footer navigation links", () => {
    renderWithTheme(<FooterNavigation />);

    const privacy = screen.getByRole("link", { name: "Privacy" });

    expect(privacy).toHaveProperty(
      "href",
      "http://localhost:3000/privacy-policy",
    );
    expect(screen.getByRole("link", { name: "Cookies" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Terms and conditions" }),
    ).toHaveProperty("href", "http://localhost:3000/terms-and-conditions");
    expect(screen.getByRole("link", { name: "Accessibility" })).toBeTruthy();
    expect(screen.getAllByRole("link")).toHaveLength(4);
    expect(getComputedStyle(privacy.parentElement!).gap).toBe("1.25rem");
  });

  test("does not render the contact link", () => {
    renderWithTheme(<FooterNavigation />);

    expect(screen.queryByRole("link", { name: "Contact" })).toBeNull();
  });
});
