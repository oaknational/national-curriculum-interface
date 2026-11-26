import { RefObject, useEffect, useMemo, useRef } from "react";

/**
 * The element the URL's `#id` names, if it's on the page. An id can hold a
 * character the browser percent-encodes (RSHE's comma, for one).
 */
function hashTarget() {
  const hash = window.location.hash.slice(1);
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash));
  } catch {
    return document.getElementById(hash);
  }
}

/**
 * @param stackedHeaderOffset - `undefined` until the header has been measured.
 */
export default function useScrollToRef(
  deps: unknown[],
  scrollToRef: RefObject<HTMLElement | null>,
  stackedHeaderOffset: number | undefined,
) {
  const memoizedDeps = useMemo(
    () => {
      return deps;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo
    deps,
  );
  const isInitialRenderRef = useRef(true);
  const isHashScrollPendingRef = useRef(false);

  // Read, not reacted to: the header shrinks as its title sticks, which
  // happens mid-scroll, and must not pull the page back to the top.
  const stackedHeaderOffsetRef = useRef(0);
  useEffect(() => {
    stackedHeaderOffsetRef.current = stackedHeaderOffset ?? 0;
  }, [stackedHeaderOffset]);

  useEffect(() => {
    const isInitialRender = isInitialRenderRef.current;
    if (isInitialRender) {
      isInitialRenderRef.current = false;
      // A link to a section should land on it, not the top of the page.
      if (hashTarget()) {
        isHashScrollPendingRef.current = true;
        return;
      }
      window.scrollTo({
        left: 0,
        top: 0,
        behavior: "instant",
      });
    } else if (scrollToRef.current) {
      const offset = stackedHeaderOffsetRef.current;
      const scrollToBoundingBox = scrollToRef.current.getBoundingClientRect();
      const { scrollY } = window;
      if (scrollY > scrollToBoundingBox.top + offset) {
        window.scrollTo({
          left: 0,
          top: scrollToBoundingBox.top + scrollY - offset,
          behavior: "instant",
        });
      }
    }
  }, [isInitialRenderRef, scrollToRef, memoizedDeps]);

  // Scroll once the sticky header is measured, a frame later so the browser's
  // smooth jump doesn't add to ours.
  useEffect(() => {
    if (!isHashScrollPendingRef.current || stackedHeaderOffset === undefined) {
      return;
    }
    isHashScrollPendingRef.current = false;
    requestAnimationFrame(() =>
      hashTarget()?.scrollIntoView({ behavior: "instant" }),
    );
  }, [stackedHeaderOffset]);
}
