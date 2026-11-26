import { describe, expect, test } from "vitest";

import { ConnectorList } from "./ConnectorList";

import { renderWithTheme } from "@/utils/test";

describe("ConnectorList", () => {
  test("renders as a list with the correct number of items", () => {
    const { getByRole, getAllByRole } = renderWithTheme(
      <ConnectorList>
        <li>Item one</li>
        <li>Item two</li>
      </ConnectorList>,
    );
    expect(getByRole("list")).toBeTruthy();
    expect(getAllByRole("listitem")).toHaveLength(2);
  });

  test("renders a single item (first-child is also last-child)", () => {
    const { getAllByRole } = renderWithTheme(
      <ConnectorList>
        <li>Only item</li>
      </ConnectorList>,
    );
    expect(getAllByRole("listitem")).toHaveLength(1);
  });

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <ConnectorList>
        <li>First</li>
        <li>Second</li>
        <li>Third</li>
      </ConnectorList>,
    );
    expect(baseElement).toMatchSnapshot();
  });
});
