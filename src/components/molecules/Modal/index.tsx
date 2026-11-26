"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakInformativeModal,
} from "@oaknational/oak-components";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import styled from "styled-components";

import { track } from "@/analytics/track";
import { GlossaryBeforeOpenContext } from "@/context/Glossary";
import useIsServerMarkup from "@/hooks/useIsServerMarkup";

const MODAL_TITLE_ID = "additional-information-title";

// Focus starts on the heading, as in GlossaryModal, so screen readers read
// down from the top rather than announcing the content region first. Oak's
// heading takes neither a ref nor tabIndex, hence the DOM calls. A ref runs as
// soon as the dialog mounts, before the focus trap picks its target.
function markHeadingForAutofocus(titleBar: HTMLElement | null) {
  const heading = titleBar?.querySelector(`#${MODAL_TITLE_ID}`);
  heading?.setAttribute("tabindex", "-1");
  heading?.setAttribute("data-autofocus", "");
}

// The heading takes focus but isn't interactive, so it shouldn't look focused.
const TitleBar = styled(OakFlex)`
  #${MODAL_TITLE_ID}:focus {
    outline: none;
  }
`;

export type PendingDescriptor = {
  slug: string;
  cdType: "content-descriptor" | "sub-content-descriptor";
  subjectSlug: string;
} | null;

export type OpenDescriptorArgs = NonNullable<PendingDescriptor> & {
  name: string;
  /** URL to show in the address bar while the descriptor is open. */
  url: string;
};

type ModalContextValue = {
  isOpen: boolean;
  pendingDescriptor: PendingDescriptor;
  /** Tracks, records and opens a descriptor, updating the address bar. */
  openDescriptor: (descriptor: OpenDescriptorArgs) => void;
  /** Closes the descriptor and restores `baseUrl` (keeping any hash). */
  closeDescriptor: (baseUrl: string) => void;
  ksOrYearSlug: string | undefined;
  /** What had focus when the descriptor opened (none for a deep link). */
  openerRef?: RefObject<HTMLElement | null>;
};

export const ModalContext = createContext<ModalContextValue>({
  isOpen: false,
  pendingDescriptor: null,
  openDescriptor: () => {},
  closeDescriptor: () => {},
  ksOrYearSlug: undefined,
});

export function ModalWrapper({
  children,
  isOpen,
  modalKey,
  initialDescriptor,
  ksOrYearSlug,
}: {
  children: React.ReactNode;
  isOpen: boolean;
  modalKey?: string;
  initialDescriptor?: PendingDescriptor;
  ksOrYearSlug?: string;
}) {
  const [isOpenLocal, setIsOpenLocal] = useState(isOpen);
  const [pendingDescriptor, setPendingDescriptor] = useState<PendingDescriptor>(
    () => initialDescriptor ?? null,
  );
  const isMountedRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const openDescriptor = ({ name, url, ...descriptor }: OpenDescriptorArgs) => {
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    track("additional_information_opened", {
      content_descriptor_id: descriptor.slug,
      content_descriptor_title: name,
      content_descriptor_type:
        descriptor.cdType === "content-descriptor"
          ? "content_descriptor"
          : "sub_content_descriptor",
      open_method: "click",
    });
    setPendingDescriptor(descriptor);
    setIsOpenLocal(true);
    window.history.replaceState(null, "", url);
  };

  const closeDescriptor = (baseUrl: string) => {
    const hash = window.location.hash;
    setIsOpenLocal(false);
    setPendingDescriptor(null);
    window.history.replaceState(null, "", `${baseUrl}${hash}`);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPendingDescriptor(initialDescriptor ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalKey]);

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return;
    }

    if (!isOpen) {
      const frame = requestAnimationFrame(() => setIsOpenLocal(false));
      return () => cancelAnimationFrame(frame);
    }

    // Two frames: reset to closed first so OakInformativeModal sees false→true and can animate.
    // This also handles switching directly between modal slugs while isOpen stays true.
    let innerFrame: number | undefined;
    const outerFrame = requestAnimationFrame(() => {
      setIsOpenLocal(false);
      innerFrame = requestAnimationFrame(() => setIsOpenLocal(true));
    });

    return () => {
      cancelAnimationFrame(outerFrame);
      if (innerFrame !== undefined) cancelAnimationFrame(innerFrame);
    };
  }, [isOpen, modalKey]);

  return (
    <ModalContext
      value={{
        isOpen: isOpenLocal,
        pendingDescriptor,
        openDescriptor,
        closeDescriptor,
        ksOrYearSlug,
        openerRef,
      }}
    >
      {children}
    </ModalContext>
  );
}

/** The descriptor card's "Additional information" link, if it's on the page. */
function descriptorLink(baseUrl: string, descriptor: PendingDescriptor) {
  if (!descriptor) return null;
  const href = `${baseUrl}/${descriptor.cdType}/${descriptor.slug}`;
  return (
    [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].find(
      (link) => link.getAttribute("href") === href,
    ) ?? null
  );
}

export default function Modal({
  baseUrl,
  children,
}: {
  baseUrl: string;
  children: React.ReactNode;
}) {
  const { isOpen, closeDescriptor, openerRef, pendingDescriptor } =
    useContext(ModalContext);
  const isServerMarkup = useIsServerMarkup();

  // A deep link has no opener for the dialog's focus trap to return focus to,
  // so focus the descriptor's own link, as if it had been clicked. The trap
  // records it when it activates, which is later: Oak's modal renders nothing
  // until it has mounted.
  useEffect(() => {
    if (!isOpen || openerRef?.current) return;
    descriptorLink(baseUrl, pendingDescriptor)?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A glossary term clicked in here opens in a centre modal, which replaces
  // this one; focus then returns to whatever opened this or, on a deep link,
  // the descriptor's own link on the page.
  const closeForGlossary = () => {
    const opener =
      openerRef?.current ?? descriptorLink(baseUrl, pendingDescriptor);
    closeDescriptor(baseUrl);
    return opener;
  };

  // Oak's modal portals its content, which it can't do on the server, so a
  // deep link's HTML would lack the descriptor and search engines couldn't
  // index it. Put it in the server markup, hidden, until the modal takes over.
  if (isServerMarkup) {
    return isOpen ? <OakBox hidden>{children}</OakBox> : null;
  }

  return (
    <OakInformativeModal
      isOpen={isOpen}
      onClose={() => closeDescriptor(baseUrl)}
      closeOnBackgroundClick={true}
      aria-labelledby={MODAL_TITLE_ID}
    >
      <TitleBar
        ref={markHeadingForAutofocus}
        $position={"absolute"}
        $top={"spacing-0"}
        $left={"spacing-0"}
        $right={"spacing-0"}
        $height={"spacing-56"}
        $alignItems={"center"}
        $pl={"spacing-16"}
        $pr={"spacing-56"}
        style={{ pointerEvents: "none" }}
      >
        <OakHeading
          id={MODAL_TITLE_ID}
          tag="h5"
          $font={["heading-6", "heading-5"]}
          $ma={"spacing-0"}
        >
          Additional information
        </OakHeading>
      </TitleBar>
      <GlossaryBeforeOpenContext value={closeForGlossary}>
        {children}
      </GlossaryBeforeOpenContext>
    </OakInformativeModal>
  );
}
