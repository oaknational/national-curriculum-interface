import styles from "./page.module.css";

import { getCurriculumNavigationData } from "@/utils/store-helpers";
import { Homepage } from "@/components/templates/Homepage";

export default async function Home() {
  const { subjects, subsubjects } = await getCurriculumNavigationData();

  return (
    <div className={styles.page}>
      <div data-id="test" className={styles.main}>
        <Homepage subsubjects={subsubjects} subjects={subjects} />
      </div>
    </div>
  );
}
