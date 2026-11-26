import type { Metadata } from "next";

import { pageMetadata, pageTitle } from "@/config/cms";

export const metadata: Metadata = pageMetadata(
  "/cookie-policy",
  pageTitle("Cookies policy"),
);

export default function CookiePolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
