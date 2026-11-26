"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { MathHtmlMap } from "@/utils/portableText";

/** Server-rendered MathJax HTML for the subject, read by `<PortableTextStem>`. */
export const MathHtmlContext = createContext<MathHtmlMap>({});

export function MathHtmlProvider({
  value,
  children,
}: {
  value: MathHtmlMap;
  children: ReactNode;
}) {
  return <MathHtmlContext value={value}>{children}</MathHtmlContext>;
}

export function useMathHtml(): MathHtmlMap {
  return useContext(MathHtmlContext);
}
