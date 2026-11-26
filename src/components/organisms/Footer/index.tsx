import { OakBox, OakFlex, OakMaxWidth } from "@oaknational/oak-components";

import FooterLicence from "./FooterLicence";
import FooterNavigation from "./FooterNavigation";

import CrownDigital from "@/assets/CrownDigital";
import GovernmentCrest from "@/assets/GovernmentCrest";

export function Footer() {
  return (
    <OakBox
      as="footer"
      $width="100%"
      $minHeight={["auto", "spacing-240"]}
      $background={"bg-neutral"}
      $bt="border-solid-xxxl"
      $borderColor="border-neutral-lighter"
      $pt="spacing-48"
      $pb="spacing-48"
      $ph="spacing-20"
    >
      <OakMaxWidth
        $flexDirection={["column", "row"]}
        $gap={["spacing-24", "spacing-32"]}
      >
        <OakFlex $flexDirection="column" $gap="spacing-32">
          <CrownDigital />
          <OakFlex $flexDirection="column" $gap="spacing-16">
            <FooterNavigation />
            <FooterLicence />
          </OakFlex>
        </OakFlex>
        <OakFlex
          data-testid="footer-content"
          $alignSelf={["center", "flex-end"]}
          $ml={["spacing-0", "auto"]}
          $mt={["spacing-24", "spacing-0"]}
          $flexShrink={0}
        >
          <GovernmentCrest />
        </OakFlex>
      </OakMaxWidth>
    </OakBox>
  );
}
