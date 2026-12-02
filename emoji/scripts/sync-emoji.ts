/** 从 emoji.json 校验素材文件并生成 src/emoji/catalog.ts（含飞书风格 emojiKeyMap）。 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

interface EmojiCategoryEntry {
  id: string;
  label: string;
  description: string;
}

interface EmojiEntry {
  key: string;
  label: string;
  unicode: string | null;
  shortcode: string;
  category: string;
  kind: 'fluent-3d' | 'custom-3d';
  file: string;
  width: number;
  height: number;
  keywords: string[];
  license: string;
  source: string;
}

interface EmojiManifest {
  categories: EmojiCategoryEntry[];
  emojis: EmojiEntry[];
}

const root = new URL('../../', import.meta.url);
const manifest: EmojiManifest = JSON.parse(await readFile(new URL('emoji.json', root), 'utf8'));

const categoryIds = new Set(manifest.categories.map((item) => item.id));
const seenKeys = new Set<string>();
const seenLabels = new Set<string>();
const seenShortcodes = new Set<string>();
const seenUnicodes = new Set<string>();

// 逐条校验 Key 命名规范、唯一性与真实素材文件存在性，避免构建出死链
for (const entry of manifest.emojis) {
  if (!categoryIds.has(entry.category)) {
    throw new Error(`表情 ${entry.key} 使用了未定义的分类：${entry.category}`);
  }
  if (!/^Lec_Emoji_[A-Za-z0-9]+_\d+$/.test(entry.key)) {
    throw new Error(`表情 Key 必须遵循 Lec_Emoji_<PascalName>_<Version> 格式：${entry.key}`);
  }
  if (seenKeys.has(entry.key)) {
    throw new Error(`存在重复的表情 Key：${entry.key}`);
  }
  seenKeys.add(entry.key);

  if (!entry.label.trim()) {
    throw new Error(`表情 ${entry.key} 缺少短描述 label`);
  }
  if (seenLabels.has(entry.label)) {
    throw new Error(`存在重复的表情描述 label：${entry.label}`);
  }
  seenLabels.add(entry.label);

  if (!/^:[a-z0-9_-]+:$/.test(entry.shortcode)) {
    throw new Error(`表情 ${entry.key} 的 shortcode 格式不合法：${entry.shortcode}`);
  }
  if (seenShortcodes.has(entry.shortcode)) {
    throw new Error(`存在重复的 shortcode：${entry.shortcode}`);
  }
  seenShortcodes.add(entry.shortcode);

  if (entry.unicode) {
    const normalized = entry.unicode.replace(/\uFE0F/g, '');
    if (seenUnicodes.has(normalized)) {
      throw new Error(`存在重复的 Unicode 映射：${entry.unicode} (${entry.key})`);
    }
    seenUnicodes.add(normalized);
  }

  const assetUrl = new URL('assets/' + entry.file, root);
  try {
    await access(assetUrl);
  } catch {
    throw new Error(`缺少表情素材文件：assets/${entry.file} (${entry.key})`);
  }
}

// 生成参考飞书风格的「中文短描述 -> Lec_Emoji_*_0」直查映射表
const emojiKeyMap = Object.fromEntries(manifest.emojis.map((entry) => [entry.label, entry.key]));

await mkdir(new URL('src/emoji/', root), { recursive: true });
await writeFile(
  new URL('src/emoji/catalog.ts', root),
  [
    '/** 由 emoji/scripts/sync-emoji.ts 从 emoji.json 自动生成，请勿手动编辑。 */',
    '',
    'export interface EmojiCategoryMeta {',
    '  readonly id: string;',
    '  readonly label: string;',
    '  readonly description: string;',
    '}',
    '',
    "export type EmojiKind = 'fluent-3d' | 'custom-3d';",
    '',
    'export interface EmojiItem {',
    '  readonly key: EmojiKey;',
    '  readonly label: EmojiLabel;',
    '  readonly unicode: string | null;',
    '  readonly shortcode: EmojiShortcode;',
    '  readonly category: EmojiCategory;',
    '  readonly kind: EmojiKind;',
    '  readonly file: string;',
    '  readonly width: number;',
    '  readonly height: number;',
    '  readonly keywords: readonly string[];',
    '  readonly license: string;',
    '  readonly source: string;',
    '}',
    '',
    'export const emojiCategories = ' + JSON.stringify(manifest.categories, null, 2) + ' as const;',
    '',
    '/** 参考飞书表情映射结构：中文短描述 -> Lec_Emoji_<Name>_0 语义 Key。 */',
    'export const emojiKeyMap = ' + JSON.stringify(emojiKeyMap, null, 2) + ' as const;',
    '',
    'export const emojiCatalog = ' + JSON.stringify(manifest.emojis, null, 2) + ' as const;',
    '',
    "export type EmojiCategory = typeof emojiCategories[number]['id'];",
    "export type EmojiKey = typeof emojiCatalog[number]['key'];",
    "export type EmojiLabel = typeof emojiCatalog[number]['label'];",
    "export type EmojiShortcode = typeof emojiCatalog[number]['shortcode'];",
    '',
  ].join('\n'),
);

// 生成全静态字面量 new URL(..., import.meta.url).href 映射，
// 确保 Vite / electron-vite 生产构建可静态分析并完整拷贝 90 张图片，避免动态拼接导致上线 404。
const assetEntries = manifest.emojis.map(
  (entry) => `  ${JSON.stringify(entry.key)}: new URL(${JSON.stringify('../../assets/' + entry.file)}, import.meta.url).href,`,
);
await writeFile(
  new URL('src/emoji/assets.ts', root),
  [
    '/** 由 emoji/scripts/sync-emoji.ts 自动生成的静态资源 URL 映射，确保 Vite / Electron 生产构建零 404。 */',
    "import type { EmojiKey } from './catalog.js';",
    '',
    'export const emojiAssetUrls: Readonly<Record<EmojiKey, string>> = {',
    ...assetEntries,
    '};',
    '',
  ].join('\n'),
);

console.log(
  `已同步 ${manifest.emojis.length} 个表情到 ${fileURLToPath(new URL('src/emoji/catalog.ts', root))} 与 assets.ts`,
);
