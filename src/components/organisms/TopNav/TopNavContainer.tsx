import { TopNav } from ".";

import { getCurriculumNavigationData } from "@/utils/store-helpers";

export async function TopNavContainer() {
  const { subjects, subsubjects } = await getCurriculumNavigationData();

  return <TopNav subjects={subjects} subsubjects={subsubjects} />;
}
