"use client";
import { OakBox } from "@oaknational/oak-components";

import NotFound from "../../templates/NotFound";

export default function DescriptorModalNotFound() {
  return (
    <OakBox
      $background={"bg-neutral"}
      $borderRadius={"border-radius-m"}
      $pa={["spacing-16", "spacing-32"]}
      $mh={["spacing-24", "spacing-64"]}
    >
      <NotFound variant="descriptor_modal" />
    </OakBox>
  );
}
