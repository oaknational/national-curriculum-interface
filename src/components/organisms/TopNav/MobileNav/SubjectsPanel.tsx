import {
  OakFlex,
  OakHeading,
  OakLI,
  OakP,
  OakUL,
} from "@oaknational/oak-components";
import { Fragment } from "react";

import { prepareSubjectSelectorData } from "@/utils/data";
import type { Subject, SubSubject } from "@/schemas";
import { SubjectLink } from "@/components/atoms/SubjectLink";
import { THE_SCIENCES_CONTENT_GUIDANCE } from "@/utils/curriculum-guidance";

type SubjectsPanelProps = {
  subjects: Subject[];
  subsubjects: SubSubject[];
  headingId: string;
};

export function SubjectsPanel({
  subjects,
  subsubjects,
  headingId,
}: SubjectsPanelProps) {
  const { nonScienceSubjects, sciencesSubject, sciencesSubsubjects } =
    prepareSubjectSelectorData(subjects, subsubjects);

  return (
    <OakFlex
      as="nav"
      aria-label="Subjects"
      $flexDirection="column"
      $mh={"spacing-40"}
      $mt="spacing-8"
    >
      <OakHeading id={headingId} tag="h2" $font="heading-6">
        Subjects
      </OakHeading>
      <OakUL
        $display="flex"
        $flexDirection="column"
        $reset
        $gap="spacing-24"
        $mt={"spacing-40"}
      >
        {nonScienceSubjects.map(({ parent, children }) => (
          <Fragment key={parent._id}>
            <OakLI $listStyle="none">
              <SubjectLink
                slug={parent.slug}
                name={parent.name}
                navigationArea="mobile_subjects_panel"
                showIcon={false}
              />
            </OakLI>
            {children.map((child) => (
              <OakLI key={child._id} $listStyle="none" $mt="spacing-0">
                <SubjectLink
                  slug={child.slug}
                  name={child.name}
                  navigationArea="mobile_subjects_panel"
                />
              </OakLI>
            ))}
          </Fragment>
        ))}
        {sciencesSubject && (
          <Fragment>
            <OakLI $listStyle="none">
              <OakHeading tag="h3" $font="heading-7" $mb="spacing-8">
                {sciencesSubject.name}
              </OakHeading>
              <OakP $font="body-3">{THE_SCIENCES_CONTENT_GUIDANCE}</OakP>
            </OakLI>
            {sciencesSubsubjects.map((sub) => (
              <OakLI key={sub._id} $listStyle="none" $mt="spacing-0">
                <SubjectLink
                  slug={sub.slug}
                  name={sub.name}
                  navigationArea="mobile_subjects_panel"
                />
              </OakLI>
            ))}
          </Fragment>
        )}
      </OakUL>
    </OakFlex>
  );
}
