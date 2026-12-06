#!/usr/bin/env bash
# Create a worktree for a branch, started from the remote base, and make it ready to verify in.
# usage: worktree-bootstrap.sh <branch> [base-branch]
set -euo pipefail
branch="${1:?usage: worktree-bootstrap.sh <branch> [base-branch]}"
base="${2:-$(git symbolic-ref --short -q refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##' || echo main)}"
root="$(git rev-parse --show-toplevel)"
dir="$root/../$(basename "$root")-wt-${branch//\//-}"

git fetch origin "$base" --quiet || echo "warning: could not fetch origin/$base; using the local ref"
git worktree add -b "$branch" "$dir" "origin/$base" 2>/dev/null || git worktree add "$dir" "$base" -b "$branch"

recipe="$root/docs/arcstack/recipe.json"
getkey() { [ -f "$recipe" ] && node -e "const r=require('$recipe');const v=r[process.argv[1]];console.log(Array.isArray(v)?v.join('\n'):(v||''))" "$1" || true; }

# Copy env files only if they are ignored by git, so secrets never become tracked by accident.
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if [ -f "$root/$f" ] && git -C "$root" check-ignore -q "$f"; then
    mkdir -p "$(dirname "$dir/$f")"; cp "$root/$f" "$dir/$f"; echo "copied $f"
  elif [ -f "$root/$f" ]; then
    echo "skipped $f: not git-ignored" >&2
  fi
done < <(getkey env_files)

install="$(getkey install)"
if [ -n "$install" ]; then (cd "$dir" && sh -c "$install"); fi
node "$root/plugin/skills/setup/scripts/doctor.mjs" >/dev/null 2>&1 || true
echo "worktree ready: $dir"
