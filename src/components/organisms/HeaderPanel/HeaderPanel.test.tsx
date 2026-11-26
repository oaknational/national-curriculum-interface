import { describe, expect, test, vi } from "vitest";
import { fireEvent } from "@testing-library/react";

import HeaderPanel from ".";

import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("HeaderPanel", () => {
  test("does not track the placeholder header link", () => {
    const { getByRole } = renderWithTheme(<HeaderPanel />);

    fireEvent.click(
      getByRole("link", {
        name: /^Department for Education/,
      }),
    );

    expect(trackMock).not.toHaveBeenCalled();
  });

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(<HeaderPanel />);

    expect(baseElement).toMatchSnapshot();
  });

  test("page title is correctly rendered", () => {
    const { getAllByRole } = renderWithTheme(<HeaderPanel />);

    const headings = getAllByRole("heading");
    const pageTitle = headings[0];
    expect(pageTitle?.tagName).toBe("H1");
    expect(pageTitle?.textContent).toBe(
      "The draft national curriculum in England",
    );
  });

  test("shows the expected homepage copy", () => {
    const { getAllByRole } = renderWithTheme(<HeaderPanel />);

    const paras = getAllByRole("paragraph");
    expect(paras).toHaveLength(5);
    expect(paras[0]?.textContent).toBe(
      "From: Department for Education (opens in a new tab)",
    );
    expect(paras[1]?.textContent).toBe("Published: 30th November 2026");
    expect(paras[2]?.textContent).toBe(
      "The subject programmes of study that are part of the national curriculum can be found below.",
    );
    expect(paras[3]?.textContent).toBe(
      "View the national curriculum framework (opens in a new tab) that sits above the programmes of study, including the aims, overarching structure of the programmes of study and other requirements.",
    );
    expect(paras[4]?.textContent).toBe(
      "As this is a prototype, some features that we expect the final version to have are not yet featured in this tool.",
    );
  });
});
