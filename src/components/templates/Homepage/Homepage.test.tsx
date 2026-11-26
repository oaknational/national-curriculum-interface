import { describe, test, expect } from "vitest";

import { Homepage } from ".";

import { renderWithTheme } from "@/utils/test";
import { store } from "@/fixtures/basic";

describe("Homepage", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <Homepage subsubjects={store.subsubject} subjects={store.subject} />,
    );
    expect(baseElement).toMatchSnapshot();
  });
});
