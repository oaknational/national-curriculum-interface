"use client";

import { createContext, type ReactNode } from "react";

export const StackedHeaderOffsetContext = createContext<number>(0);

export function StackedHeaderOffsetProvider({
  value,
  children,
}: {
  value: number;
  children: ReactNode;
}) {
  return (
    <StackedHeaderOffsetContext value={value}>
      {children}
    </StackedHeaderOffsetContext>
  );
}
