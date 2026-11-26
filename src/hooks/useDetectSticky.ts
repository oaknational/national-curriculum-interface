import { RefObject, useEffect, useState } from "react";

export default function useDetectSticky(ref: RefObject<HTMLElement | null>) {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const cachedRef = ref.current;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        if (entries[0]) {
          setIsSticky(entries[0].intersectionRatio < 1);
        }
      },
      { threshold: [1], rootMargin: "-1px 0px 0px 0px" },
    );

    if (cachedRef) {
      observer.observe(cachedRef);
    }

    return () => {
      if (cachedRef) {
        observer.unobserve(cachedRef);
      }
    };
  }, [ref]);

  return { isSticky };
}
