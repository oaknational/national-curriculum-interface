import { expect, test } from "@playwright/test";

import { routes } from "../helpers/navigation";
import { COMPUTING_SLUG } from "../fixtures/mock-data";

test.describe("Subject root routes", () => {
  test("redirects /subjects/:subject to /by-keystage/overview", async ({
    page,
  }) => {
    await page.goto(routes.subjectDetail(COMPUTING_SLUG));
    await expect(page).toHaveURL(
      new RegExp(`/subjects/${COMPUTING_SLUG}/by-keystage/overview`),
    );
  });
});
