import type { Metadata } from "next";

import { pageMetadata, pageTitle } from "@/config/cms";

export const metadata: Metadata = pageMetadata(
  "/accessibility",
  pageTitle("Accessibility statement"),
);

export default function AccessibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
