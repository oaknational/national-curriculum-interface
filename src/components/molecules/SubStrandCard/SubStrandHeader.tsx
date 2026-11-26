import { OakFlex, OakHeading } from "@oaknational/oak-components";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import ScienceDeliveryBanner from "@/components/molecules/ScienceDeliveryBanner";
import type { SubStrandWithDeliverySubjects } from "@/utils/data";

/** The sub-strand's name, description and delivery banner, then a divider. */
export function SubStrandHeader({
  subStrand,
}: {
  subStrand: SubStrandWithDeliverySubjects;
}) {
  return (
    <>
      <OakFlex $gap={["spacing-12", "spacing-16"]} $flexDirection={"column"}>
        <OakHeading tag="h4" $font={["heading-6", "heading-5"]}>
          {subStrand.name}
        </OakHeading>
        {subStrand.description && (
          <PortableTextStem
            $font={["body-2", "body-1"]}
            text={subStrand.description}
          />
        )}
        <ScienceDeliveryBanner
          deliverySubjectSlugs={subStrand.deliverySubjectSlugs}
          strandDeliverySubjectSlugs={subStrand.strandDeliverySubjectSlugs}
        />
      </OakFlex>
      <OakFlex
        $borderColor={"border-neutral-lighter"}
        $bt={"border-solid-m"}
        $mv={["spacing-24", "spacing-32"]}
      />
    </>
  );
}
