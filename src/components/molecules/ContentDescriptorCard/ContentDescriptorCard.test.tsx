import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import ContentDescriptorCard from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { ModalContext } from "@/components/molecules/Modal";
import { MathHtmlProvider } from "@/context/MathHtml";
import { fixtureMathHtml } from "@/fixtures/builders/mathHtml";
import { GlossaryProvider } from "@/context/Glossary";

const replaceMock = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: replaceMock,
  }),
}));

describe("ContentDescriptorCard", () => {
  beforeEach(() => {
    replaceMock.mockClear();
    history.replaceState(null, "", "/");
  });

  test("opens the modal and sets pending descriptor on click", () => {
    const openDescriptor = vi.fn();
    renderWithTheme(
      <ModalContext
        value={{
          isOpen: false,
          pendingDescriptor: null,
          openDescriptor,
          closeDescriptor: vi.fn(),
          ksOrYearSlug: "ks3",
        }}
      >
        <ContentDescriptorCard
          baseUrl="/subjects/computing/by-keystage/ks3"
          subjectSlug="computing"
          pathSegment="content-descriptor"
          subStrandId="ks3-my-substrand"
          descriptor={fixtureContentDescriptor(
            {
              slug: "test",
              name: "Testing content descriptor",
              supporting_guidance: "Guidance",
            },
            { subStrandSlug: "test" },
          )}
        />
      </ModalContext>,
    );

    fireEvent.click(
      screen.getByRole("link", { name: /additional information/i }),
    );

    expect(openDescriptor).toHaveBeenCalledWith({
      slug: "test",
      name: "Testing content descriptor",
      cdType: "content-descriptor",
      subjectSlug: "computing",
      url: "/subjects/computing/by-keystage/ks3/content-descriptor/test#ks3-my-substrand",
    });
    expect(replaceMock).not.toHaveBeenCalled();
  });

  test("opens a sub-content descriptor through the modal context", () => {
    const openDescriptor = vi.fn();
    renderWithTheme(
      <ModalContext
        value={{
          isOpen: false,
          pendingDescriptor: null,
          openDescriptor,
          closeDescriptor: vi.fn(),
          ksOrYearSlug: "ks3",
        }}
      >
        <ContentDescriptorCard
          baseUrl="/subjects/computing/by-keystage/ks3"
          subjectSlug="computing"
          pathSegment="sub-content-descriptor"
          subStrandId="ks3-my-substrand"
          descriptor={fixtureSubContentDescriptor(
            {
              slug: "test-sub",
              name: "Testing sub content descriptor",
              supporting_guidance: "Guidance",
            },
            { contentDescriptorSlug: "test" },
          )}
        />
      </ModalContext>,
    );

    fireEvent.click(
      screen.getByRole("link", { name: /additional information/i }),
    );

    expect(openDescriptor).toHaveBeenCalledExactlyOnceWith({
      slug: "test-sub",
      name: "Testing sub content descriptor",
      cdType: "sub-content-descriptor",
      subjectSlug: "computing",
      url: "/subjects/computing/by-keystage/ks3/sub-content-descriptor/test-sub#ks3-my-substrand",
    });
    expect(replaceMock).not.toHaveBeenCalled();
  });

  test("links to the modal for a descriptor with examples but no guidance", () => {
    renderWithTheme(
      <ContentDescriptorCard
        baseUrl="/subjects/computing/by-keystage/ks3"
        subjectSlug="computing"
        pathSegment="content-descriptor"
        subStrandId="ks3-my-substrand"
        descriptor={fixtureContentDescriptor(
          {
            slug: "test",
            name: "Testing content descriptor",
            examples: "Sorting a hand of cards.",
          },
          { subStrandSlug: "test" },
        )}
      />,
    );

    expect(
      screen.getByRole("link", { name: /additional information/i }),
    ).toBeTruthy();
  });

  test("reads maths in the link's accessible name by its spoken label", () => {
    const name = String.raw`find $$\frac{1}{2}$$ of a quantity`;
    renderWithTheme(
      <MathHtmlProvider value={fixtureMathHtml([name])}>
        <ContentDescriptorCard
          baseUrl="/subjects/maths/by-keystage/ks2"
          subjectSlug="maths"
          pathSegment="content-descriptor"
          subStrandId="ks3-my-substrand"
          descriptor={fixtureContentDescriptor(
            { slug: "test", name, supporting_guidance: "Guidance" },
            { subStrandSlug: "test" },
          )}
        />
      </MathHtmlProvider>,
    );

    expect(
      screen
        .getByRole("link", { name: /additional information/i })
        .getAttribute("aria-label"),
    ).toEqual(
      String.raw`Additional information for find \frac{1}{2} of a quantity`,
    );
  });

  test("omits the link when the descriptor has no non-statutory text", () => {
    renderWithTheme(
      <ContentDescriptorCard
        baseUrl="/subjects/computing/by-keystage/ks3"
        subjectSlug="computing"
        pathSegment="content-descriptor"
        subStrandId="ks3-my-substrand"
        descriptor={fixtureContentDescriptor(
          { slug: "test", name: "Testing content descriptor" },
          { subStrandSlug: "test" },
        )}
      />,
    );

    expect(
      screen.queryByRole("link", { name: /additional information/i }),
    ).toBeNull();
  });

  describe("content-descriptor pathSegment", () => {
    test("renders correctly", () => {
      const { baseElement, getAllByRole } = renderWithTheme(
        <ContentDescriptorCard
          baseUrl="#test"
          subjectSlug="computing"
          pathSegment="content-descriptor"
          subStrandId="ks3-test"
          descriptor={fixtureContentDescriptor(
            {
              slug: "test",
              name: "Testing content descriptor",
            },
            { subStrandSlug: "test" },
          )}
        />,
      );
      const paraEls = getAllByRole("paragraph");
      expect(paraEls).toHaveLength(1);
      expect(paraEls[0]?.textContent).toEqual("Testing content descriptor");
      expect(baseElement).toMatchSnapshot();
    });

    test("does not render the connector, even when the descriptor has one", () => {
      const { getAllByRole } = renderWithTheme(
        <ContentDescriptorCard
          baseUrl="#test"
          subjectSlug="computing"
          pathSegment="content-descriptor"
          subStrandId="ks3-test"
          descriptor={fixtureContentDescriptor(
            {
              slug: "test",
              name: "Testing content descriptor",
              connector: "to understand that",
            },
            { subStrandSlug: "test" },
          )}
        />,
      );
      const paraEls = getAllByRole("paragraph");
      expect(paraEls[0]?.textContent).toEqual("Testing content descriptor");
    });

    test("without bottom border", () => {
      const { baseElement } = renderWithTheme(
        <ContentDescriptorCard
          baseUrl="#test"
          subjectSlug="computing"
          pathSegment="content-descriptor"
          showBorderBottom={false}
          subStrandId="ks3-test"
          descriptor={fixtureContentDescriptor(
            {
              slug: "test",
              name: "Testing content descriptor",
            },
            { subStrandSlug: "test" },
          )}
        />,
      );
      expect(baseElement).toMatchSnapshot();
    });
  });

  describe("sub-content-descriptor pathSegment", () => {
    test("renders correctly", () => {
      const { baseElement, getAllByRole } = renderWithTheme(
        <ContentDescriptorCard
          baseUrl="#test"
          subjectSlug="computing"
          pathSegment="sub-content-descriptor"
          subStrandId="ks3-test"
          descriptor={fixtureSubContentDescriptor(
            {
              slug: "test",
              name: "Testing sub content descriptor",
            },
            { contentDescriptorSlug: "test" },
          )}
        />,
      );
      const paraEls = getAllByRole("paragraph");
      expect(paraEls).toHaveLength(1);
      expect(paraEls[0]?.textContent).toEqual("Testing sub content descriptor");
      expect(baseElement).toMatchSnapshot();
    });

    test("with higher", () => {
      const { baseElement } = renderWithTheme(
        <ContentDescriptorCard
          baseUrl="#test"
          subjectSlug="computing"
          pathSegment="sub-content-descriptor"
          subStrandId="ks3-test"
          descriptor={fixtureSubContentDescriptor(
            {
              slug: "test",
              name: "Testing sub content descriptor",
              type: "higher",
            },
            { contentDescriptorSlug: "test" },
          )}
        />,
      );
      expect(baseElement.textContent).toContain("Higher");
      expect(baseElement).toMatchSnapshot();
    });
  });

  test("renders the wordList prop alongside the descriptor's statement", () => {
    renderWithTheme(
      <ContentDescriptorCard
        baseUrl="#test"
        subjectSlug="languages"
        pathSegment="content-descriptor"
        subStrandId="ks3-test"
        descriptor={fixtureContentDescriptor(
          { slug: "greetings", name: "Greetings", type: "word-list" },
          { subStrandSlug: "test" },
        )}
        wordList={<div data-testid="word-list-slot">Vocabulary table</div>}
      />,
    );

    expect(screen.getByTestId("word-list-slot")).toBeTruthy();
  });

  test("highlights glossary terms in the statement of a content or sub-content descriptor", () => {
    const glossary = [
      { name: "Noun", description: "", examples: [], subjectId: "english-id" },
    ];
    for (const [pathSegment, descriptor] of [
      [
        "content-descriptor",
        fixtureContentDescriptor(
          { slug: "nouns", name: "Identify a noun" },
          { subStrandSlug: "grammar" },
        ),
      ],
      [
        "sub-content-descriptor",
        fixtureSubContentDescriptor(
          { slug: "nouns-scd", name: "Expand a noun with an adjective" },
          { contentDescriptorSlug: "nouns" },
        ),
      ],
    ] as const) {
      const { unmount } = renderWithTheme(
        <GlossaryProvider glossary={glossary} subjectName="English">
          <ContentDescriptorCard
            baseUrl="/subjects/english/by-strand/grammar"
            subjectSlug="english"
            pathSegment={pathSegment}
            subStrandId="ks3-grammar"
            descriptor={descriptor}
          />
        </GlossaryProvider>,
      );

      expect(screen.getByRole("button", { name: "noun" })).toBeTruthy();
      unmount();
    }
  });
});
