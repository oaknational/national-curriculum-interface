import { describe, expect, test } from "vitest";

import SubjectSelector from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureSubject } from "@/fixtures/builders/subject";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

describe("SubjectSelector", () => {
  test("matches snapshot", () => {
    const subjects = [fixtureSubject({ slug: "english", name: "English" })];
    const subsubjects = [
      fixtureSubSubject({ slug: "english" }, { subjectSlug: "english" }),
    ];

    const { baseElement } = renderWithTheme(
      <SubjectSelector subjects={subjects} subsubjects={subsubjects} />,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("renders a card for each primary subsubject", () => {
    const subjects = [
      fixtureSubject({ slug: "maths", name: "Mathematics" }),
      fixtureSubject({ slug: "history", name: "History" }),
    ];
    const subsubjects = [
      fixtureSubSubject(
        { slug: "maths", name: "Mathematics" },
        { subjectSlug: "maths" },
      ),
      fixtureSubSubject(
        { slug: "history", name: "History" },
        { subjectSlug: "history" },
      ),
    ];

    const { getByText } = renderWithTheme(
      <SubjectSelector subjects={subjects} subsubjects={subsubjects} />,
    );

    expect(getByText("Mathematics")).toBeTruthy();
    expect(getByText("History")).toBeTruthy();
  });

  test("renders a nav landmark labelled by the heading", () => {
    const subjects = [fixtureSubject({ slug: "english", name: "English" })];
    const subsubjects = [
      fixtureSubSubject({ slug: "english" }, { subjectSlug: "english" }),
    ];

    const { getByRole } = renderWithTheme(
      <>
        <h2 id="subject-selector-heading">Select a subject</h2>
        <SubjectSelector subjects={subjects} subsubjects={subsubjects} />
      </>,
    );

    expect(getByRole("navigation", { name: "Select a subject" })).toBeTruthy();
  });

  test("renders secondary subsubjects with subdirectory icon", () => {
    const subjects = [fixtureSubject({ slug: "english", name: "English" })];
    const subsubjects = [
      fixtureSubSubject({ slug: "english" }, { subjectSlug: "english" }),
      fixtureSubSubject(
        { slug: "english-literature", name: "English literature" },
        { subjectSlug: "english" },
      ),
    ];

    const { getByText } = renderWithTheme(
      <SubjectSelector subjects={subjects} subsubjects={subsubjects} />,
    );

    expect(getByText("English")).toBeTruthy();
    expect(getByText("English literature")).toBeTruthy();
  });

  test("renders the sciences section", () => {
    const subjects = [
      fixtureSubject({ slug: "the-sciences", name: "The sciences" }),
    ];
    const subsubjects = [
      fixtureSubSubject({ slug: "biology" }, { subjectSlug: "the-sciences" }),
      fixtureSubSubject({ slug: "chemistry" }, { subjectSlug: "the-sciences" }),
    ];

    const { getByText } = renderWithTheme(
      <SubjectSelector subjects={subjects} subsubjects={subsubjects} />,
    );

    expect(getByText("The sciences")).toBeTruthy();
    expect(getByText("Biology")).toBeTruthy();
    expect(getByText("Chemistry")).toBeTruthy();
  });

  test("omits subjects with no matching subsubjects", () => {
    const subjects = [
      fixtureSubject({ slug: "art", name: "Art" }),
      fixtureSubject({ slug: "music", name: "Music" }),
    ];
    const subsubjects = [
      fixtureSubSubject({ slug: "music" }, { subjectSlug: "music" }),
    ];

    const { queryByText } = renderWithTheme(
      <SubjectSelector subjects={subjects} subsubjects={subsubjects} />,
    );

    expect(queryByText("Art")).toBeNull();
    expect(queryByText("Music")).toBeTruthy();
  });
});
