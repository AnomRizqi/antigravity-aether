#!/usr/bin/env bash
# Aether Workbench — POSIX Deployment Bootstrapper (macOS & Linux)
# Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
set -euo pipefail

BRANCH="${AETHER_BRANCH:-main}"
UPSTREAM="https://raw.githubusercontent.com/AnomRizqi/antigravity-aether/${BRANCH}"
COMMAND="${1:-deploy}"
TARGET="${2:-}"

printf "\n  ┌──────────────────────────────────────────────────────┐\n"
printf "  │   AETHER WORKBENCH FOR ANTIGRAVITY  ·  by nomskii    │\n"
printf "  └──────────────────────────────────────────────────────┘\n\n"

command -v node >/dev/null 2>&1 || { echo "Error: Node.js >= 18 is required." >&2; exit 1; }

STAGE_DIR=""
trap '[[ -n "$STAGE_DIR" && -d "$STAGE_DIR" ]] && rm -rf "$STAGE_DIR"' EXIT

LOCAL_ROOT=""
if [[ -n "${BASH_SOURCE[0]:-}" && -f "${BASH_SOURCE[0]}" ]]; then
  CANDIDATE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  [[ -f "${CANDIDATE}/bin/aether-cli.cjs" ]] && LOCAL_ROOT="$CANDIDATE"
fi

if [[ -z "$LOCAL_ROOT" ]]; then
  STAGE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/nomskii-aether.XXXXXX")"
  mkdir -p "${STAGE_DIR}/bin" "${STAGE_DIR}/build"
  LOCAL_ROOT="$STAGE_DIR"
  for rel in "bin/aether-cli.cjs" "build/workbench-preload.bundle.js" "build/host-daemon.bundle.js"; do
    curl -fsSL "${UPSTREAM}/${rel}" -o "${LOCAL_ROOT}/${rel}"
  done
fi

ARGS=("${LOCAL_ROOT}/bin/aether-cli.cjs" "$COMMAND")
[[ -n "$TARGET" ]] && ARGS+=("$TARGET")

if ! node "${ARGS[@]}"; then
  if [[ "$(id -u)" -ne 0 ]] && command -v sudo >/dev/null 2>&1; then
    echo "  [!] Elevating privileges via sudo..."
    sudo node "${ARGS[@]}"
  else
    exit 1
  fi
fi
