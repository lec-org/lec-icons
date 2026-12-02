/** LEC 共享 3D 表情资产入口：提供飞书风格 Key 映射、元数据清单、按需 URL 解析与文本混排分词。 */
import { emojiAssetUrls } from './assets.js';
import {
  emojiCatalog,
  emojiCategories,
  emojiKeyMap,
  type EmojiCategory,
  type EmojiCategoryMeta,
  type EmojiItem,
  type EmojiKey,
  type EmojiKind,
  type EmojiLabel,
  type EmojiShortcode,
} from './catalog.js';

export {
  emojiAssetUrls,
  emojiCatalog,
  emojiCategories,
  emojiKeyMap,
  type EmojiCategory,
  type EmojiCategoryMeta,
  type EmojiItem,
  type EmojiKey,
  type EmojiKind,
  type EmojiLabel,
  type EmojiShortcode,
};

export type EmojiToken =
  | { readonly type: 'text'; readonly value: string }
  | { readonly type: 'emoji'; readonly value: string; readonly item: EmojiItem };

/** 去除 Emoji 变体选择符 U+FE0F，兼容不同操作系统与输入法产生的同一字符差异。 */
function stripVariationSelector(input: string): string {
  return input.replace(/\uFE0F/g, '');
}

const byKey = new Map<string, EmojiItem>();
const byLabel = new Map<string, EmojiItem>();
const byShortcode = new Map<string, EmojiItem>();
const byUnicode = new Map<string, EmojiItem>();

for (const item of emojiCatalog) {
  byKey.set(item.key, item);
  byLabel.set(item.label, item);
  byShortcode.set(item.shortcode, item);
  if (item.unicode) {
    byUnicode.set(item.unicode, item);
    byUnicode.set(stripVariationSelector(item.unicode), item);
  }
}

/**
 * 统一查询表情元数据：支持 Lec_Emoji_*_0 Key、中文短名（如「微笑」「赞」）、
 * 飞书方括号语法（如「[微笑]」「[DONE]」）、shortcode（如「:done:」）以及原生 Unicode（如「👍」「✅」）。
 */
export function getEmoji(input: string): EmojiItem | undefined {
  if (!input) return undefined;
  const direct =
    byKey.get(input)
    ?? byLabel.get(input)
    ?? byShortcode.get(input)
    ?? byUnicode.get(input)
    ?? byUnicode.get(stripVariationSelector(input));
  if (direct) return direct;

  // 兼容飞书/微信常见方括号标记，例如 [微笑]、[DONE]、[牛]
  if (input.startsWith('[') && input.endsWith(']') && input.length > 2) {
    return byLabel.get(input.slice(1, -1));
  }
  return undefined;
}

/** 返回包内资产引用说明符，例如 @lec-space/icons/assets/emoji/fluent-3d/1f44d.webp。 */
export function getEmojiAssetSpecifier(input: string | EmojiItem): string | undefined {
  const item = typeof input === 'string' ? getEmoji(input) : input;
  if (!item) return undefined;
  return `@lec-space/icons/assets/${item.file}`;
}

/**
 * 解析当前模块环境下可直接赋给 <img src> 的静态资源 URL。
 * 底层读取静态字面量 URL 映射表（assets.ts），确保 Vite / electron-vite 生产构建可完整静态分析打包。
 */
export function getEmojiAssetUrl(input: string | EmojiItem): string | undefined {
  const item = typeof input === 'string' ? getEmoji(input) : input;
  if (!item) return undefined;
  return emojiAssetUrls[item.key];
}

/** 按关键词与可选分类过滤表情（匹配中文短名、关键词、Lec_Emoji Key、shortcode 与 Unicode）。 */
export function searchEmojis(query: string, category?: EmojiCategory | 'all'): EmojiItem[] {
  const keyword = query.trim().toLowerCase();
  return emojiCatalog.filter((item) => {
    if (category && category !== 'all' && item.category !== category) {
      return false;
    }
    if (!keyword) return true;
    const haystack = [
      item.key,
      item.label,
      item.shortcode,
      item.unicode ?? '',
      ...item.keywords,
    ].join(' ').toLowerCase();
    return haystack.includes(keyword);
  });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 构造最长匹配优先的全局分词正则，支持原生 Unicode、飞书 [中文名] 与 :shortcode: 三种标记。
const tokenCandidates = new Set<string>();
for (const item of emojiCatalog) {
  tokenCandidates.add(item.shortcode);
  tokenCandidates.add(`[${item.label}]`);
  if (item.unicode) {
    tokenCandidates.add(item.unicode);
    const stripped = stripVariationSelector(item.unicode);
    if (stripped !== item.unicode) {
      tokenCandidates.add(stripped);
    }
  }
}

const tokenPattern = new RegExp(
  [...tokenCandidates]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|'),
  'g',
);

/**
 * 将纯文本拆分为普通文字与已识别 3D 表情序列，支持原生 Unicode、[微笑]/[DONE] 及 :done: 混排。
 * 未收录的字符保持原样文本返回，确保降级安全。
 */
export function parseEmojiTokens(text: string): EmojiToken[] {
  if (!text) return [];
  const tokens: EmojiToken[] = [];
  let cursor = 0;
  tokenPattern.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenPattern.exec(text)) !== null) {
    const start = match.index;
    const raw = match[0];
    const item = getEmoji(raw);
    if (!item) continue;

    if (start > cursor) {
      tokens.push({ type: 'text', value: text.slice(cursor, start) });
    }
    tokens.push({ type: 'emoji', value: raw, item });
    cursor = start + raw.length;
  }

  if (cursor < text.length) {
    tokens.push({ type: 'text', value: text.slice(cursor) });
  }
  return tokens;
}
