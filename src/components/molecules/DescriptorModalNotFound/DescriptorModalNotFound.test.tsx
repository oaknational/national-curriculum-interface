import { describe, expect, test } from "vitest";

import DescriptorModalNotFound from ".";

import { renderWithTheme } from "@/utils/test";

describe("DescriptorModalNotFound", () => {
  test("renders the NotFound content inside the descriptor modal shell", () => {
    const { baseElement, getByRole } = renderWithTheme(
      <DescriptorModalNotFound />,
    );

    expect(getByRole("heading", { level: 1 }).textContent).toBe("404");
    expect(getByRole("heading", { level: 2 }).textContent).toBe(
      "Page Not Found",
    );
    expect(baseElement.textContent).toContain(
      "If you entered a web address, check it is correct.",
    );
    expect(baseElement).toMatchSnapshot();
  });
});
