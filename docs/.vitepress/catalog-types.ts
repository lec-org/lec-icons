export interface GalleryIcon {
  id: string;
  name: string;
  label: string;
  component: string;
  category: string;
  kind: 'brand' | 'ui';
  folder: string;
  file?: string;
  /** 可选：Icon Composer 渲染的默认与深色静态 App Icon 路径。 */
  appIcons?: {
    default: string;
    dark: string;
  };
  preview: string;
  source: string;
  license: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
  kind: string;
  description: string;
  folder: string;
}

export interface GalleryData {
  icons: GalleryIcon[];
  categories: GalleryCategory[];
}

export interface EmojiGalleryCategory {
  id: string;
  label: string;
  description: string;
}

export interface EmojiGalleryItem {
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
  preview: string;
}

export interface EmojiGalleryData {
  categories: EmojiGalleryCategory[];
  emojis: EmojiGalleryItem[];
}
