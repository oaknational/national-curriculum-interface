import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import CrownDigital from ".";

describe("CrownDigital", () => {
  test("renders a decorative, current-color SVG", () => {
    render(<CrownDigital />);

    const crown = screen.getByTestId("crown-digital");
    const artwork = crown.querySelector("svg");

    expect(crown.getAttribute("aria-hidden")).toBe("true");
    expect(crown.getAttribute("style")).toContain("width: 64px");
    expect(crown.getAttribute("style")).toContain("height: 64px");
    expect(artwork?.getAttribute("fill")).toBe("currentColor");
    expect(artwork?.getAttribute("viewBox")).toBe("0 0 64 60");
    expect(artwork?.getAttribute("width")).toBe("32");
    expect(artwork?.getAttribute("height")).toBe("32");
  });
});
