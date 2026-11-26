"use client";
import styled from "styled-components";
import {
  OakGrid,
  OakGridArea,
  OakFlex,
  OakHeading,
  OakHeadingProps,
  OakLink,
  OakMaxWidth,
  OakP,
  OakTagFunctional,
  OakUiRoleToken,
  parseColor,
} from "@oaknational/oak-components";

import { siteTitle } from "@/config/cms";
import { PUBLIC_CONSULTATION_URL } from "@/config/constants";

export type AlphaCalloutProps = {
  headingTag?: OakHeadingProps["tag"];
};

const StyledOakLink = styled(OakLink)<{ $color: OakUiRoleToken }>`
  &,
  &:hover,
  &:active,
  &:visited,
  &:visited:hover {
    color: ${(props) => parseColor(props.$color)};
  }

  /* stylelint-disable-next-line no-descending-specificity */
  &:active {
    outline-color: ${(props) => parseColor(props.$color)};
  }
`;

/**
 * The Digitised National Curriculum informative header that is displayed across all pages
 */
export default function AlphaCallout({ headingTag = "h2" }: AlphaCalloutProps) {
  return (
    <OakFlex $background={"bg-inverted"} $color={"text-inverted"}>
      <OakMaxWidth $pv={"spacing-20"}>
        <OakGrid $ph={["spacing-20", "spacing-40", "spacing-0"]}>
          <OakGridArea $colSpan={[12, 12, 8]}>
            <OakFlex
              $flexDirection={"column"}
              $gap={"spacing-12"}
              $maxWidth={"spacing-800"}
            >
              <OakHeading tag={headingTag} $font={["heading-6", "heading-5"]}>
                {siteTitle}
              </OakHeading>
              <OakP $font={"heading-light-7"}>
                This is a prototype of the digital national curriculum; the
                final version will look different as it develops further.
              </OakP>
              <OakP $font={"heading-light-7"}>
                We recommend viewing the curriculum content through this tool
                and providing feedback through our{" "}
                <StyledOakLink
                  href={PUBLIC_CONSULTATION_URL}
                  target="_blank"
                  rel="noreferrer"
                  $color="text-inverted"
                >
                  public consultation
                </StyledOakLink>
                .
              </OakP>
            </OakFlex>
            <OakFlex
              $mv={"spacing-12"}
              $borderColor={"border-neutral"}
              $bt={"border-solid-s"}
            />
            <OakFlex $gap={"spacing-16"} $alignItems={"center"}>
              <OakTagFunctional
                label={"Alpha"}
                $background={"bg-decorative1-main"}
                $color={"text-primary"}
              />
              <OakP $font={"body-2"}>
                Your feedback will help the DfE to improve it further. If you
                would like to take part, please{" "}
                <StyledOakLink
                  href="https://forms.cloud.microsoft/e/dsWbmAqTxp"
                  target="_blank"
                  rel="noreferrer"
                  $color="text-inverted"
                >
                  sign up for research
                </StyledOakLink>
                .
              </OakP>
            </OakFlex>
          </OakGridArea>
        </OakGrid>
      </OakMaxWidth>
    </OakFlex>
  );
}
