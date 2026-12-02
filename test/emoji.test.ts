import { expect, test } from 'bun:test';
import {
  emojiCatalog,
  emojiCategories,
  emojiKeyMap,
  getEmoji,
  getEmojiAssetSpecifier,
  getEmojiAssetUrl,
  parseEmojiTokens,
  searchEmojis,
} from '../src/emoji/index.js';

test('全部 90 个 3D 表情清单完整、Key 符合 Lec_Emoji_*_0 规范且素材存在', async () => {
  expect(emojiCatalog).toHaveLength(90);
  expect(emojiCategories).toHaveLength(5);
  expect(Object.keys(emojiKeyMap)).toHaveLength(90);

  const fluentCount = emojiCatalog.filter((item) => item.kind === 'fluent-3d').length;
  const customCount = emojiCatalog.filter((item) => item.kind === 'custom-3d').length;
  expect(fluentCount).toBe(78);
  expect(customCount).toBe(12);

  for (const item of emojiCatalog) {
    expect(item.key).toMatch(/^Lec_Emoji_[A-Za-z0-9]+_\d+$/);
    expect(emojiKeyMap[item.label]).toBe(item.key);
    const url = getEmojiAssetUrl(item);
    expect(url).toBeDefined();
    expect(await Bun.file(new URL(url!)).exists()).toBe(true);
    expect(item.width).toBeGreaterThan(0);
    expect(item.height).toBeGreaterThan(0);
  }
});

test('支持按 Lec_Emoji Key、中文短名、[中文名]、shortcode 与 Unicode 查询', () => {
  expect(emojiKeyMap.微笑).toBe('Lec_Emoji_Smile_0');
  expect(emojiKeyMap.赞).toBe('Lec_Emoji_Thumbsup_0');
  expect(emojiKeyMap['+1']).toBe('Lec_Emoji_PlusOne_0');
  expect(emojiKeyMap.牛).toBe('Lec_Emoji_Niu_0');

  expect(getEmoji('Lec_Emoji_Thumbsup_0')?.label).toBe('赞');
  expect(getEmoji('赞')?.key).toBe('Lec_Emoji_Thumbsup_0');
  expect(getEmoji('[赞]')?.key).toBe('Lec_Emoji_Thumbsup_0');
  expect(getEmoji('👍')?.key).toBe('Lec_Emoji_Thumbsup_0');
  expect(getEmoji(':done:')?.key).toBe('Lec_Emoji_Done_0');
  expect(getEmoji('[DONE]')?.key).toBe('Lec_Emoji_Done_0');

  // ✅ 与 ❌ 已映射为 LEC 自制无框 3D 粗绿勾与粗红叉
  expect(getEmoji('✅')?.key).toBe('Lec_Emoji_Check_0');
  expect(getEmoji('❌')?.key).toBe('Lec_Emoji_Cross_0');

  // 红心带/不带 U+FE0F 变体选择符均应命中同一条目
  expect(getEmoji('❤️')?.key).toBe('Lec_Emoji_Heart_0');
  expect(getEmoji('❤')?.key).toBe('Lec_Emoji_Heart_0');

  expect(getEmojiAssetSpecifier('Lec_Emoji_Lgtm_0')).toBe('@lec-space/icons/assets/emoji/custom/lec-lgtm.png');
  expect(getEmoji('不存在的key')).toBeUndefined();
});

test('文本分词器可准确拆分 Unicode、[中文名]、Shortcode 与普通文本', () => {
  const tokens = parseEmojiTokens('上线顺利🚀 [DONE] 大家辛苦了❤️ :niu:');
  expect(tokens.map((t) => (t.type === 'emoji' ? t.item.key : t.value))).toEqual([
    '上线顺利',
    'Lec_Emoji_Rocket_0',
    ' ',
    'Lec_Emoji_Done_0',
    ' 大家辛苦了',
    'Lec_Emoji_Heart_0',
    ' ',
    'Lec_Emoji_Niu_0',
  ]);
});

test('支持按中文短名、关键词、Key 与分类过滤表情', () => {
  expect(searchEmojis('牛').some((item) => item.key === 'Lec_Emoji_Niu_0')).toBe(true);
  expect(searchEmojis('LGTM', 'custom')).toHaveLength(1);
  expect(searchEmojis('Lec_Emoji_Smile_0')).toHaveLength(1);
  expect(searchEmojis('LGTM', 'emotion')).toHaveLength(0);
});

test('独立子路径 @lec-space/icons/emoji 可正确解析', async () => {
  const mod = await import('@lec-space/icons/emoji');
  expect(mod.emojiCatalog).toHaveLength(90);
  expect(mod.emojiKeyMap.THANKS).toBe('Lec_Emoji_Thanks_0');
  expect(mod.getEmoji('[THANKS]')?.key).toBe('Lec_Emoji_Thanks_0');
});
