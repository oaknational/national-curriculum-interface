"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakMaxWidth,
  useMediaQuery,
} from "@oaknational/oak-components";
import {
  ReactNode,
  RefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

import ProseText from "@/components/atoms/ProseText";
import { SideMenuNav } from "@/components/organisms/SideMenuNav";
import { StackedHeaderOffsetContext } from "@/context/StackedHeaderOffset";
import { ModalContext } from "@/components/molecules/Modal";
import useHash from "@/hooks/useHash";
import { useScrollHash } from "@/hooks/useScrollHash";
import { Category } from "@/config/constants";
import { SideMenuNavForStrands } from "@/components/organisms/SideMenuNav/SideMenuNavForStrands";

export type SideMenuItem = {
  id: string;
  text: string;
  href: string;
};

/**
 * Menu hrefs are written as `#<id>`, and an id can hold a character the
 * browser percent-encodes (RSHE's comma, for one). Decode before matching.
 */
function idFromHref(href: string): string {
  const [, hash = ""] = href.split("#");
  try {
    return decodeURIComponent(hash);
  } catch {
    return hash;
  }
}

export type SideNavLayoutProps = (
  | {
      category: typeof Category.BY_KEY_STAGE;
      menus: {
        title: SideMenuItem;
        menuItems: SideMenuItem[];
      }[];
    }
  | {
      category?: typeof Category.BY_STRAND;
      menus: {
        title: string;
        menuItems: SideMenuItem[];
      }[];
    }
) & {
  title?: string;
  description?: string;
  filterSlot?: ReactNode;
  bannerSlot?: ReactNode;
  belowDescriptionSlot?: ReactNode;
  viewBySwitcher?: ReactNode;
  children: ReactNode;
};
export default function SideNavLayout(props: SideNavLayoutProps) {
  const {
    title,
    description,
    filterSlot,
    bannerSlot,
    belowDescriptionSlot,
    viewBySwitcher,
    children,
  } = props;
  const { isOpen: isModalOpen } = useContext(ModalContext);
  const selected = useHash();
  const stackedHeaderOffset = useContext(StackedHeaderOffsetContext);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("mobile");
  // A bare title gets more room above the menu; the banner has its own margin.
  const hasSlotAboveMenu = Boolean(belowDescriptionSlot || filterSlot);
  const menuMarginTop =
    title && !description && !hasSlotAboveMenu
      ? "spacing-56"
      : bannerSlot && !title && !hasSlotAboveMenu
        ? "spacing-0"
        : "spacing-40";

  const ids = useMemo(
    () =>
      props.category === Category.BY_KEY_STAGE
        ? props.menus.flatMap((menu) => [
            menu.title.id,
            ...menu.menuItems.map((item) => item.id),
          ])
        : props.menus.flatMap((menu) => menu.menuItems.map((item) => item.id)),
    [props.menus, props.category],
  );
  const titleIds = useMemo(
    () =>
      props.category === Category.BY_KEY_STAGE
        ? props.menus.map((menu) => menu.title.id)
        : [],
    [props.menus, props.category],
  );
  useScrollHash(ids, { enabled: !isModalOpen });

  useEffect(() => {
    if (!selected || !navContainerRef.current) return;

    const selectedEl = navContainerRef.current.querySelector<HTMLElement>(
      '[aria-current="true"]',
    );

    if (selectedEl) {
      selectedEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selected]);

  /**
   * After an in-page link, focus the section's first interactive element, not
   * the menu. Listens for clicks, not hash changes, because `useScrollHash`
   * rewrites the hash on scroll.
   */
  useEffect(() => {
    const container = navContainerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const focusChosenSection = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;

      const id = idFromHref(link.getAttribute("href") ?? "");
      // Ignore the view-by switcher and anything else that leaves the page.
      if (!ids.includes(id)) return;

      const section = document.getElementById(id);
      if (!section) return;

      /*
       * A strand title's id marks only the strand's heading; its content sits
       * in the substrands that follow. So a section runs from its element up
       * to the next one at the same level: the next title for a title, the
       * next menu item otherwise.
       */
      const endId = titleIds.includes(id)
        ? titleIds[titleIds.indexOf(id) + 1]
        : ids[ids.indexOf(id) + 1];
      const end = endId ? document.getElementById(endId) : null;
      const follows = (a: Node, b: Node) =>
        Boolean(
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING,
        );

      const nextInteractive = Array.from(
        content.querySelectorAll<HTMLElement>(
          "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])",
        ),
      ).find((el) => follows(section, el) && (!end || follows(el, end)));
      const heading = section.querySelector<HTMLElement>(
        "h1, h2, h3, h4, h5, h6",
      );
      const focusTarget = nextInteractive ?? heading;
      if (!focusTarget) return;
      if (!nextInteractive) focusTarget.tabIndex = -1;

      // Native fragment navigation runs after this click handler and can clear
      // focus, so wait until it has completed before moving to the control.
      window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 0);
    };

    container.addEventListener("click", focusChosenSection);
    return () => container.removeEventListener("click", focusChosenSection);
  }, [ids, titleIds]);
  return (
    <OakFlex $background={"bg-primary"}>
      <OakMaxWidth>
        <OakFlex
          $flexDirection={"column"}
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
          $pt={
            title || bannerSlot ? ["spacing-32", "spacing-64"] : "spacing-24"
          }
          $pb={["spacing-32", "spacing-64"]}
        >
          {/* Shrinks to fit the menu and content, so the banner ends with them. */}
          <OakFlex
            $flexDirection={"column"}
            $width={bannerSlot ? ["100%", "fit-content"] : "100%"}
            $maxWidth={"100%"}
          >
            {bannerSlot && (
              // Fills the column without widening it.
              <OakBox $mb={"spacing-32"} style={{ width: 0, minWidth: "100%" }}>
                {bannerSlot}
              </OakBox>
            )}
            {title && (
              <OakFlex
                $flexDirection={"column"}
                $gap={"spacing-12"}
                $maxWidth={"spacing-800"}
              >
                <OakHeading tag="h2" $font={["heading-4", "heading-3"]}>
                  {title}
                </OakHeading>
                {description && <ProseText text={description} />}
              </OakFlex>
            )}
            <OakFlex $flexDirection={"column"}>
              {/* The below-description slot sits above the filters, except on
                mobile, where it drops below them. */}
              {(belowDescriptionSlot || filterSlot) && (
                <OakFlex
                  $flexDirection={["column-reverse", "column"]}
                  $gap={"spacing-32"}
                  $pt={
                    belowDescriptionSlot
                      ? ["spacing-20", "spacing-32"]
                      : "spacing-20"
                  }
                >
                  {belowDescriptionSlot && (
                    <OakBox $maxWidth={"spacing-800"}>
                      {belowDescriptionSlot}
                    </OakBox>
                  )}
                  {filterSlot && (
                    <OakFlex $maxWidth={"spacing-960"}>{filterSlot}</OakFlex>
                  )}
                </OakFlex>
              )}
              <OakFlex
                $mt={menuMarginTop}
                $gap={["spacing-40", "spacing-16"]}
                $flexDirection={["column", "row", "row"]}
              >
                <OakFlex $flexDirection={"column"} $flexShrink={0}>
                  <OakFlex
                    ref={navContainerRef as RefObject<HTMLDivElement>}
                    $position={"sticky"}
                    $flexDirection={"column"}
                    $overflowY={[undefined, "auto"]}
                    style={{
                      top: stackedHeaderOffset + 56,
                      maxHeight: isMobile
                        ? "100%"
                        : `calc(100vh - ${stackedHeaderOffset + 56}px)`,
                      /*
                       * Room on every side for the links' focus ring, which is
                       * drawn outside their box and would otherwise be clipped
                       * by this scrolling container — the top ring on the first
                       * link, the bottom one on the last.
                       */
                      padding: isMobile ? "0" : "5px",
                    }}
                  >
                    {props.category === Category.BY_KEY_STAGE ? (
                      <SideMenuNavForStrands
                        menus={props.menus}
                        selected={selected}
                      />
                    ) : (
                      <OakFlex $flexDirection={"column"} $gap={"spacing-24"}>
                        {props.menus.map((menu) => (
                          <SideMenuNav
                            key={menu.title}
                            title={menu.title}
                            menuItems={menu.menuItems}
                            selected={selected}
                          />
                        ))}
                      </OakFlex>
                    )}
                    {viewBySwitcher && (
                      <>
                        <OakBox
                          $bt="border-solid-m"
                          $borderColor="border-neutral-lighter"
                          $mv="spacing-24"
                        />
                        {viewBySwitcher}
                      </>
                    )}
                  </OakFlex>
                </OakFlex>
                <OakFlex
                  ref={contentRef as RefObject<HTMLDivElement>}
                  $flexGrow={1}
                >
                  {children}
                </OakFlex>
              </OakFlex>
            </OakFlex>
          </OakFlex>
        </OakFlex>
      </OakMaxWidth>
    </OakFlex>
  );
}
