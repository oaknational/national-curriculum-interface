"use client";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { oakDefaultTheme, OakThemeProvider } from "@oaknational/oak-components";
import { useContext, useState } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, onTestFinished, test, vi } from "vitest";

import Modal, { ModalContext, ModalWrapper, type PendingDescriptor } from ".";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import GlossaryModal from "@/components/molecules/GlossaryModal";
import { GlossaryProvider } from "@/context/Glossary";
import { renderWithTheme } from "@/utils/test";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const mockHistoryReplace = vi.spyOn(window.history, "replaceState");

function modalContextValue({
  isOpen,
  pendingDescriptor = null,
  openDescriptor = () => {},
  closeDescriptor = () => {},
  ksOrYearSlug = undefined,
}: {
  isOpen: boolean;
  pendingDescriptor?: PendingDescriptor;
  openDescriptor?: () => void;
  closeDescriptor?: (baseUrl: string) => void;
  ksOrYearSlug?: string;
}) {
  return {
    isOpen,
    pendingDescriptor,
    openDescriptor,
    closeDescriptor,
    ksOrYearSlug,
  };
}

describe("Modal", () => {
  test("renders correctly when open", () => {
    const { baseElement } = renderWithTheme(
      <ModalContext value={modalContextValue({ isOpen: true })}>
        <Modal baseUrl={"/"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalContext>,
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("dialog is labelled by the Additional information heading", () => {
    const { getByRole } = renderWithTheme(
      <ModalContext value={modalContextValue({ isOpen: true })}>
        <Modal baseUrl={"/"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalContext>,
    );
    const dialog = getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toEqual("true");

    const titleId = dialog.getAttribute("aria-labelledby");
    expect(titleId).toEqual("additional-information-title");

    const title = document.getElementById(titleId as string);
    expect(title?.tagName).toEqual("H5");
    expect(title?.textContent).toEqual("Additional information");
  });

  test("starts focus on its heading, so screen readers read down from the top", async () => {
    const { getByRole } = renderWithTheme(
      <ModalContext value={modalContextValue({ isOpen: true })}>
        <Modal baseUrl={"/"}>
          {/* Like CdModal's content: focusable so keyboard users can scroll it. */}
          <div tabIndex={0} role="region" aria-label="Statement and guidance">
            <p>Testing content descriptor</p>
          </div>
        </Modal>
      </ModalContext>,
    );

    const heading = getByRole("heading", { name: "Additional information" });
    await waitFor(() => expect(document.activeElement).toBe(heading));
  });

  test("not present when closed", () => {
    const { container } = renderWithTheme(
      <ModalContext value={modalContextValue({ isOpen: false })}>
        <Modal baseUrl={"/"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalContext>,
    );
    expect(container.children[0]).toBeUndefined();
  });

  test("clicking close should call closeDescriptor with the base URL", () => {
    const closeDescriptorMock = vi.fn();
    const { getByRole } = renderWithTheme(
      <ModalContext
        value={modalContextValue({
          isOpen: true,
          closeDescriptor: closeDescriptorMock,
        })}
      >
        <Modal baseUrl={"/testing"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalContext>,
    );
    const button = getByRole("button");
    expect(button).toBeDefined();
    fireEvent.click(button);
    expect(closeDescriptorMock).toHaveBeenCalledExactlyOnceWith("/testing");
  });

  test("on a deep link, closing returns focus to the descriptor's own link on the page", async () => {
    // Nothing on the page opened it, so there's no opener for focus to go back to.
    const descriptorLink = document.createElement("a");
    descriptorLink.href = "/testing/content-descriptor/clauses";
    document.body.append(descriptorLink);
    onTestFinished(() => descriptorLink.remove());

    const { getByRole } = renderWithTheme(
      <ModalWrapper
        isOpen={true}
        initialDescriptor={{
          slug: "clauses",
          cdType: "content-descriptor",
          subjectSlug: "english",
        }}
      >
        <Modal baseUrl="/testing">
          <p>Testing content descriptor</p>
        </Modal>
      </ModalWrapper>,
    );

    fireEvent.click(
      within(await waitFor(() => getByRole("dialog"))).getByRole("button"),
    );

    await waitFor(() => expect(document.activeElement).toBe(descriptorLink), {
      timeout: 2000,
    });
  });
});

describe("Modal with a glossary term", () => {
  const glossary = [
    {
      name: "Clause",
      description: "A group of words built around a verb.",
      examples: [],
      subjectId: "english-id",
    },
  ];

  // Stands in for ModalWrapper, whose opener is whatever had focus when a
  // descriptor opened.
  function SideModalHarness({
    opener,
    onCloseDescriptor,
  }: {
    opener: HTMLElement;
    onCloseDescriptor: (baseUrl: string) => void;
  }) {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <ModalContext
        value={{
          ...modalContextValue({
            isOpen,
            closeDescriptor: (baseUrl) => {
              onCloseDescriptor(baseUrl);
              setIsOpen(false);
            },
          }),
          openerRef: { current: opener },
        }}
      >
        <Modal baseUrl={"/testing"}>
          <PortableTextStem text="Write a clause." withGlossary />
        </Modal>
      </ModalContext>
    );
  }

  test("closes itself and opens the term in a centre modal, returning focus to its opener", async () => {
    const closeDescriptorMock = vi.fn();
    const opener = document.createElement("a");
    opener.href = "/additional-information";
    document.body.append(opener);

    const { getByRole, queryByRole } = renderWithTheme(
      <GlossaryProvider glossary={glossary} subjectName="English">
        <SideModalHarness
          opener={opener}
          onCloseDescriptor={closeDescriptorMock}
        />
        <GlossaryModal />
      </GlossaryProvider>,
    );

    fireEvent.click(getByRole("button", { name: "clause" }));

    expect(closeDescriptorMock).toHaveBeenCalledExactlyOnceWith("/testing");
    const glossaryDialog = getByRole("dialog", { name: "Glossary" });
    // The side modal slides out before unmounting; the glossary dialog hides
    // it from the accessibility tree meanwhile, hence `hidden`.
    await waitFor(() =>
      expect(
        queryByRole("dialog", { name: "Additional information", hidden: true }),
      ).toBeNull(),
    );

    fireEvent.click(
      within(glossaryDialog).getByRole("button", { name: "Close Modal" }),
    );

    expect(queryByRole("dialog", { name: "Glossary" })).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(opener));
    opener.remove();
  });

  function DescriptorOpener() {
    const { openDescriptor } = useContext(ModalContext);
    return (
      <button
        onClick={() =>
          openDescriptor({
            slug: "clauses",
            name: "Use clauses",
            cdType: "content-descriptor",
            subjectSlug: "english",
            url: "/testing/content-descriptor/clauses",
          })
        }
      >
        Open descriptor
      </button>
    );
  }

  test("returns focus to the opener when the glossary closes while the side modal is still sliding out", async () => {
    const { getByRole } = renderWithTheme(
      <GlossaryProvider glossary={glossary} subjectName="English">
        <ModalWrapper isOpen={false}>
          <DescriptorOpener />
          <Modal baseUrl="/testing">
            <PortableTextStem text="Write a clause." withGlossary />
          </Modal>
        </ModalWrapper>
        <GlossaryModal />
      </GlossaryProvider>,
    );
    const opener = getByRole("button", { name: "Open descriptor" });
    opener.focus();
    fireEvent.click(opener);

    fireEvent.click(
      await waitFor(() => getByRole("button", { name: "clause" })),
    );
    // No waiting for the side modal's exit transition before closing.
    fireEvent.click(
      within(getByRole("dialog", { name: "Glossary" })).getByRole("button", {
        name: "Close Modal",
      }),
    );

    await waitFor(() => expect(document.activeElement).toBe(opener), {
      timeout: 2000,
    });
  });

  test("on a deep link, returns focus to the descriptor's own link on the page", async () => {
    // Nothing opened the descriptor; its "Additional information" link is on
    // the page behind. Without a target, focus-lock falls back to the first
    // control on the page (the skip link), scrolling to the top.
    const skipLink = document.createElement("a");
    skipLink.href = "#main-content";
    const descriptorLink = document.createElement("a");
    descriptorLink.href = "/testing/content-descriptor/clauses";
    document.body.append(skipLink, descriptorLink);

    const { getByRole, queryByRole } = renderWithTheme(
      <GlossaryProvider glossary={glossary} subjectName="English">
        <ModalWrapper
          isOpen={true}
          initialDescriptor={{
            slug: "clauses",
            cdType: "content-descriptor",
            subjectSlug: "english",
          }}
        >
          <Modal baseUrl="/testing">
            <PortableTextStem text="Write a clause." withGlossary />
          </Modal>
        </ModalWrapper>
        <GlossaryModal />
      </GlossaryProvider>,
    );

    fireEvent.click(
      await waitFor(() => getByRole("button", { name: "clause" })),
    );
    const glossaryDialog = getByRole("dialog", { name: "Glossary" });
    await waitFor(() =>
      expect(
        queryByRole("dialog", { name: "Additional information", hidden: true }),
      ).toBeNull(),
    );

    fireEvent.click(
      within(glossaryDialog).getByRole("button", { name: "Close Modal" }),
    );

    await waitFor(() => expect(document.activeElement).toBe(descriptorLink));
    skipLink.remove();
    descriptorLink.remove();
  });
});

describe("ModalWrapper", () => {
  test("renders correctly when open", async () => {
    const { baseElement, getByRole } = renderWithTheme(
      <ModalWrapper isOpen={true}>
        <Modal baseUrl={"/testing"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalWrapper>,
    );
    const button = await waitFor(() => getByRole("button"));
    expect(baseElement).toMatchSnapshot();
    expect(button).toBeDefined();

    fireEvent.click(button);
    expect(mockHistoryReplace).toHaveBeenCalledWith(null, "", "/testing");
    await waitFor(() =>
      expect(document.body.querySelector('[role="dialog"]')).toBeNull(),
    );
  });

  test("puts an open descriptor in the server markup, hidden, for search engines", () => {
    const html = renderToString(
      <OakThemeProvider theme={oakDefaultTheme}>
        <ModalContext value={modalContextValue({ isOpen: true })}>
          <Modal baseUrl={"/"}>
            <p>Testing content descriptor</p>
          </Modal>
        </ModalContext>
      </OakThemeProvider>,
    );

    const container = document.createElement("div");
    container.innerHTML = html;
    const content = container.querySelector("p");

    expect(content?.textContent).toEqual("Testing content descriptor");
    expect(content?.closest("[hidden]")).not.toBeNull();
  });

  test("leaves a closed descriptor out of the server markup", () => {
    const html = renderToString(
      <OakThemeProvider theme={oakDefaultTheme}>
        <ModalContext value={modalContextValue({ isOpen: false })}>
          <Modal baseUrl={"/"}>
            <p>Testing content descriptor</p>
          </Modal>
        </ModalContext>
      </OakThemeProvider>,
    );

    expect(html).not.toContain("Testing content descriptor");
  });

  test("hands the server-rendered descriptor over to the dialog once hydrated", async () => {
    const ui = (
      <OakThemeProvider theme={oakDefaultTheme}>
        <ModalContext value={modalContextValue({ isOpen: true })}>
          <Modal baseUrl={"/"}>
            <p>Testing content descriptor</p>
          </Modal>
        </ModalContext>
      </OakThemeProvider>
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(ui);
    document.body.appendChild(container);
    onTestFinished(() => container.remove());

    renderWithTheme(ui, { container, hydrate: true });

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByText("Testing content descriptor"),
    ).toBeDefined();
    expect(container.querySelector("[hidden]")).toBeNull();
  });

  test("changes state when setting isOpen", async () => {
    const { rerender } = renderWithTheme(
      <ModalWrapper isOpen={false}>
        <Modal baseUrl={"/testing"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalWrapper>,
    );
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();

    rerender(
      <ModalWrapper isOpen={true}>
        <Modal baseUrl={"/testing"}>
          <p>Testing content descriptor</p>
        </Modal>
      </ModalWrapper>,
    );

    await waitFor(() =>
      expect(document.body.querySelector('[role="dialog"]')).not.toBeNull(),
    );
  });
});
