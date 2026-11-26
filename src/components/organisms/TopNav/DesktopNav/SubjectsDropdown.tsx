import {
  OakBox,
  OakFlex,
  OakHeading,
  OakLI,
  OakP,
  OakUL,
} from "@oaknational/oak-components";

import { DropdownPanel } from "./DropdownPanel";

import { SubjectLink } from "@/components/atoms/SubjectLink";
import { prepareSubjectSelectorData } from "@/utils/data";
import type { Subject, SubSubject } from "@/schemas";
import { THE_SCIENCES_CONTENT_GUIDANCE } from "@/utils/curriculum-guidance";

type SubjectsDropdownProps = {
  subjects: Subject[];
  subsubjects: SubSubject[];
};

export function SubjectsDropdown({
  subjects,
  subsubjects,
}: SubjectsDropdownProps) {
  const { nonScienceSubjects, sciencesSubject, sciencesSubsubjects } =
    prepareSubjectSelectorData(subjects, subsubjects);

  return (
    <DropdownPanel
      id="top-nav-subjects-menu"
      title="Subjects"
      rowGap="spacing-20"
      columnCount={3}
    >
      {nonScienceSubjects.map(({ parent, children }) => (
        <OakBox
          key={parent._id}
          as="li"
          style={{ breakInside: "avoid" }}
          $pt="spacing-20"
        >
          <SubjectLink
            slug={parent.slug}
            name={parent.name}
            navigationArea="browse_subjects_dropdown"
            showIcon={false}
          />

          {children.length > 0 && (
            <OakUL $reset>
              {children.map((child) => (
                <OakFlex as="li" key={child._id} $pt="spacing-20">
                  <SubjectLink
                    slug={child.slug}
                    name={child.name}
                    navigationArea="browse_subjects_dropdown"
                  />
                </OakFlex>
              ))}
            </OakUL>
          )}
        </OakBox>
      ))}
      {sciencesSubject && (
        <OakFlex
          as="li"
          $flexDirection="column"
          $gap="spacing-20"
          id="science-subjects-list-container"
          $pt="spacing-20"
          style={{ breakBefore: "column" }}
        >
          <OakBox>
            <OakHeading
              tag="h3"
              $font="heading-7"
              $mb={"spacing-8"}
              id="subjects-sciences-heading"
            >
              {sciencesSubject.name}
            </OakHeading>
            <OakP $font="body-3">{THE_SCIENCES_CONTENT_GUIDANCE}</OakP>
          </OakBox>
          <OakUL
            $reset
            $display="flex"
            $flexDirection="column"
            $gap="spacing-20"
            aria-labelledby="subjects-sciences-heading"
          >
            {sciencesSubsubjects.map((sub) => (
              <OakLI $listStyle="none" key={sub._id}>
                <SubjectLink
                  slug={sub.slug}
                  name={sub.name}
                  navigationArea="browse_subjects_dropdown"
                />
              </OakLI>
            ))}
          </OakUL>
        </OakFlex>
      )}
    </DropdownPanel>
  );
}
