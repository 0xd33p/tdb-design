#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target_dir="${1:-$PWD}"

cd "$target_dir"

if ! command -v bun >/dev/null 2>&1; then
  echo "bun is required; run 01-bootstrap.sh first" >&2
  exit 1
fi

for file in vite.config.ts src/index.css tsconfig.json tsconfig.app.json; do
  if [[ ! -f "$file" ]]; then
    echo "Missing $file; run 01-bootstrap.sh first" >&2
    exit 1
  fi
done

bun add -d tailwindcss @tailwindcss/vite
bun "$script_dir/../lib/patch-vite-config.ts" vite.config.ts
bun "$script_dir/../lib/patch-tsconfig.ts" tsconfig.json
bun "$script_dir/../lib/patch-tsconfig.ts" tsconfig.app.json

if ! grep -q "^@import 'tailwindcss';" src/index.css; then
  printf "@import 'tailwindcss';\n" > src/index.css.tmp
  cat src/index.css >> src/index.css.tmp
  mv src/index.css.tmp src/index.css
fi

bun run lint
bun run build
rm -rf dist
