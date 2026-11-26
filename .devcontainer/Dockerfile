# Node 24.22.3 on both amd64 and arm64.
FROM mcr.microsoft.com/devcontainers/typescript-node:24@sha256:d757292f5050d7b10bae4e0df80da615db98a68b6fdc412558caf24087452fd6

# Keep this version in sync with packageManager in package.json.
RUN npm install -g pnpm@11.29.0

# Block npm so we can only use pnpm
RUN printf '#!/bin/sh\necho "‼️ Error: This project uses \"pnpm\", use that instead" >&2\nexit 1\n' > /usr/local/bin/npm && chmod +x /usr/local/bin/npm
