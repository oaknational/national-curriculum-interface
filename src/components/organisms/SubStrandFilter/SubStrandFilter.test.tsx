import { beforeEach, describe, expect, Mock, test, vi } from "vitest";
import { act, fireEvent } from "@testing-library/react";
import { useSearchParams } from "next/navigation";

import { basic } from "./SubStrandFilter.fixtures";

import { SubStrandFilter } from ".";

import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("SubStrandFilter", () => {
  beforeEach(() => {
    trackMock.mockClear();
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
    history.replaceState(null, "", "/subjects/computing/by-strand/overview");
  });
  test("renders correctly", () => {
    const { baseElement } = renderWithTheme(<SubStrandFilter {...basic} />);
    const el: HTMLInputElement = baseElement.querySelector(
      `input[value="$$all$$"]`,
    )!;
    expect(el.checked).toBeTruthy();
    expect(baseElement).toMatchSnapshot();
  });

  test("fires on interaction", () => {
    const pushState = vi.spyOn(window.history, "pushState");
    const { baseElement } = renderWithTheme(<SubStrandFilter {...basic} />);
    const el: HTMLInputElement = baseElement.querySelector(
      `input[value="test-1"]`,
    )!;
    act(() => {
      fireEvent.click(el);
    });
    expect(pushState).toHaveBeenCalledWith(null, "", "?subStrand=test-1");
    expect(trackMock).toHaveBeenCalledWith("sub_strand_filter_selected", {
      filter_name: "sub_strand",
      filter_value: "test-1",
    });
  });

  test("tracks all when the all filter is selected", () => {
    (useSearchParams as Mock).mockReturnValue(
      new URLSearchParams("subStrand=test-1"),
    );
    const { baseElement } = renderWithTheme(<SubStrandFilter {...basic} />);
    const all: HTMLInputElement = baseElement.querySelector(
      `input[value="$$all$$"]`,
    )!;

    fireEvent.click(all);

    expect(trackMock).toHaveBeenCalledWith("sub_strand_filter_selected", {
      filter_name: "sub_strand",
      filter_value: "all",
    });
  });
});
