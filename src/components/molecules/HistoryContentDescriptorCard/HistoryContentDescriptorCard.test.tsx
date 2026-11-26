import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";

import HistoryContentDescriptorCard from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { renderWithTheme } from "@/utils/test";
import { ModalWrapper } from "@/components/molecules/Modal";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("HistoryContentDescriptorCard", () => {
  beforeEach(() => {
    trackMock.mockClear();
  });

  test("renders correctly", () => {
    const { baseElement } = renderWithTheme(
      <HistoryContentDescriptorCard
        baseUrl="#test"
        subjectSlug="history"
        subStrandId="ks3-test"
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "test",
            name: "Testing history content descriptor",
          },
          { subStrandSlug: "test" },
        )}
        subContentDescriptors={[
          fixtureSubContentDescriptor(
            {
              slug: "test-sub-content-descriptor",
              name: "Testing history sub content descriptor",
            },
            { contentDescriptorSlug: "test" },
          ),
        ]}
      />,
    );

    expect(baseElement.textContent).toContain(
      "Testing history content descriptor",
    );
    expect(baseElement.textContent).toContain("Non-statutory");
    expect(baseElement.textContent).toContain(
      "Testing history sub content descriptor",
    );
    screen.getByTestId("oak-inline-banner");
    expect(baseElement).toMatchSnapshot();
  });

  test("does not render the guidance banner or non-statutory label without sub-content descriptors", () => {
    const { queryByTestId, baseElement } = renderWithTheme(
      <HistoryContentDescriptorCard
        baseUrl="#test"
        subjectSlug="history"
        subStrandId="ks3-test"
        contentDescriptor={fixtureContentDescriptor(
          { slug: "test", name: "Testing content descriptor" },
          { subStrandSlug: "test" },
        )}
        subContentDescriptors={[]}
      />,
    );

    expect(baseElement.textContent).not.toContain("Non-statutory");
    expect(queryByTestId("oak-inline-banner")).toBeNull();
  });

  test("renders Additional information link when CD has supporting_guidance", () => {
    const { baseElement } = renderWithTheme(
      <HistoryContentDescriptorCard
        baseUrl="#test"
        subjectSlug="history"
        subStrandId="ks3-test"
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "test-cd",
            name: "Test CD with guidance",
            supporting_guidance: "Some non-statutory guidance.",
          },
          { subStrandSlug: "test" },
        )}
        subContentDescriptors={[]}
      />,
    );

    expect(baseElement.textContent).toContain("Additional information");
    const link = baseElement.querySelector(
      `a[href="#test/content-descriptor/test-cd"]`,
    );
    expect(link).not.toBeNull();
  });

  test("tracks the descriptor before opening its additional information modal", () => {
    const replaceState = vi.spyOn(window.history, "replaceState");
    const { baseElement } = renderWithTheme(
      <ModalWrapper isOpen={false} ksOrYearSlug="ks3">
        <HistoryContentDescriptorCard
          baseUrl="/subjects/history/by-keystage/ks3"
          subjectSlug="history"
          subStrandId="ks3-test"
          contentDescriptor={fixtureContentDescriptor(
            {
              slug: "test-cd",
              name: "Test CD with guidance",
              supporting_guidance: "Some non-statutory guidance.",
            },
            { subStrandSlug: "test" },
          )}
          subContentDescriptors={[]}
        />
      </ModalWrapper>,
    );

    replaceState.mockClear();

    fireEvent.click(
      screen.getByRole("link", { name: /additional information/i }),
    );

    expect(trackMock).toHaveBeenCalledOnce();
    expect(trackMock).toHaveBeenCalledWith("additional_information_opened", {
      content_descriptor_id: "test-cd",
      content_descriptor_title: "Test CD with guidance",
      content_descriptor_type: "content_descriptor",
      open_method: "click",
    });
    expect(trackMock.mock.invocationCallOrder[0]).toBeLessThan(
      replaceState.mock.invocationCallOrder[0]!,
    );
    expect(baseElement.ownerDocument.location.pathname).toBe(
      "/subjects/history/by-keystage/ks3/content-descriptor/test-cd",
    );
  });

  test("renders Additional information link when CD has examples but no guidance", () => {
    const { baseElement } = renderWithTheme(
      <HistoryContentDescriptorCard
        baseUrl="#test"
        subjectSlug="history"
        subStrandId="ks3-test"
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "test-cd",
            name: "Test CD with examples",
            examples: "Comparing two accounts of the same event.",
          },
          { subStrandSlug: "test" },
        )}
        subContentDescriptors={[]}
      />,
    );

    expect(baseElement.textContent).toContain("Additional information");
  });

  test("does not render the connector, even when the descriptor has one", () => {
    const { getAllByRole } = renderWithTheme(
      <HistoryContentDescriptorCard
        baseUrl="#test"
        subjectSlug="history"
        subStrandId="ks3-test"
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "test",
            name: "Testing history content descriptor",
            connector: "to understand that",
          },
          { subStrandSlug: "test" },
        )}
        subContentDescriptors={[]}
      />,
    );

    const paraEls = getAllByRole("paragraph");
    expect(paraEls[0]?.textContent).toEqual(
      "Testing history content descriptor",
    );
  });
});
