#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target_dir="${1:-$PWD}"

cd "$target_dir"

if ! command -v bun >/dev/null 2>&1; then
  echo "bun is required; run 01-bootstrap.sh first" >&2
  exit 1
fi

for file in package.json vite.config.ts; do
  if [[ ! -f "$file" ]]; then
    echo "Missing $file; run 01-bootstrap.sh and 03-tailwind.sh first" >&2
    exit 1
  fi
done

if [[ ! -f .storybook/main.ts ]]; then
  bunx storybook@latest init --type react --builder vite --package-manager bun --no-dev --no-features --yes --disable-telemetry
fi

if ! grep -q '@storybook/addon-vitest' .storybook/main.ts; then
  bunx storybook@latest add @storybook/addon-vitest --package-manager bun --yes --disable-telemetry
fi

if ! grep -q '@storybook/addon-a11y' .storybook/main.ts; then
  bunx storybook@latest add @storybook/addon-a11y --package-manager bun --yes --disable-telemetry
fi

bun "$script_dir/../lib/clean-storybook-vite-config.ts" vite.config.ts

rm -rf src/stories debug-storybook.log storybook-static

bun run lint
bun run build
bun run build-storybook

rm -rf dist storybook-static debug-storybook.log
