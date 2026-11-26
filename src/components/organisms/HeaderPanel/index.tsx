"use client";

// oak-components create React context at module load, so this cannot be a
// server component even though it renders no interactive markup itself.
import {
  OakBox,
  OakFlex,
  OakGrid,
  OakGridArea,
  OakHeading,
  OakLink,
  OakMaxWidth,
  OakP,
} from "@oaknational/oak-components";

import { GOV_PUBLIC_CONSULTATION_URL } from "@/config/constants";

/**
 * A homepage panel to display the publishing metadata of the National Curriculum and introductory content.
 */
export default function HeaderPanel() {
  return (
    <OakBox $background={"bg-neutral"}>
      <OakMaxWidth>
        <OakGrid>
          <OakGridArea $colSpan={[12, 12, 8]}>
            <OakFlex
              $flexDirection={"column"}
              $pv={["spacing-40", "spacing-64"]}
              $ph={["spacing-20", "spacing-40", "spacing-0"]}
              $maxWidth={"spacing-800"}
            >
              <OakFlex $gap={"spacing-32"} $flexDirection={"column"}>
                <OakHeading tag="h1" $font={["heading-3", "heading-2"]}>
                  The draft national curriculum in England
                </OakHeading>

                <OakFlex $flexDirection={"column"} $gap={"spacing-8"}>
                  <OakP $font={["body-2", "body-1"]}>
                    {"From: "}
                    <OakLink
                      href="https://www.gov.uk/government/organisations/department-for-education/about"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Department for Education
                    </OakLink>
                  </OakP>
                  <OakP $font={["body-2", "body-1"]}>
                    Published: 30th November 2026
                  </OakP>
                </OakFlex>
              </OakFlex>

              <OakFlex
                $flexDirection={"column"}
                $borderColor={"text-inverted"}
                $bt={"border-solid-m"}
                $mt={["spacing-32", "spacing-48"]}
                $gap={["spacing-32", "spacing-48"]}
              >
                <OakFlex
                  $flexDirection={"column"}
                  $gap={"spacing-16"}
                  $mt={["spacing-32", "spacing-48"]}
                >
                  <OakP $font={["body-2", "body-1"]}>
                    The subject programmes of study that are part of the
                    national curriculum can be found below.
                  </OakP>
                  <OakP $font={["body-2", "body-1"]}>
                    View the{" "}
                    <OakLink
                      href={GOV_PUBLIC_CONSULTATION_URL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      national curriculum framework
                    </OakLink>{" "}
                    that sits above the programmes of study, including the aims,
                    overarching structure of the programmes of study and other
                    requirements.
                  </OakP>
                  <OakP $font={["body-2", "body-1"]}>
                    As this is a prototype, some features that we expect the
                    final version to have are not yet featured in this tool.
                  </OakP>
                </OakFlex>
              </OakFlex>
            </OakFlex>
          </OakGridArea>
        </OakGrid>
      </OakMaxWidth>
    </OakBox>
  );
}
