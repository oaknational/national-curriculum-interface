"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import { capturePageView } from "./pageview";
import { pageKey } from "./routeContext";

export function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPageKey = useRef<string | undefined>(undefined);
  const search = searchParams?.toString();
  const url = search ? `${pathname}?${search}` : pathname;

  useEffect(() => {
    const nextPageKey = pageKey(url);
    if (nextPageKey !== lastPageKey.current) {
      // Page properties are added by `before_send`.
      capturePageView();
      lastPageKey.current = nextPageKey;
    }
  }, [url]);

  return null;
}
