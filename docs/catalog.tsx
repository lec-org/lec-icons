import * as Icons from "@lec-space/icons";
import { uiCatalog } from "@lec-space/icons/ui";
import { emojiCatalog, emojiCategories, type EmojiItem } from "@lec-space/icons/emoji";

export type IconKind = "brand" | "ui";
export type Dimension = "all" | IconKind;
export type Category = (typeof Icons.iconCategories)[number]["id"];

export interface GalleryIcon {
  id: string;
  name: string;
  label: string;
  kind: IconKind;
  component: (typeof Icons.iconCatalog)[number]["component"] | (typeof uiCatalog)[number]["name"];
  category: Category;
  folder: string;
  source: string;
  license: string;
  file?: string;
  appIcons?: { readonly default: string; readonly dark: string };
}

export type Detail =
  | { type: "icon"; item: GalleryIcon }
  | { type: "emoji"; item: EmojiItem };

export const categoryById = new Map(Icons.iconCategories.map((category) => [category.id, category]));
const brandIcons = Icons.iconCatalog.map((item): GalleryIcon => ({
  ...item,
  id: `brand:${item.name}`,
  kind: "brand",
  folder: categoryById.get(item.category)!.folder,
}));

const interfaceIcons = uiCatalog.map((item): GalleryIcon => {
  const name = item.name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  return {
    ...item,
    id: `ui:${item.name}`,
    name,
    component: item.name,
    kind: "ui",
    folder: item.category,
    source: `https://lucide.dev/icons/${name}`,
    license: "ISC / Feather MIT",
  };
});

export const icons = [...brandIcons, ...interfaceIcons];
export const productIcons = brandIcons.flatMap((item) => item.appIcons ? [{ ...item, appIcons: item.appIcons }] : []);
export const iconCounts = { all: icons.length, brand: brandIcons.length, ui: interfaceIcons.length };
export const iconCategories = Icons.iconCategories.map((category) => ({
  ...category,
  count: icons.filter((item) => item.category === category.id).length,
}));
export const emojiGroups = emojiCategories.map((category) => ({
  ...category,
  count: emojiCatalog.filter((item) => item.category === category.id).length,
}));

const appIconUrls = import.meta.glob<string>("../assets/products/app-icons/*.png", {
  eager: true,
  import: "default",
  query: "?url",
});

export function appIconUrl(file: string) {
  return appIconUrls[`../assets/${file}`];
}

export function iconSearchText(item: GalleryIcon) {
  const category = categoryById.get(item.category);
  return [item.label, item.name, item.component, category?.label, category?.folder].join(" ").toLowerCase();
}

export function jsxExample(item: GalleryIcon, size = 24) {
  return `<${item.component} size={${size}}${item.kind === "ui" ? " strokeWidth={1.75}" : ""} />`;
}

export function BrandOrInterface({ item, size }: { item: GalleryIcon; size: number }) {
  const Component = Icons[item.component];
  return item.kind === "brand"
    ? <Component size={size} aria-hidden="true" />
    : <Component size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export const iconCardId = (item: GalleryIcon) => `icon-${item.id}`;
export const emojiCardId = (item: EmojiItem) => `emoji-${item.key}`;

/** 深色线条/低明度品牌图标集合：在深色模式「自动」底板下通过局部浅色胶囊垫提升对比度，避免整卡泛白刺眼。 */
export const DARK_INK_BRAND_ICONS = new Set([
  "rust",
  "github",
  "markdown",
  "nextjs",
  "json",
  "bash",
  "lec-studio",
  "yaml",
  "erlang",
  "douyin",
  "v2ex",
  "x",
  "threads",
  "notion",
  "medium",
]);
