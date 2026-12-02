#!/usr/bin/env bash
# 一键编译（按需）并运行 LEC 3D 表情透明底精抠工具
# 用法：
#   bash emoji/scripts/matte-3d.sh <原图路径> <表情ID，如 lec-ok> [高度=128] [边距=0.06] [是否抠白洞=1]
# 注意：
#   - 无边框镂空立体字（含 O/D/P 等内部白洞）：第 5 参数传 1（默认）
#   - 小黄脸举牌类（牌内带纯白文字）：第 5 参数必须传 0，避免误伤白色字母

set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "用法: bash emoji/scripts/matte-3d.sh <原图路径> <表情ID> [高度=128] [边距=0.06] [抠白洞=1|0]" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PKG_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SRC_FILE="$SCRIPT_DIR/matte-3d.m"
BIN_FILE="/tmp/lec-icons-matte-3d"

INPUT_IMG="$1"
EMOJI_ID="$2"
TARGET_SIZE="${3:-128}"
PAD_RATIO="${4:-0.06}"
REMOVE_HOLES="${5:-1}"
OUT_FILE="$PKG_ROOT/assets/emoji/custom/${EMOJI_ID}.png"

if [ ! -x "$BIN_FILE" ] || [ "$SRC_FILE" -nt "$BIN_FILE" ]; then
  clang -O2 -fobjc-arc -framework Foundation -framework CoreGraphics -framework ImageIO "$SRC_FILE" -o "$BIN_FILE"
fi

"$BIN_FILE" "$INPUT_IMG" "$OUT_FILE" "$TARGET_SIZE" "$PAD_RATIO" "$REMOVE_HOLES"
echo "已输出透明底素材: assets/emoji/custom/${EMOJI_ID}.png"
