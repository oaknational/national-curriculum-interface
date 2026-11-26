import { markdownIndex, markdownResponse } from "@/markdown/pages";

export const dynamic = "force-static";

export async function GET(): Promise<Response> {
  return markdownResponse(await markdownIndex());
}
