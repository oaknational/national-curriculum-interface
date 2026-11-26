"use client";
import { ReactNode, useEffect, useRef, useState } from "react";
import { OakBox, OakCookieConsent, OakFlex } from "@oaknational/oak-components";
import styled, { createGlobalStyle } from "styled-components";

import AlphaCallout from "@/components/atoms/AlphaCallout";
import SkipLink from "@/components/atoms/SkipLink/SkipLink";
import { Footer } from "@/components/organisms/Footer";

const CookieBanner = styled(OakBox).withConfig({
  componentId: "cookie-banner-wrapper",
})`
  > * {
    pointer-events: auto;
  }
`;

const ModalOffsets = createGlobalStyle<{ $bannerOffset: number }>`
  [role="dialog"][aria-labelledby="additional-information-title"],
  [role="dialog"]:has(#cookie-settings-form) {
    top: ${({ $bannerOffset }) => $bannerOffset}px;
  }
`;

type MainWrapperProps = {
  children: ReactNode;
  topNav: ReactNode;
};

export default function MainWrapper({ children, topNav }: MainWrapperProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [bannerOffset, setBannerOffset] = useState(0);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;

    const updateOffset = () =>
      setBannerOffset(Math.max(0, banner.getBoundingClientRect().bottom));
    const observer = new ResizeObserver(updateOffset);
    observer.observe(banner);
    window.addEventListener("scroll", updateOffset, { passive: true });
    updateOffset();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateOffset);
    };
  }, []);

  return (
    <OakFlex $flexDirection="column" $minHeight="100vh">
      <ModalOffsets $bannerOffset={bannerOffset} />
      <CookieBanner
        ref={bannerRef}
        id="cookie-banner"
        $position="relative"
        $zIndex={301}
      >
        <OakCookieConsent policyURL="/cookie-policy" />
      </CookieBanner>
      <OakBox as="header" $position="relative">
        <OakBox
          $zIndex="modal-dialog"
          $position="absolute"
          $ml="spacing-20"
          style={{ top: "calc(100% + 16px)" }}
        >
          <SkipLink href="#main-content">Skip to content</SkipLink>
        </OakBox>
        <AlphaCallout />
        {topNav}
      </OakBox>
      <OakFlex
        as="main"
        id="main-content"
        $flexDirection="column"
        $flexGrow={1}
      >
        {children}
      </OakFlex>
      <Footer />
    </OakFlex>
  );
}
