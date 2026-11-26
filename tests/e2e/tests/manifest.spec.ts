import { test, expect } from "@playwright/test";

test("serves a web app manifest linked from the page head", async ({
  request,
  page,
}) => {
  const response = await request.get("/manifest.webmanifest", {
    maxRedirects: 0,
  });

  expect(response.status()).toBe(200);
  const manifest = await response.json();
  expect(manifest).toMatchObject({
    name: "The draft national curriculum in England",
    short_name: "Digital national curriculum",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d70b8",
  });
  await page.goto("/");
  await expect(page.locator('head link[rel="manifest"]')).toHaveAttribute(
    "href",
    "/manifest.webmanifest",
  );
});
