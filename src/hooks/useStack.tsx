/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";

/**
 * Top offset of each element in a sticky stack, updated on resize.
 */

export default function useStack(
  refs: React.RefObject<HTMLDivElement | null>[],
) {
  const [sizes, setSizes] = useState<(number | undefined)[]>([]);

  useEffect(() => {
    const mutationObservers: MutationObserver[] = [];

    function run() {
      const out: (undefined | number)[] = [];
      mutationObservers.forEach((o) => o.disconnect());
      mutationObservers.length = 0;
      let height = 0;
      for (const ref of refs) {
        const el = ref.current;
        if (el) {
          out.push(height);
          height += el.getBoundingClientRect().height;
          const observer = new MutationObserver(() => {
            run();
          });
          observer.observe(el, {
            attributes: true,
            childList: true,
            subtree: true,
            characterData: true,
          });
          mutationObservers.push(observer);
        } else {
          out.push(undefined);
        }
      }
      setSizes((previous) =>
        previous.length === out.length &&
        previous.every((size, index) => size === out[index])
          ? previous
          : out,
      );
    }
    run();

    window.addEventListener("resize", run);

    return () => {
      window.removeEventListener("resize", run);
      mutationObservers.forEach((o) => o.disconnect());
    };
  }, refs);
  return sizes;
}
