import { useEffect } from "react";

export function useCloseOnWindowScroll({
  enabled,
  onClose,
  thresholdPx = 50,
}: {
  enabled: boolean;
  onClose: () => void;
  thresholdPx?: number;
}) {
  useEffect(() => {
    if (!enabled) return;

    const scrollYAtOpen = window.scrollY;

    function handleScroll() {
      if (Math.abs(window.scrollY - scrollYAtOpen) >= thresholdPx) {
        onClose();
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [enabled, onClose, thresholdPx]);
}
