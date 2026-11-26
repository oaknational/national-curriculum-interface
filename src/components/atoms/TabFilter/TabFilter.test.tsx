import { describe, expect, test, vi } from "vitest";
import { act, fireEvent } from "@testing-library/react";

import { basic } from "./TabFilter.fixtures";

import { TabFilter } from ".";

import { renderWithTheme } from "@/utils/test";

describe("TabFilter", () => {
  test("renders correctly", () => {
    const { baseElement } = renderWithTheme(
      <TabFilter {...basic} onChange={() => {}} />,
    );
    const el: HTMLInputElement = baseElement.querySelector(
      `input[value="$$all$$"]`,
    )!;
    expect(el.checked).toBeTruthy();
    expect(baseElement).toMatchSnapshot();
  });

  test("fires on interaction", () => {
    const onChange = vi.fn();
    const { baseElement } = renderWithTheme(
      <TabFilter {...basic} onChange={onChange} />,
    );
    const el: HTMLInputElement = baseElement.querySelector(
      `input[value="test-1"]`,
    )!;
    act(() => {
      fireEvent.click(el);
    });
    expect(onChange).toHaveBeenCalledWith("test-1");
  });
});
