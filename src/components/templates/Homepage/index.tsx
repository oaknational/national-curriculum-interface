"use client";

import type { Subject, SubSubject } from "@/schemas";
import HeaderPanel from "@/components/organisms/HeaderPanel";
import SubjectSelector from "@/components/organisms/SubjectSelector";
import Section from "@/components/atoms/Section";

type HomepageProps = {
  subsubjects: SubSubject[];
  subjects: Subject[];
};
export function Homepage({ subsubjects, subjects }: HomepageProps) {
  return (
    <>
      <HeaderPanel />

      <Section
        title="Select a subject"
        body="To view the national curriculum"
        headingId="subject-selector-heading"
      >
        <SubjectSelector subjects={subjects} subsubjects={subsubjects} />
      </Section>
    </>
  );
}
