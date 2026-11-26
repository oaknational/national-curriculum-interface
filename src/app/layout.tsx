import "dotenv/config";
import type { Metadata } from "next";
import { Lexend } from "next/font/google";

import "./globals.css";
import Providers from "./providers";

import { TopNavContainer } from "@/components/organisms/TopNav/TopNavContainer";
import MainWrapper from "@/components/templates/MainWrapper";
import { CookieConsentProvider } from "@/context/CookieConsent";
import { pageMetadata, pageTitle } from "@/config/cms";
import { getPublicBaseUrl } from "@/utils/public-base-url";

const lexend = Lexend({ subsets: ["latin"] });

export const metadata: Metadata = {
  ...pageMetadata("/", pageTitle("The draft national curriculum in England")),
  metadataBase: new URL(getPublicBaseUrl()),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // oak-components' global reset sets `scroll-behavior: smooth` on <html>;
    // this lets Next disable it during route transitions
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${lexend.className}`}>
        <Providers>
          <CookieConsentProvider>
            <MainWrapper topNav={<TopNavContainer />}>{children}</MainWrapper>
          </CookieConsentProvider>
        </Providers>
      </body>
    </html>
  );
}
