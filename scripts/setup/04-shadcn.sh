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
    echo "Missing $file; run 01-bootstrap.sh and 03-tailwind.sh first" >&2
    exit 1
  fi
done

if [[ -f components.json ]] && ! grep -q '"style": "base-mira"' components.json; then
  echo "components.json must use the base-mira style; run this step in a fresh project" >&2
  exit 1
fi

if [[ ! -f components.json ]]; then
  bunx --bun shadcn@latest init -t vite -b base -p mira -y
fi

bunx --bun shadcn@latest add --all --overwrite -y

bun "$script_dir/../lib/strip-unused-react-import.ts" src/components/ui/scroll-area.tsx

bun run lint
bun run build
rm -rf dist
