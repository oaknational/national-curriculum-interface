import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";

import { SubjectLink } from ".";

import { renderWithTheme } from "@/utils/test";

const mocks = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/analytics/track", () => ({ track: mocks.track }));

function renderSubjectLink(props: Partial<Parameters<typeof SubjectLink>[0]>) {
  return renderWithTheme(
    <SubjectLink
      slug="biology"
      name="Biology"
      navigationArea="browse_subjects_dropdown"
      {...props}
    />,
  );
}

describe("SubjectLink", () => {
  beforeEach(() => {
    mocks.track.mockClear();
  });

  test("matches snapshot", () => {
    const { baseElement } = renderSubjectLink({});
    expect(baseElement).toMatchSnapshot();
  });

  test("renders the subject name", () => {
    renderSubjectLink({});
    expect(screen.getByText("Biology")).toBeTruthy();
  });

  test("links to the subject overview page", () => {
    renderSubjectLink({});
    const link = screen.getByRole("link", { name: /biology/i });
    expect(link.getAttribute("href")).toBe(
      "/subjects/biology/by-keystage/overview",
    );
  });

  test("can render without the subdirectory icon", () => {
    const { container } = renderSubjectLink({ showIcon: false });
    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByRole("link", { name: /biology/i })).toBeTruthy();
  });

  test("tracks a navigation event for its area on click", () => {
    renderSubjectLink({ navigationArea: "mobile_subjects_panel" });

    fireEvent.click(screen.getByRole("link", { name: /biology/i }));

    expect(mocks.track).toHaveBeenCalledExactlyOnceWith("navigation_selected", {
      destination_sub_subject: "biology",
      link_text: "Biology",
      link_url: "/subjects/biology/by-keystage/overview",
      navigation_area: "mobile_subjects_panel",
    });
  });
});
