import { readFileSync } from 'node:fs';
import type { EmojiGalleryCategory, EmojiGalleryData, EmojiGalleryItem } from './.vitepress/catalog-types';

const packageRoot = new URL('../', import.meta.url);

export default {
  watch: ['../emoji.json', '../assets/emoji/**/*'],
  load(): EmojiGalleryData {
    const manifest: {
      categories: EmojiGalleryCategory[];
      emojis: Omit<EmojiGalleryItem, 'preview'>[];
    } = JSON.parse(readFileSync(new URL('emoji.json', packageRoot), 'utf8'));

    const emojis: EmojiGalleryItem[] = manifest.emojis.map((item) => {
      const asset = readFileSync(new URL('assets/' + item.file, packageRoot));
      const mime = item.file.endsWith('.webp') ? 'image/webp' : 'image/png';
      return {
        ...item,
        preview: `data:${mime};base64,${asset.toString('base64')}`,
      };
    });

    return { categories: manifest.categories, emojis };
  },
};

export declare const data: EmojiGalleryData;
