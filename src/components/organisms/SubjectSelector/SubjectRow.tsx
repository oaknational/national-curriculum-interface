import { OakFlex } from "@oaknational/oak-components";

import SubjectCard from "./SubjectCard";

import type { SubSubject } from "@/schemas";
import SubdirectoryIcon from "@/assets/SubdirectoryIcon";

export default function SubjectRow({ subsubject }: { subsubject: SubSubject }) {
  return (
    <OakFlex $gap={"spacing-8"}>
      <SubdirectoryIcon size={28} />
      <OakFlex $flexGrow={1}>
        <SubjectCard subsubject={subsubject} />
      </OakFlex>
    </OakFlex>
  );
}
