import {
  markdownPage,
  markdownResponse,
  type MarkdownParams,
} from "@/markdown/pages";

// Like the website, regenerate with each deployment/data snapshot. Unlisted
// descriptor deep links are generated on first request from that same snapshot.
export const revalidate = false;
export const dynamicParams = true;
export { markdownStaticParams as generateStaticParams } from "@/markdown/pages";

export async function GET(
  _request: Request,
  { params }: { params: Promise<MarkdownParams> },
): Promise<Response> {
  return markdownResponse(await markdownPage(await params));
}
