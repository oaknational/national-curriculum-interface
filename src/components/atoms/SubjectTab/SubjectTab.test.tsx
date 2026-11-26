import { screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, test, vi } from "vitest";

import { SubjectTab } from ".";

import { renderWithTheme } from "@/utils/test";

vi.mock("next/link", () => ({
  default: ({
    scroll,
    ...props
  }: ComponentProps<"a"> & { scroll?: boolean }) => (
    <a data-scroll={String(scroll)} {...props} />
  ),
}));

describe("SubjectTab", () => {
  test("leaves the page's scroll position to the layout", () => {
    renderWithTheme(
      <SubjectTab label="Year 5" href="/year5" id="year-5" type="year_group" />,
    );

    expect(screen.getByRole("link", { name: "Year 5" }).dataset.scroll).toBe(
      "false",
    );
  });
});
