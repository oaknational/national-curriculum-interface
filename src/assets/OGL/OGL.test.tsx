import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import OGL from ".";

describe("OGL", () => {
  test("renders a decorative, current-color SVG", () => {
    render(<OGL />);

    const logo = screen.getByTestId("ogl");

    expect(logo.getAttribute("aria-hidden")).toBe("true");
    expect(logo.getAttribute("viewBox")).toBe("0 0 483.2 195.7");
    expect(logo.querySelector("path")?.getAttribute("fill")).toBe(
      "currentColor",
    );
  });
});
