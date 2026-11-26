import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import DescriptorModalContent from ".";

import { ModalContext } from "@/components/molecules/Modal";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import type { DescriptorModalSource } from "@/utils/modal";
import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

vi.mock("@/components/templates/CdModal", () => ({
  default: ({
    contentDescriptor,
    ksOrYearSlug,
  }: {
    contentDescriptor: { name: string };
    ksOrYearSlug?: string;
  }) => (
    <div>
      CD modal: {contentDescriptor.name}, {ksOrYearSlug}
    </div>
  ),
}));

vi.mock("@/components/templates/SubCdModal", () => ({
  default: ({
    subContentDescriptor,
    ksOrYearSlug,
  }: {
    subContentDescriptor: { name: string };
    ksOrYearSlug?: string;
  }) => (
    <div>
      Sub CD modal: {subContentDescriptor.name}, {ksOrYearSlug}
    </div>
  ),
}));

const source: DescriptorModalSource = {
  subSubject: fixtureSubSubject(
    { slug: "computing" },
    { subjectSlug: "computing" },
  ),
  strands: [
    fixtureStrand({ slug: "programming" }, { subSubjectSlug: "computing" }),
  ],
  subStrands: [
    fixtureSubStrand({ slug: "algorithms" }, { strandSlug: "programming" }),
  ],
  contentDescriptors: [
    fixtureContentDescriptor(
      { slug: "sequencing", name: "Use sequence in programs" },
      { subStrandSlug: "algorithms" },
    ),
  ],
  subContentDescriptors: [
    fixtureSubContentDescriptor(
      { slug: "ordering", name: "Order instructions precisely" },
      { contentDescriptorSlug: "sequencing" },
    ),
  ],
};

const contextValue = {
  isOpen: true,
  pendingDescriptor: {
    slug: "sequencing",
    cdType: "content-descriptor" as const,
    subjectSlug: "computing",
  },
  openDescriptor: () => {},
  closeDescriptor: () => {},
  ksOrYearSlug: "ks2",
};

describe("DescriptorModalContent", () => {
  test("renders content descriptor modal content from the page's own data", () => {
    renderWithTheme(
      <ModalContext value={contextValue}>
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(
      screen.getByText("CD modal: Use sequence in programs, ks2"),
    ).toBeTruthy();
  });

  test("renders sub-content descriptor modal content", () => {
    renderWithTheme(
      <ModalContext
        value={{
          ...contextValue,
          pendingDescriptor: {
            slug: "ordering",
            cdType: "sub-content-descriptor",
            subjectSlug: "computing",
          },
        }}
      >
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(
      screen.getByText("Sub CD modal: Order instructions precisely, ks2"),
    ).toBeTruthy();
  });

  test("renders nothing while the modal is closed", () => {
    const { container } = renderWithTheme(
      <ModalContext value={{ ...contextValue, isOpen: false }}>
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(container.textContent).toBe("");
  });

  test("renders nothing without a pending descriptor", () => {
    const { container } = renderWithTheme(
      <ModalContext value={{ ...contextValue, pendingDescriptor: null }}>
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(container.textContent).toBe("");
  });

  test("renders not found for a descriptor the page never loaded", () => {
    renderWithTheme(
      <ModalContext
        value={{
          ...contextValue,
          pendingDescriptor: {
            slug: "does-not-exist",
            cdType: "content-descriptor",
            subjectSlug: "computing",
          },
        }}
      >
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("404");
  });
});

describe("DescriptorModalContent analytics", () => {
  beforeEach(() => {
    trackMock.mockClear();
  });

  test("counts a descriptor opened by loading its link, once", () => {
    const ui = (
      <ModalContext value={contextValue}>
        <DescriptorModalContent {...source} />
      </ModalContext>
    );
    const { rerender } = renderWithTheme(ui);
    rerender(
      <ModalContext value={{ ...contextValue }}>
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(trackMock).toHaveBeenCalledExactlyOnceWith(
      "additional_information_opened",
      {
        content_descriptor_id: "sequencing",
        content_descriptor_title: "Use sequence in programs",
        content_descriptor_type: "content_descriptor",
        open_method: "direct_link",
      },
    );
  });

  test("reports a link to a missing descriptor as not found, not as a view", () => {
    renderWithTheme(
      <ModalContext
        value={{
          ...contextValue,
          pendingDescriptor: {
            slug: "does-not-exist",
            cdType: "content-descriptor",
            subjectSlug: "computing",
          },
        }}
      >
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("not_found_viewed", {
      not_found_variant: "descriptor_modal",
    });
  });

  test("leaves descriptors opened by a click to the click handler", () => {
    renderWithTheme(
      <ModalContext
        value={{
          ...contextValue,
          openerRef: { current: document.createElement("a") },
        }}
      >
        <DescriptorModalContent {...source} />
      </ModalContext>,
    );

    expect(trackMock).not.toHaveBeenCalled();
  });
});
