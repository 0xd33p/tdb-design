#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/../.." && pwd)"
target_dir="${1:-$PWD}"
force="${FORCE:-0}"

cd "$target_dir"

if [[ ! -d .git ]]; then
  echo "Git repository not found in $target_dir; run 01-bootstrap.sh first" >&2
  exit 1
fi

if ! command -v bun >/dev/null 2>&1; then
  echo "bun is required; run 01-bootstrap.sh first" >&2
  exit 1
fi

copy_template() {
  local source="$1"
  local destination="$2"

  if [[ -e "$destination" ]] && ! cmp -s "$source" "$destination" && [[ "$force" != "1" ]]; then
    echo "$destination already exists with different content; re-run with FORCE=1 to overwrite" >&2
    exit 1
  fi

  cp "$source" "$destination"
}

copy_template "$repo_root/commitlint.config.ts" commitlint.config.ts
copy_template "$repo_root/lefthook.yml" lefthook.yml

bun add -d @commitlint/cli @commitlint/types lefthook
bunx lefthook install
