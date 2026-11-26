import {
  OakFlex,
  OakHeading,
  OakLI,
  OakP,
  OakUL,
} from "@oaknational/oak-components";

import SubjectRow from "./SubjectRow";

import type { Subject, SubSubject } from "@/schemas";
import { THE_SCIENCES_CONTENT_GUIDANCE } from "@/utils/curriculum-guidance";

export default function SciencesSection({
  subject,
  subsubjects,
}: {
  subject: Subject;
  subsubjects: SubSubject[];
}) {
  return (
    <OakFlex $flexDirection={"column"} $gap={"spacing-16"} $mt={"spacing-16"}>
      <OakFlex $flexDirection={"column"} $gap={"spacing-8"}>
        <OakHeading
          tag="h3"
          $font={"heading-6"}
          id="subject-selector-sciences-heading"
        >
          {subject.name}
        </OakHeading>
        <OakP $font={["body-2", "body-1"]} $color={"text-primary"}>
          {THE_SCIENCES_CONTENT_GUIDANCE}
        </OakP>
      </OakFlex>
      <OakUL
        $reset
        $display={"flex"}
        $flexDirection={"column"}
        $width={"100%"}
        $gap={["spacing-12", "spacing-16"]}
        aria-labelledby="subject-selector-sciences-heading"
      >
        {subsubjects.map((ss) => (
          <OakLI $listStyle={"none"} $width={"100%"} key={ss._id}>
            <SubjectRow subsubject={ss} />
          </OakLI>
        ))}
      </OakUL>
    </OakFlex>
  );
}
