import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import SubjectCard from "./SubjectCard";

import { fixtureSubject } from "@/fixtures/builders/subject";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("SubjectCard", () => {
  test("tracks a selected subject with its controlled destination details", () => {
    fixtureSubject({ slug: "mathematics", name: "Mathematics" });
    const subsubject = fixtureSubSubject(
      {
        slug: "mathematics",
        name: "Mathematics",
      },
      { subjectSlug: "mathematics" },
    );
    renderWithTheme(<SubjectCard subsubject={subsubject} />);

    fireEvent.click(screen.getByRole("link", { name: /mathematics/i }));

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("navigation_selected", {
      destination_sub_subject: "mathematics",
      link_text: "Mathematics",
      link_url: "/subjects/mathematics/by-keystage/overview",
      navigation_area: "subject_card",
    });
  });
});
