#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <project-directory>" >&2
  exit 1
fi

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target_dir="$1"

mkdir -p "$target_dir"
target_dir="$(cd "$target_dir" && pwd)"

"$script_dir/setup/01-bootstrap.sh" "$target_dir"
"$script_dir/setup/02-git-hooks.sh" "$target_dir"
"$script_dir/setup/03-tailwind.sh" "$target_dir"
"$script_dir/setup/04-shadcn.sh" "$target_dir"
"$script_dir/setup/05-storybook.sh" "$target_dir"

echo "Project ready at $target_dir"
