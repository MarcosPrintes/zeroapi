#!/usr/bin/env sh

BRANCH_NAME="$(git symbolic-ref --quiet --short HEAD 2>/dev/null)"
BRANCH_PATTERN='^(feat|hotfix|bugfix|chore|docs|refactor|test)/[a-z0-9]+(-[a-z0-9]+)*$'

if [ -z "$BRANCH_NAME" ]; then
  echo "ERROR: Could not detect current branch name (detached HEAD)."
  exit 1
fi

if echo "$BRANCH_NAME" | grep -Eq "$BRANCH_PATTERN"; then
  exit 0
fi

echo "ERROR: Invalid branch name: '$BRANCH_NAME'"
echo "Expected format: <prefix>/descricao-curta"
echo "Allowed prefixes: feat, hotfix, bugfix, chore, docs, refactor, test"
echo "Example: feat/add-user-endpoint"
exit 1
