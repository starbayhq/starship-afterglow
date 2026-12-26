#!/usr/bin/env bash
# Compatibility entry point for the entire collection.
set -euo pipefail
CDPATH= cd -P -- "$(dirname -- "$0")/.."
.artwork/render
.artwork/render-intros
