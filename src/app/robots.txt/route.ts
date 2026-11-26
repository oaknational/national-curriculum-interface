import { getPublicBaseUrl } from "@/utils/public-base-url";

// Cache the plain-text response at build time. The metadata robots generator
// cannot emit the custom Content-Signal directive.
export const dynamic = "force-static";

export function GET(): Response {
  const baseUrl = getPublicBaseUrl();

  const sitemapUrl = new URL("/sitemap.xml", baseUrl).href;
  const policy = [
    "User-agent: *",
    "Allow: /",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "",
    `Sitemap: ${sitemapUrl}`,
    "",
  ].join("\n");

  return new Response(policy, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
