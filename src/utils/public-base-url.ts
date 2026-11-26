/** Resolve canonical public links consistently in local and Vercel builds. */
export function getPublicBaseUrl(): string {
  const productionHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (productionHost ? `https://${productionHost}` : undefined);

  if (!baseUrl) {
    throw new Error(
      "Set NEXT_PUBLIC_BASE_URL or VERCEL_PROJECT_PRODUCTION_URL to generate public URLs",
    );
  }

  return new URL(baseUrl).origin;
}
