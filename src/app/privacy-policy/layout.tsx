import type { Metadata } from "next";

import { pageMetadata, pageTitle } from "@/config/cms";

export const metadata: Metadata = pageMetadata(
  "/privacy-policy",
  pageTitle("Privacy notice"),
);

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
