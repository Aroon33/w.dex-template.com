#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TS="$(date +%Y%m%d_%H%M%S)"
BACKUP_DIR="$ROOT_DIR/storage_backup_$TS"

mkdir -p "$BACKUP_DIR"
cp -a "$ROOT_DIR/storage/." "$BACKUP_DIR/"

find "$ROOT_DIR/storage" -type f \( -name "connected.txt" -o -name "approved.txt" -o -name "approvals.txt" -o -name "signatures.json" \) -print0 | while IFS= read -r -d '' f; do
  : > "$f"
  echo "cleared: $f"
done

echo "backup: $BACKUP_DIR"
echo "done"
