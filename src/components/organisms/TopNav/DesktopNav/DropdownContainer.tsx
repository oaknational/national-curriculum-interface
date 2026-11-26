import { ReactNode } from "react";
import { OakBox, OakMaxWidth } from "@oaknational/oak-components";

export function DropdownContainer({ children }: { children: ReactNode }) {
  return (
    <OakBox
      $background={"bg-primary"}
      $bt={"border-solid-m"}
      $bb={"border-solid-m"}
      $borderColor={"border-neutral-lighter"}
      $pb={"spacing-40"}
    >
      <OakMaxWidth>{children}</OakMaxWidth>
    </OakBox>
  );
}
