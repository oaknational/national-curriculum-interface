import type { Metadata } from "next";

import { pageMetadata, pageTitle } from "@/config/cms";

export const metadata: Metadata = pageMetadata(
  "/terms-and-conditions",
  pageTitle("Terms and conditions"),
);

export default function TermsAndConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
