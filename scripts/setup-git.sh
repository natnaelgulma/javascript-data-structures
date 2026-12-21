#!/usr/bin/env bash
# Creates a realistic, step-by-step Git history (one commit per piece of work).
# Usage:  bash scripts/setup-git.sh
# Optional: set your identity first (once):
#   git config --global user.name  "Natnael Gulma Biratu"
#   git config --global user.email "natnaelgulma254@gmail.com"
set -e
cd "$(dirname "$0")/.."

if [ -d .git ]; then
  echo ".git already exists - not re-initializing."
else
  git init -b main
fi

commit() { # commit "message" path...
  local message="$1"; shift
  git add -- "$@"
  if git diff --cached --quiet; then echo "nothing new for: $message"; else git commit -q -m "$message"; echo "committed: $message"; fi
}

commit "chore: initialize npm package with package.json, license and gitignore" package.json .gitignore LICENSE
commit "feat(stack): implement Stack class (LIFO)" src/stack
commit "feat(queue): implement Queue class (FIFO) with O(1) dequeue" src/queue
commit "feat(linked-list): implement Node and singly LinkedList" src/linked-list
commit "feat: add central index.js exporting Stack, Queue and LinkedList" src/index.js
commit "docs(examples): add usage examples for every data structure" examples/usage.js examples/stack-example.js examples/queue-example.js examples/linked-list-example.js
commit "feat(examples): add interactive command shell" examples/interactive.js
commit "test: add dependency-free smoke tests" tests
commit "feat: add npm pack verification and demo-consumer project" demo-consumer scripts/verify-package.js scripts/setup-git.sh
commit "docs: add README with installation, usage and method reference" README.md
commit "docs: add architecture document, demo script and submission guide" docs

echo; git log --oneline
echo; echo "Next: create an EMPTY public repo on GitHub, then run:"
echo "  git remote add origin https://github.com/natnaelgulma/javascript-data-structures.git"
echo "  git push -u origin main"
