import { ReactNode } from "react";
import {
  OakBox,
  OakCombinedSpacingToken,
  OakHeading,
  OakUL,
} from "@oaknational/oak-components";

type DropdownPanelProps = {
  id: string;
  title: string;
  rowGap: OakCombinedSpacingToken;
  children: ReactNode;
  columnCount: number;
};

export function DropdownPanel({
  id,
  title,
  children,
  columnCount,
}: DropdownPanelProps) {
  return (
    <OakBox
      $maxWidth={"spacing-1360"}
      $ph={["spacing-20", "spacing-40", "spacing-0"]}
    >
      <OakHeading
        tag="h2"
        $font="heading-6"
        $color="text-primary"
        $mt="spacing-40"
        $mb="spacing-12"
      >
        {title}
      </OakHeading>
      <OakBox
        $bb={"border-solid-s"}
        $mb={"spacing-20"}
        $borderColor={"border-neutral-lighter"}
      />
      <OakUL
        $reset
        id={id}
        style={{
          columnCount,
        }}
      >
        {children}
      </OakUL>
    </OakBox>
  );
}
