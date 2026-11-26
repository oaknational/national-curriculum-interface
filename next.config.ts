import { withPostHogConfig } from "@posthog/nextjs-config";
import type { NextConfig } from "next";

import { Category } from "./src/config/constants";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["@oaknational/oak-components"],
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="describedby", </markdown>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
      {
        source: "/subjects/:subjectSlug/:path*",
        headers: [
          {
            key: "Link",
            value:
              '</markdown/subjects/:subjectSlug/:path*>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/subjects/:subjectSlug",
        destination: `/subjects/:subjectSlug/${Category.BY_KEY_STAGE}/overview`,
        permanent: false,
      },
      {
        source: `/subjects/:subjectSlug/${Category.BY_KEY_STAGE}`,
        destination: `/subjects/:subjectSlug/${Category.BY_KEY_STAGE}/overview`,
        permanent: false,
      },
      {
        source: `/subjects/:subjectSlug/${Category.BY_STRAND}`,
        destination: `/subjects/:subjectSlug/${Category.BY_STRAND}/overview`,
        permanent: false,
      },
    ];
  },
};

const personalApiKey = process.env.POSTHOG_API_KEY;
const projectId = process.env.POSTHOG_PROJECT_ID;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

export default personalApiKey && projectId && host
  ? withPostHogConfig(nextConfig, {
      personalApiKey,
      projectId,
      host,
      sourcemaps: {
        enabled: true,
        deleteAfterUpload: true,
      },
    })
  : nextConfig;
