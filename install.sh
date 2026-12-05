#!/usr/bin/env bash

set -euo pipefail

export PATH=$PATH:~/.local/bin
mise trust
eval "$(mise activate bash)"

MISE_PYTHON_COMPILE=false mise -E prod install --locked --monorepo --quiet

mise tasks -xa
mise ls

pushd fe
mise ls
# mise which pnpm
pnpm install --frozen-lockfile
popd 2>/dev/null

pushd be
mise ls
popd 2>/dev/null
