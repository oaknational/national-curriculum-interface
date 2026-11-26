import { type RefObject, useEffect, useRef } from "react";

import { FADE_WIDTH_PX } from "./styles";

import useIsServerMarkup from "@/hooks/useIsServerMarkup";

/**
 * Centres the current tab if it's outside the row or under a fade. Also
 * inlined as a pre-hydration script, so it must stay self-contained: no
 * imports, closures or helpers.
 */
function revealCurrentTab(
  row: HTMLElement | null,
  fadeWidth: number,
  behavior: ScrollBehavior,
) {
  const tab = row && row.querySelector<HTMLElement>('[aria-current="page"]');
  if (!row || !tab) return;
  const maxScrollLeft = row.scrollWidth - row.clientWidth;
  if (maxScrollLeft <= 0) return;

  // Fades only show at an end with more tabs beyond it (see SubjectTabBar).
  const leftInset = row.scrollLeft > 1 ? fadeWidth : 0;
  const rightInset = maxScrollLeft - row.scrollLeft > 1 ? fadeWidth : 0;
  const rowBox = row.getBoundingClientRect();
  const tabBox = tab.getBoundingClientRect();
  const inView =
    tabBox.left >= rowBox.left + leftInset &&
    tabBox.right <= rowBox.right - rightInset;
  if (inView) return;

  const tabOffset = tabBox.left - rowBox.left;
  const centredLeft =
    row.scrollLeft + tabOffset - (rowBox.width - tabBox.width) / 2;
  row.scrollTo({ left: centredLeft, behavior });
}

/**
 * Jumps to the current tab on landing; glides to one picked later unless
 * reduced motion is preferred.
 */
export function useRevealCurrentTab(
  rowRef: RefObject<HTMLElement | null>,
  selectedHref: string | undefined,
) {
  const revealedHrefRef = useRef(selectedHref);
  useEffect(() => {
    const isNewPick = revealedHrefRef.current !== selectedHref;
    revealedHrefRef.current = selectedHref;
    const glide =
      isNewPick &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    revealCurrentTab(
      rowRef.current,
      FADE_WIDTH_PX,
      glide ? "smooth" : "instant",
    );
  }, [rowRef, selectedHref]);
}

const REVEAL_CURRENT_TAB_SOURCE = String(revealCurrentTab);

/**
 * Runs revealCurrentTab as the server markup is parsed, so a deep link doesn't
 * jump once hydrated. Client renders leave it out; useRevealCurrentTab covers
 * those.
 */
export function PreHydrationReveal({ rowId }: { rowId: string }) {
  const isServerMarkup = useIsServerMarkup();
  if (!isServerMarkup) return null;

  return (
    <script
      // Server and client builds stringify the function differently.
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `(${REVEAL_CURRENT_TAB_SOURCE})(document.getElementById(${JSON.stringify(rowId)}),${FADE_WIDTH_PX},"instant")`,
      }}
    />
  );
}
