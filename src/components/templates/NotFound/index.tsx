"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakMaxWidth,
} from "@oaknational/oak-components";
import { useEffect } from "react";

import { track } from "@/analytics/track";
import PortableTextDefault from "@/components/atoms/PortableTextDefault";
import { cmsNotFoundPage } from "@/config/cms";

/** 404 page for unknown routes and `notFound()`. Also used in the descriptor modal. */
export default function NotFound({
  variant = "page",
}: {
  variant?: "page" | "descriptor_modal";
}) {
  useEffect(() => {
    track("not_found_viewed", { not_found_variant: variant });
  }, [variant]);

  return (
    <OakBox>
      <OakMaxWidth>
        <OakFlex
          $flexDirection={"column"}
          $maxWidth={"spacing-640"}
          $gap={"spacing-16"}
          $ph={"spacing-24"}
          $pv={"spacing-80"}
        >
          <OakHeading tag="h1" $font={"heading-1"}>
            {cmsNotFoundPage.title}
          </OakHeading>
          <OakHeading tag="h2" $font={"heading-4"} $mb={"spacing-16"}>
            {cmsNotFoundPage.subtitle}
          </OakHeading>
          <OakFlex $flexDirection={"column"} $gap={"spacing-16"}>
            {cmsNotFoundPage.portableText.map((content, i) => {
              return (
                <PortableTextDefault key={i} $font="body-1" value={content} />
              );
            })}
          </OakFlex>
        </OakFlex>
      </OakMaxWidth>
    </OakBox>
  );
}
