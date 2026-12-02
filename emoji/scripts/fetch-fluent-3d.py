#!/usr/bin/env python3
"""
从 Microsoft Fluent Emoji 3D（MIT License）下载单个或多个表情 WebP 到 assets/emoji/fluent-3d/，
并打印真实像素宽高与可直接粘贴进 emoji.json 的模板条目。

用法示例：
  python3 emoji/scripts/fetch-fluent-3d.py 1f680
  python3 emoji/scripts/fetch-fluent-3d.py 🚀 1f44d ❤️
"""

import json
import struct
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "assets" / "emoji" / "fluent-3d"


def normalize_to_hex(token: str) -> tuple[str, str | None]:
    """同时支持传入十六进制码点（如 1f680、2764-fe0f）或直接传入 Emoji 字符（如 🚀）。"""
    token = token.strip()
    if all(c in "0123456789abcdefABCDEF-" for c in token) and "-" in token or (
        all(c in "0123456789abcdefABCDEF" for c in token) and len(token) >= 4
    ):
        hex_id = token.lower()
        try:
            glyph = "".join(chr(int(part, 16)) for part in hex_id.split("-"))
        except ValueError:
            glyph = None
        return hex_id, glyph

    hex_id = "-".join(f"{ord(ch):x}" for ch in token)
    return hex_id, token


def read_webp_size(path: Path) -> tuple[int, int]:
    raw = path.read_bytes()
    if raw[:4] != b"RIFF" or raw[8:12] != b"WEBP":
        raise ValueError(f"非合法 WebP 文件: {path}")
    chunk = raw[12:16]
    if chunk == b"VP8X":
        w = 1 + int.from_bytes(raw[24:27], "little")
        h = 1 + int.from_bytes(raw[27:30], "little")
        return w, h
    if chunk == b"VP8L":
        bits = int.from_bytes(raw[21:25], "little")
        return (bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1
    if chunk == b"VP8 ":
        w, h = struct.unpack("<HH", raw[26:30])
        return w & 0x3FFF, h & 0x3FFF
    return 128, 128


def candidate_urls(hex_id: str) -> list[str]:
    """自动兼容带/不带 -fe0f 变体选择符与 npmmirror / jsDelivr 双源。"""
    ids = [hex_id]
    if hex_id.endswith("-fe0f"):
        ids.append(hex_id[:-5])
    else:
        ids.append(hex_id + "-fe0f")

    urls = []
    for cid in ids:
        urls.append(f"https://registry.npmmirror.com/@lobehub/fluent-emoji-3d/latest/files/assets/{cid}.webp")
        urls.append(f"https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@latest/assets/{cid}.webp")
    return urls


def fetch_emoji(token: str):
    hex_id, glyph = normalize_to_hex(token)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_file = OUT_DIR / f"{hex_id}.webp"

    last_err = None
    for url in candidate_urls(hex_id):
        try:
            req = urllib.request.Request(
                url,
                headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"},
            )
            with urllib.request.urlopen(req, timeout=15) as resp:
                if resp.status == 200:
                    data = resp.read()
                    if len(data) > 200 and data[:4] == b"RIFF":
                        out_file.write_bytes(data)
                        w, h = read_webp_size(out_file)
                        entry = {
                            "key": "Lec_Emoji_YourName_0",
                            "label": "请填写极简中文短名",
                            "unicode": glyph,
                            "shortcode": ":your_name:",
                            "category": "emotion",
                            "kind": "fluent-3d",
                            "file": f"emoji/fluent-3d/{hex_id}.webp",
                            "width": w,
                            "height": h,
                            "keywords": ["请补充中文关键词"],
                            "license": "MIT",
                            "source": "https://github.com/microsoft/fluentui-emoji",
                        }
                        print(f"[OK] {out_file.relative_to(ROOT)} ({w}x{h}, {len(data) / 1024:.1f} KB)")
                        print(json.dumps(entry, ensure_ascii=False, indent=2))
                        return True
        except Exception as e:
            last_err = f"{url} -> {e}"

    print(f"[FAIL] {token} ({hex_id}): {last_err}", file=sys.stderr)
    return False


def main():
    if len(sys.argv) < 2:
        print("用法: python3 emoji/scripts/fetch-fluent-3d.py <unicode或hex> [...]", file=sys.stderr)
        sys.exit(1)

    ok = True
    for arg in sys.argv[1:]:
        if not fetch_emoji(arg):
            ok = False
    if not ok:
        sys.exit(1)


if __name__ == "__main__":
    main()
