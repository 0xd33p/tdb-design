#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target_dir="${1:-$PWD}"

mkdir -p "$target_dir"
target_dir="$(cd "$target_dir" && pwd)"

if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash
  export BUN_INSTALL="${BUN_INSTALL:-$HOME/.bun}"
  export PATH="$BUN_INSTALL/bin:$PATH"
fi

bun --version

if ! command -v git >/dev/null 2>&1; then
  echo "git is required" >&2
  exit 1
fi

if [[ -n "$(ls -A "$target_dir")" ]]; then
  echo "Target directory is not empty: $target_dir" >&2
  exit 1
fi

cd "$target_dir"

bun create vite . --template react-ts --no-eslint --no-devtools --no-immediate
git init
rm -rf src/assets src/App.css public
cp "$script_dir/../templates/App.tsx" src/App.tsx
bun "$script_dir/../lib/remove-favicon.ts" index.html
: > src/index.css
