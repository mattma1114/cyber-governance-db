#!/bin/sh
set -eu
pnpm exec vite build
pnpm exec esbuild cloudflare/pages-worker.ts --bundle --format=esm --platform=browser --outfile=dist/public/_worker.js
cp cloudflare/_routes.json dist/public/
node cloudflare/build-assets.mjs
