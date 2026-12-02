<script setup lang="ts">
import { computed, ref } from 'vue';
import { data } from '../../emoji.data';
import type { EmojiGalleryItem } from '../catalog-types';
import CopyCode from './CopyCode.vue';

const query = ref('');
const category = ref('all');
const previewSize = ref<20 | 36 | 52>(36);
const selected = ref<EmojiGalleryItem | null>(null);

const fluentCount = data.emojis.filter((item) => item.kind === 'fluent-3d').length;
const customCount = data.emojis.length - fluentCount;

const statistics = [
  { label: '全部表情', value: data.emojis.length },
  { label: 'Fluent 3D', value: fluentCount },
  { label: 'Lec 自制 3D', value: customCount },
  { label: '分类', value: data.categories.length },
];

const filters = [
  { id: 'all', label: '全部', count: data.emojis.length },
  ...data.categories.map((cat) => ({
    ...cat,
    count: data.emojis.filter((item) => item.category === cat.id).length,
  })),
];

const visibleEmojis = computed(() => {
  const search = query.value.trim().toLowerCase();
  return data.emojis.filter((item) => {
    const matchesCategory = category.value === 'all' || item.category === category.value;
    const text = [item.key, item.label, item.shortcode, item.unicode ?? '', ...item.keywords]
      .join(' ')
      .toLowerCase();
    return matchesCategory && text.includes(search);
  });
});

const groups = computed(() => data.categories
  .map((cat) => ({
    ...cat,
    emojis: visibleEmojis.value.filter((item) => item.category === cat.id),
  }))
  .filter((cat) => cat.emojis.length));

const snippetMode = ref<'url' | 'keymap' | 'asset' | 'token'>('url');

const selectedCode = computed(() => {
  const item = selected.value;
  if (!item) return '';
  if (snippetMode.value === 'keymap') {
    const prop = /^[A-Za-z_\u4e00-\u9fa5][A-Za-z0-9_\u4e00-\u9fa5]*$/.test(item.label)
      ? `emojiKeyMap.${item.label}`
      : `emojiKeyMap[${JSON.stringify(item.label)}]`;
    return `import { emojiKeyMap, getEmojiAssetUrl } from '@lec-space/icons/emoji';\n\nconst key = ${prop}; // ${JSON.stringify(item.key)}\nconst src = getEmojiAssetUrl(key);`;
  }
  if (snippetMode.value === 'token') {
    const parts = [`Key: ${item.key}`, `标记: [${item.label}]`, `Shortcode: ${item.shortcode}`];
    if (item.unicode) parts.push(`Unicode: ${item.unicode}`);
    return parts.join('\n');
  }
  if (snippetMode.value === 'asset') {
    const varName = item.key + 'Url';
    return `import ${varName} from '@lec-space/icons/assets/${item.file}';\n\n<img src={${varName}} alt="${item.label}" height={24} />`;
  }
  return `import { getEmojiAssetUrl } from '@lec-space/icons/emoji';\n\nconst src = getEmojiAssetUrl(${JSON.stringify(item.key)});\n<img src={src} alt="${item.label}" height={24} />`;
});

function imageStyle(item: EmojiGalleryItem, size: number) {
  const isWide = item.width > item.height * 1.15;
  if (isWide) {
    return {
      height: `${Math.round(size * 0.88)}px`,
      width: 'auto',
      maxWidth: '100%',
    };
  }
  return {
    width: `${size}px`,
    height: `${size}px`,
  };
}

function reset() {
  query.value = '';
  category.value = 'all';
}
</script>

<template>
  <main class="gallery">
    <header class="gallery__hero">
      <div class="gallery__intro">
        <p class="gallery__package">@lec-space/icons/emoji</p>
        <h1>LEC 3D 表情库。</h1>
        <p class="gallery__description">
          Microsoft Fluent Emoji 3D 与 LEC 原创无边框 3D 表情合集，支持 Unicode 与 Shortcode 按需解析。
        </p>
      </div>
      <dl class="gallery__stats">
        <div v-for="stat in statistics" :key="stat.label">
          <dt>{{ stat.label }}</dt>
          <dd>{{ stat.value }}</dd>
        </div>
      </dl>
    </header>

    <section class="gallery__browser" aria-label="浏览表情">
      <div class="gallery__search-row">
        <label class="gallery__search">
          <span class="gallery__search-symbol" aria-hidden="true">⌕</span>
          <input
            v-model="query"
            aria-label="搜索表情"
            placeholder="搜索中文名、关键词、shortcode，例如 DONE、牛、笑哭…"
            type="search"
          />
        </label>
        <div class="emoji-controls">
          <div class="size-switcher" role="group" aria-label="预览尺寸">
            <button
              v-for="size in ([20, 36, 52] as const)"
              :key="size"
              type="button"
              :aria-pressed="previewSize === size"
              @click="previewSize = size"
            >
              {{ size }}px
            </button>
          </div>
          <span class="gallery__results" role="status">显示 {{ visibleEmojis.length }} 个</span>
        </div>
      </div>

      <nav class="gallery__filters" aria-label="表情分类">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          :aria-pressed="category === filter.id"
          @click="category = filter.id"
        >
          {{ filter.label }} <span>{{ filter.count }}</span>
        </button>
      </nav>
    </section>

    <section
      v-for="group in groups"
      :key="group.id"
      class="gallery__group"
      :aria-labelledby="'emoji-group-' + group.id"
    >
      <header class="gallery__group-heading">
        <h2 :id="'emoji-group-' + group.id">{{ group.label }} <span>{{ group.emojis.length }}</span></h2>
        <p>{{ group.description }}</p>
      </header>
      <div class="gallery__grid">
        <button
          v-for="item in group.emojis"
          :key="item.key"
          type="button"
          class="emoji-card"
          :aria-label="'查看 ' + item.label + ' 表情'"
          @click="selected = item"
        >
          <span class="emoji-card__preview">
            <img :src="item.preview" :alt="item.label" :style="imageStyle(item, previewSize)" loading="lazy" />
          </span>
          <span class="emoji-card__label">{{ item.label }}</span>
          <span class="emoji-card__code" :title="item.key">{{ item.key }}</span>
        </button>
      </div>
    </section>

    <div v-if="!visibleEmojis.length" class="gallery__empty" role="status">
      <h2>没有找到匹配的表情</h2>
      <p>可以试试中文关键词、shortcode 或切换分类。</p>
      <button type="button" @click="reset">清除筛选</button>
    </div>

    <footer class="gallery__footer">
      微软 Fluent Emoji 3D 遵循 MIT License，LEC 自制 3D 表情随包分发。新增表情请查阅包内 emoji/SKILL.md。
    </footer>

    <div v-if="selected" class="emoji-modal-backdrop" @click.self="selected = null">
      <div class="emoji-modal" role="dialog" aria-modal="true" :aria-label="selected.label + ' 详情'">
        <header class="emoji-modal__header">
          <div class="emoji-modal__title">
            <img :src="selected.preview" :alt="selected.label" :style="imageStyle(selected, 44)" />
            <div>
              <h3>{{ selected.label }}</h3>
              <p>{{ selected.key }} <template v-if="selected.unicode">· {{ selected.unicode }}</template></p>
            </div>
          </div>
          <button type="button" class="emoji-modal__close" aria-label="关闭详情" @click="selected = null">✕</button>
        </header>

        <div class="emoji-modal__meta">
          <span>尺寸：{{ selected.width }}×{{ selected.height }}</span>
          <span>标记：[{{ selected.label }}] / {{ selected.shortcode }}</span>
          <span>许可：{{ selected.license }}</span>
        </div>

        <div class="emoji-modal__snippet">
          <div class="emoji-modal__snippet-head">
            <select v-model="snippetMode" aria-label="引入方式">
              <option value="url">按 Key 获取 URL（推荐）</option>
              <option value="keymap">emojiKeyMap 映射引用</option>
              <option value="asset">原始素材直引</option>
              <option value="token">Key / 标记 / Shortcode</option>
            </select>
          </div>
          <CopyCode :code="selectedCode" />
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.gallery { max-width: 1280px; margin: 0 auto; padding: 56px 32px 36px; }
.gallery__hero { display: flex; align-items: center; justify-content: space-between; gap: 48px; margin-bottom: 44px; }
.gallery__package { margin: 0 0 14px; color: var(--vp-c-brand-1); font-family: var(--vp-font-family-mono); font-size: 13px; font-weight: 600; }
h1 { margin: 0; font-size: clamp(28px, 4vw, 40px); letter-spacing: -1.2px; font-weight: 700; line-height: 1.25; }
.gallery__description { max-width: 480px; margin: 16px 0 0; color: var(--vp-c-text-2); font-size: 15px; line-height: 1.8; }
.gallery__stats { display: grid; grid-template-columns: repeat(2, 1fr); flex: none; width: 280px; gap: 22px 32px; padding-left: 32px; border-left: 1px solid var(--vp-c-divider); }
.gallery__stats div { display: flex; flex-direction: column-reverse; }
.gallery__stats dt { color: var(--vp-c-text-2); font-size: 12px; line-height: 22px; }
.gallery__stats dd { margin: 0; font-size: 30px; font-weight: 650; line-height: 1.3; font-variant-numeric: tabular-nums; }
.gallery__browser { margin-bottom: 32px; }
.gallery__search-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.gallery__search { display: flex; align-items: center; flex: 1; min-width: 240px; max-width: 540px; min-height: 48px; gap: 12px; padding: 0 16px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-alt); }
.gallery__search:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.gallery__search-symbol { font-size: 26px; color: var(--vp-c-text-2); }
.gallery__search input { width: 100%; height: 46px; min-width: 0; outline: none; font-size: 14px; background: transparent; }
.emoji-controls { display: flex; align-items: center; gap: 14px; }
.size-switcher { display: inline-flex; padding: 3px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-alt); }
.size-switcher button { padding: 4px 10px; border-radius: 6px; font-size: 12px; color: var(--vp-c-text-2); cursor: pointer; }
.size-switcher button[aria-pressed="true"] { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 600; }
.gallery__results { flex: none; font-size: 12px; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.gallery__filters { display: flex; flex-wrap: wrap; gap: 8px; }
.gallery__filters button { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 36px; padding: 4px 12px; border: 1px solid transparent; border-radius: 7px; font-size: 12px; color: var(--vp-c-text-2); cursor: pointer; }
.gallery__filters button:hover { background: var(--vp-c-bg-soft); }
.gallery__filters button[aria-pressed="true"] { color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); border-color: var(--vp-c-brand-soft); font-weight: 600; }
.gallery__filters span { font-size: 10px; opacity: .8; }
.gallery__group { margin-bottom: 36px; }
.gallery__group-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 8px 16px; margin-bottom: 14px; }
.gallery__group h2 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 16px; font-weight: 650; }
.gallery__group h2 span { color: var(--vp-c-text-3); font-size: 12px; font-weight: 400; }
.gallery__group-heading p { margin: 0; color: var(--vp-c-text-2); font-size: 12px; }
.gallery__grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; }
.emoji-card { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 10px 12px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-alt); text-align: center; cursor: pointer; transition: border-color .15s, transform .15s; }
.emoji-card:hover { border-color: var(--vp-c-brand-1); transform: translateY(-2px); }
.emoji-card__preview { display: flex; align-items: center; justify-content: center; width: 100%; height: 56px; }
.emoji-card__preview img { object-fit: contain; }
.emoji-card__label { width: 100%; font-size: 12px; font-weight: 600; color: var(--vp-c-text-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.emoji-card__code { width: 100%; font-family: var(--vp-font-family-mono); font-size: 11px; color: var(--vp-c-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gallery__empty { padding: 64px 16px; text-align: center; }
.gallery__empty h2 { font-size: 18px; font-weight: 600; }
.gallery__empty p { margin: 12px 0; color: var(--vp-c-text-2); font-size: 14px; }
.gallery__empty button { min-height: 44px; padding: 0 16px; color: var(--vp-c-brand-1); cursor: pointer; }
.gallery__footer { padding-top: 12px; font-size: 12px; color: var(--vp-c-text-2); border-top: 1px solid var(--vp-c-divider); }
.emoji-modal-backdrop { position: fixed; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(0, 0, 0, .48); backdrop-filter: blur(4px); }
.emoji-modal { width: 100%; max-width: 520px; padding: 22px; border: 1px solid var(--vp-c-divider); border-radius: 16px; background: var(--vp-c-bg); box-shadow: 0 24px 64px rgba(0, 0, 0, .28); }
.emoji-modal__header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
.emoji-modal__title { display: flex; align-items: center; gap: 14px; }
.emoji-modal__title h3 { margin: 0; font-size: 16px; font-weight: 650; }
.emoji-modal__title p { margin: 2px 0 0; font-family: var(--vp-font-family-mono); font-size: 12px; color: var(--vp-c-text-2); }
.emoji-modal__close { width: 32px; height: 32px; border-radius: 8px; color: var(--vp-c-text-2); cursor: pointer; }
.emoji-modal__close:hover { background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.emoji-modal__meta { display: flex; flex-wrap: wrap; gap: 10px 18px; margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid var(--vp-c-divider); font-size: 12px; color: var(--vp-c-text-2); }
.emoji-modal__snippet-head { margin-bottom: 10px; }
.emoji-modal__snippet-head select { padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-alt); font-size: 12px; color: var(--vp-c-text-1); }
@media (max-width: 1000px) { .gallery__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (max-width: 700px) {
  .gallery { padding: 32px 20px; }
  .gallery__hero { align-items: flex-start; gap: 24px; flex-direction: column; margin-bottom: 28px; }
  .gallery__stats { width: 100%; grid-template-columns: repeat(4, 1fr); gap: 12px; padding: 20px 0 0; margin: 0; border-left: none; border-top: 1px solid var(--vp-c-divider); }
  .gallery__stats dd { font-size: 25px; }
  .gallery__filters { flex-wrap: nowrap; overflow: auto; padding: 4px 2px 8px; }
  .gallery__filters button { flex: none; min-height: 40px; }
  .gallery__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .gallery__results { display: none; }
}
</style>
