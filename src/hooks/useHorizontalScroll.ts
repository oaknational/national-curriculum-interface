import { RefObject, useEffect, useState } from "react";

type HorizontalScroll = {
  // The content is wider than the element, so it can scroll sideways.
  overflows: boolean;
  // How far it has scrolled: 0 at the left edge, 1 at the right.
  progress: number;
  // There is more content off that side.
  canScrollLeft: boolean;
  canScrollRight: boolean;
};

const NO_SCROLL: HorizontalScroll = {
  overflows: false,
  progress: 0,
  canScrollLeft: false,
  canScrollRight: false,
};

// Within this of an edge counts as at it: high-density screens can stop a
// fraction of a pixel short.
const EDGE_TOLERANCE_PX = 1;

/**
 * Tracks an element's horizontal scroll, for drawing a custom scroll bar.
 * Re-measures on scroll and whenever the element or its content resizes.
 */
export default function useHorizontalScroll(
  ref: RefObject<HTMLElement | null>,
): HorizontalScroll {
  const [scroll, setScroll] = useState<HorizontalScroll>(NO_SCROLL);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => {
      const maxScroll = element.scrollWidth - element.clientWidth;
      const { scrollLeft } = element;
      const next =
        maxScroll > 0
          ? {
              overflows: true,
              progress: Math.min(Math.max(scrollLeft / maxScroll, 0), 1),
              canScrollLeft: scrollLeft > EDGE_TOLERANCE_PX,
              canScrollRight: maxScroll - scrollLeft > EDGE_TOLERANCE_PX,
            }
          : NO_SCROLL;
      // Scroll fires every frame; skip re-renders that change nothing.
      setScroll((current) =>
        current.overflows === next.overflows &&
        current.progress === next.progress &&
        current.canScrollLeft === next.canScrollLeft &&
        current.canScrollRight === next.canScrollRight
          ? current
          : next,
      );
    };

    measure();
    element.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.firstElementChild) {
      observer.observe(element.firstElementChild);
    }

    return () => {
      element.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [ref]);

  return scroll;
}
