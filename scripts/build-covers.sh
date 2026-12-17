#!/bin/bash
# design/covers/<id>.html（1920x1080）を Chrome で撮って public/images/cover-<id>.webp にする。
#   bash scripts/build-covers.sh          # 全員
#   bash scripts/build-covers.sh ishida   # 1人だけ
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

ids=("$@")
if [ ${#ids[@]} -eq 0 ]; then
  for f in "$ROOT"/design/covers/*.html; do ids+=("$(basename "$f" .html)"); done
fi

for id in "${ids[@]}"; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1920,1080 --virtual-time-budget=8000 --allow-file-access-from-files \
    --user-data-dir="$TMP/profile" \
    --screenshot="$TMP/$id.png" "file://$ROOT/design/covers/$id.html" >/dev/null 2>&1
  cwebp -quiet -q 88 -m 6 -sharp_yuv "$TMP/$id.png" -o "$ROOT/public/images/cover-$id.webp"
  cp "$TMP/$id.png" "$ROOT/design/covers/$id.png"
  echo "cover-$id.webp"
done
# Next の画像キャッシュに古いカバーが残るので消す
rm -rf "$ROOT/.next/cache/images" "$ROOT/.next/dev/cache/images"
