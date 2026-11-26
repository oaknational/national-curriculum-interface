import {
  OakBox,
  OakFlex,
  OakHeading,
  OakMaxWidth,
  OakP,
  OakUiRoleToken,
} from "@oaknational/oak-components";

type SectionProps = {
  $background?: OakUiRoleToken;
  children: React.ReactNode;
  title: string;
  body: string;
  headingId?: string;
};

/**
 * A Section component that provides consistent styling and layout for different sections of the homepage.
 */
export default function Section({
  $background,
  title,
  body,
  children,
  headingId,
}: SectionProps) {
  return (
    <OakBox $background={$background}>
      <OakMaxWidth>
        <OakFlex
          $flexDirection={"column"}
          $pv={["spacing-40", "spacing-80"]}
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
        >
          <OakHeading
            tag="h2"
            $font={["heading-5", "heading-4"]}
            $mb={["spacing-12", "spacing-16"]}
            id={headingId}
          >
            {title}
          </OakHeading>
          <OakP $font={["body-2", "body-1"]} $mb={["spacing-24", "spacing-40"]}>
            {body}
          </OakP>
          {children}
        </OakFlex>
      </OakMaxWidth>
    </OakBox>
  );
}
