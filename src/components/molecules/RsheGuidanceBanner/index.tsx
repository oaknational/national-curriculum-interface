"use client";
import styled from "styled-components";
import {
  OakBox,
  OakFlex,
  OakInlineBanner,
  OakSmallTertiaryInvertedButton,
} from "@oaknational/oak-components";

import { RSHE_GUIDANCE, RSHE_GUIDANCE_URL } from "@/utils/curriculum-guidance";

// Wraps the link beneath the text once they no longer fit side by side.
const BannerMessage = styled(OakBox)`
  flex: 1 1 18rem;

  /* Width from the design; no spacing token matches. */
  max-width: 725px;
`;

/**
 * Overrides Oak's `max-content` wrapper so the link can wrap on narrow screens,
 * and its left padding so the link aligns with the text when wrapped.
 */
const BannerCta = styled(OakBox)`
  min-width: 0;
  max-width: 100%;

  > div {
    width: auto;
  }

  a > div {
    padding-left: 0;
  }
`;

// Lets the message fill the banner without forcing it wider.
const Banner = styled(OakInlineBanner)`
  [data-testid="inline-banner-message"] {
    flex: 1 1 auto;
    min-width: 0;
  }
`;

/**
 * Points users at the statutory RSHE guidance. Call sites gate on
 * `isRsheSubject`, matching how `filterSlot` is handled.
 *
 * The link sits in the message rather than Oak's `cta` slot, which can't
 * shrink and overflowed on narrow screens.
 */
export default function RsheGuidanceBanner() {
  return (
    <Banner
      icon="info"
      isOpen
      message={
        <OakFlex
          $width={"100%"}
          $flexWrap={"wrap"}
          $justifyContent={"space-between"}
          $alignItems={"center"}
          $columnGap={"spacing-24"}
          $rowGap={"spacing-12"}
        >
          <BannerMessage $font={"body-2"}>{RSHE_GUIDANCE}</BannerMessage>
          <BannerCta>
            <OakSmallTertiaryInvertedButton
              element="a"
              href={RSHE_GUIDANCE_URL}
              target="_blank"
              rel="noreferrer"
              iconName="external"
              isTrailingIcon
              aria-label="Read the RSHE guidance (this will open in a new tab)"
            >
              Read the RSHE guidance
            </OakSmallTertiaryInvertedButton>
          </BannerCta>
        </OakFlex>
      }
    />
  );
}
