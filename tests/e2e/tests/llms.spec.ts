import { test, expect } from "@playwright/test";

test("advertises the agent guide in the homepage Link header", async ({
  request,
}) => {
  const response = await request.get("/", { maxRedirects: 0 });

  expect(response.status()).toBe(200);
  expect(response.headers()["link"]).toContain(
    '</llms.txt>; rel="describedby"',
  );
});

test("serves a plain-text agent guide whose links resolve without redirects", async ({
  request,
}) => {
  const response = await request.get("/llms.txt", { maxRedirects: 0 });

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain\b/);
  const guide = await response.text();
  expect(guide).toMatch(/^# Digital national curriculum\n/);
  const links = [...guide.matchAll(/\[[^\]]+\]\((\/[^)\s]*)\)/g)].map(
    (match) => match[1]!,
  );
  expect(links).toEqual(
    expect.arrayContaining(["/", "/sitemap.xml", "/robots.txt"]),
  );

  for (const link of links) {
    const target = await request.get(link, { maxRedirects: 0 });
    expect(target.status(), link).toBe(200);
  }
});
