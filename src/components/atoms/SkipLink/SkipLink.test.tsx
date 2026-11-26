import { describe, expect, test } from "vitest";
import { waitFor, act } from "@testing-library/react";

import SkipLink from "./SkipLink";

import { renderWithTheme } from "@/utils/test";

function styleAsObject(style?: CSSStyleDeclaration) {
  if (!style) return {};
  return Object.fromEntries(
    Array.from(style).map((prop) => [prop, style.getPropertyValue(prop)]),
  );
}

describe("SkipLink", () => {
  test("renders correctly when open", () => {
    const { baseElement } = renderWithTheme(
      <SkipLink href="#content">TEST</SkipLink>,
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("changes state correctly on focus/blur", () => {
    const { baseElement } = renderWithTheme(
      <SkipLink href="#content">TEST</SkipLink>,
    );

    const el = baseElement.querySelector("a");
    expect(el).toBeDefined();

    act(() => el?.focus());
    waitFor(() => {
      expect(styleAsObject(el?.style)).toEqual({});
    });

    act(() => el?.blur());
    waitFor(() => {
      expect(styleAsObject(el?.style)).toEqual({
        left: "-10000px",
        position: "absolute",
      });
    });
  });
});
