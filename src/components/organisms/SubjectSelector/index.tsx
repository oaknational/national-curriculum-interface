import { OakFlex, OakLI, OakUL } from "@oaknational/oak-components";

import SubjectCard from "./SubjectCard";
import SubjectRow from "./SubjectRow";
import SciencesSection from "./SciencesSection";

import { prepareSubjectSelectorData } from "@/utils/data";
import type { Subject, SubSubject } from "@/schemas";

export type SubjectSelectorProps = {
  subjects: Subject[];
  subsubjects: SubSubject[];
};

/**
 * Renders a list of subjects and their subsubjects. The sciences subject is
 * treated as a special case and rendered as a separate labelled section at the bottom.
 */
export default function SubjectSelector({
  subjects,
  subsubjects,
}: SubjectSelectorProps) {
  const { nonScienceSubjects, sciencesSubject, sciencesSubsubjects } =
    prepareSubjectSelectorData(subjects, subsubjects);

  return (
    <OakFlex
      $flexDirection={"column"}
      $gap={"spacing-16"}
      $maxWidth={"spacing-640"}
      as="nav"
      aria-labelledby="subject-selector-heading"
    >
      <OakUL
        $reset
        $display={"flex"}
        $flexDirection={"column"}
        $width={"100%"}
        $gap={["spacing-12", "spacing-16"]}
      >
        {nonScienceSubjects.map(({ subject, parent, children }) => (
          <OakLI $listStyle={"none"} $width={"100%"} key={subject._id}>
            <OakFlex
              $flexDirection={"column"}
              $gap={["spacing-12", "spacing-16"]}
            >
              <SubjectCard subsubject={parent} />
              {children.length > 0 && (
                <OakUL
                  $reset
                  $display={"flex"}
                  $flexDirection={"column"}
                  $width={"100%"}
                  $gap={["spacing-12", "spacing-16"]}
                >
                  {children.map((child) => (
                    <OakLI $listStyle={"none"} $width={"100%"} key={child._id}>
                      <SubjectRow subsubject={child} />
                    </OakLI>
                  ))}
                </OakUL>
              )}
            </OakFlex>
          </OakLI>
        ))}
        {sciencesSubject && (
          <OakLI $listStyle={"none"} $width={"100%"} key={sciencesSubject._id}>
            <SciencesSection
              subject={sciencesSubject}
              subsubjects={sciencesSubsubjects}
            />
          </OakLI>
        )}
      </OakUL>
    </OakFlex>
  );
}
