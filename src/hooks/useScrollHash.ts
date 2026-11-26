import { useEffect, useRef } from "react";

// Updates the URL hash without scrolling the page, then notifies useHash listeners.
function replaceHashAndNotify(id: string) {
  const hash = `#${id}`;
  if (window.location.hash === hash) return;
  history.replaceState(null, "", hash);
  window.dispatchEvent(new Event("hashchange"));
}

type UseScrollHashOptions = {
  enabled?: boolean;
};

// Sets the hash to the topmost visible section once scrolling stops, so
// nav-link scrolls don't flash through every section.
export function useScrollHash(
  ids: readonly string[],
  { enabled = true }: UseScrollHashOptions = {},
) {
  const pendingIdRef = useRef<string | null>(null);
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const intersectingRef = useRef(new Set<string>());

  useEffect(() => {
    const clearPending = () => {
      pendingIdRef.current = null;
      isScrollingRef.current = false;
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };

    if (!enabled) {
      clearPending();
      return clearPending;
    }

    const commitPending = () => {
      isScrollingRef.current = false;
      if (pendingIdRef.current) replaceHashAndNotify(pendingIdRef.current);
      pendingIdRef.current = null;
    };

    const onScroll = () => {
      isScrollingRef.current = true;
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(commitPending, 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingRef.current.add(entry.target.id);
          } else {
            intersectingRef.current.delete(entry.target.id);
          }
        }
        // Active section = topmost in page order that's in the trigger zone.
        // If no section is in the zone, leave the hash unchanged.
        const activeId =
          ids.find((id) => intersectingRef.current.has(id)) ?? null;
        if (!activeId) return;

        if (isScrollingRef.current) {
          pendingIdRef.current = activeId;
        } else {
          replaceHashAndNotify(activeId);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearPending();
    };
  }, [ids, enabled]);
}
