import { test, expect } from "@playwright/test";

const icons = [
  { path: "/favicon.ico", contentType: /^image\/x-icon\b/ },
  { path: "/icon.svg", contentType: /^image\/svg\+xml\b/ },
  { path: "/apple-icon.png", contentType: /^image\/png\b/ },
];

test.describe("Favicon", () => {
  for (const { path, contentType } of icons) {
    test(`serves ${path}`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toMatch(contentType);
    });
  }

  test("links each icon from the page head", async ({ page }) => {
    await page.goto("/");

    const paths = await page
      .locator('head link[rel="icon"], head link[rel="apple-touch-icon"]')
      .evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLLinkElement).href).pathname),
      );

    expect(paths.sort()).toEqual([
      "/apple-icon.png",
      "/favicon.ico",
      "/icon.svg",
    ]);
  });
});
