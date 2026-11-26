import { OakFlex, OakLink, OakP } from "@oaknational/oak-components";

import OGL from "@/assets/OGL";

export default function FooterLicence() {
  return (
    <OakFlex $flexDirection="column" $gap="spacing-16" $maxWidth="spacing-800">
      <OGL />
      <OakP $font="body-1">
        All content is available under the{" "}
        <OakLink href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">
          Open Government Licence v3.0
        </OakLink>
        {", "}
        except where otherwise stated
      </OakP>
      <OakP $font="body-1">
        <OakLink href="https://www.thenational.academy/">
          Oak National Academy
        </OakLink>{" "}
        have supported the DfE with the creation of this tool to enable teachers
        to navigate the national curriculum.
      </OakP>
    </OakFlex>
  );
}
