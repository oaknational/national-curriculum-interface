import type { Page, Response } from "@playwright/test";

export type NavigationResult = {
  response: Response | null;
  status: number | string;
  is404: boolean;
  isOk: boolean;
  isRedirect: boolean;
};

/**
 * Navigate to a URL and report its status, telling 404s apart from other failures.
 */
export async function navigateWithStatus(
  page: Page,
  url: string,
): Promise<NavigationResult> {
  const response = await page.goto(url);
  const status = response?.status() || 0;

  return {
    response,
    status,
    is404: status === 404,
    isOk: (response?.ok() ?? false) || (status >= 200 && status < 300),
    isRedirect: status >= 300 && status < 400,
  };
}
