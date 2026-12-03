import { memo, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowRight, BookOpen, Check, Copy, Grid2X2, Layers, Shapes, Smile } from "lucide-react";
import { emojiCatalog, getEmojiAssetUrl, parseEmojiTokens, searchEmojis, type EmojiCategory, type EmojiItem } from "@lec-space/icons/emoji";
import { Empty } from "@lec-space/ui/empty";
import { Input } from "@lec-space/ui/input";
import { Button, IconButton } from "@lec-space/ui/plain-button";
import { Card } from "@lec-space/ui/plain-card";
import { useColorScheme } from "@lec-space/ui/provider";
import { SegmentedControl } from "@lec-space/ui/segmented-control";
import { Tag } from "@lec-space/ui/tag";
import { Heading } from "@lec-space/ui/typography";
import {
  appIconUrl, BrandOrInterface, DARK_INK_BRAND_ICONS, emojiCardId, emojiGroups, iconCardId, iconCategories, iconCounts,
  icons, iconSearchText, productIcons, type Category, type Detail, type Dimension, type GalleryIcon,
} from "../catalog";
import type { Route } from "../routing";
import { copyText } from "./CodeBlock";
import { CategoryChips, GalleryHero, SearchField, SizeControl } from "./GalleryControls";
import styles from "./Gallery.module.scss";

const iconStats = [
  { label: "全部图标", value: iconCounts.all, icon: <Grid2X2 size={15} /> },
  { label: "品牌图标", value: iconCounts.brand, icon: <Shapes size={15} /> },
  { label: "界面图标", value: iconCounts.ui, icon: <Layers size={15} /> },
  { label: "3D 表情", value: emojiCatalog.length, icon: <Smile size={15} /> },
];
const customCount = emojiCatalog.filter((item) => item.kind === "custom-3d").length;
const emojiStats = [
  { label: "全部表情", value: emojiCatalog.length, icon: <Smile size={15} /> },
  { label: "Fluent 3D", value: emojiCatalog.length - customCount, icon: <Layers size={15} /> },
  { label: "LEC 原创 3D", value: customCount, icon: <Shapes size={15} /> },
  { label: "分类", value: emojiGroups.length, icon: <Grid2X2 size={15} /> },
];

type OpenDetail = (detail: Detail, trigger: HTMLElement) => void;
type Background = "auto" | "light" | "dark";
const orderedIcons = iconCategories.flatMap(({ id }) => icons.filter((item) => item.category === id));
const searchableIcons = orderedIcons.map((item) => ({ item, text: iconSearchText(item) }));

function GalleryCard({ id, label, subtitle, background, darkInk, onOpen, onCopy, children }: {
  id: string;
  label: string;
  subtitle: string;
  background?: string;
  darkInk?: boolean;
  onOpen: (event: MouseEvent<HTMLElement>) => void;
  onCopy?: (event: MouseEvent<HTMLElement>) => Promise<boolean>;
  children: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current !== null) window.clearTimeout(timer.current); }, []);

  async function handleCopy(event: MouseEvent<HTMLElement>) {
    if (!onCopy) return;
    if (await onCopy(event)) {
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <div className={styles.tile} data-gallery-item data-board-card={background}>
      <button id={id} type="button" className={styles.tileButton} onClick={onOpen}>
        <span className={styles.tilePreview} data-board={background} data-dark-ink={darkInk ? "" : undefined}>{children}</span>
        <span className={styles.tileMeta}>
          <span className={styles.tileLabel}>{label}</span>
          <span className={styles.tileSubtitle}>{subtitle}</span>
        </span>
      </button>
      {onCopy && (
        <IconButton size="sm" variant="default" className={styles.tileCopy} data-copied={copied ? "" : undefined}
          aria-label={`复制 ${subtitle} JSX`} onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
        </IconButton>
      )}
    </div>
  );
}

const IconTile = memo(function IconTile({ item, size, board, onOpen }: {
  item: GalleryIcon; size: number; board: Background; onOpen: OpenDetail;
}) {
  return (
    <GalleryCard
      id={iconCardId(item)}
      label={item.label}
      subtitle={item.component}
      background={board}
      darkInk={item.kind === "brand" && DARK_INK_BRAND_ICONS.has(item.name)}
      onOpen={(event) => onOpen({ type: "icon", item }, event.currentTarget)}
      onCopy={(event) => {
        event.stopPropagation();
        return copyText(`<${item.component} size={24} />`, "JSX 已复制");
      }}
    >
      <BrandOrInterface item={item} size={size} />
    </GalleryCard>
  );
});

export function IconGallery({ category, onCategoryChange, onNavigate, onOpen }: {
  category?: Category;
  onCategoryChange: (category: Category | undefined) => void;
  onNavigate: (route: Route) => void;
  onOpen: OpenDetail;
}) {
  const [dimension, setDimension] = useState<Dimension>("all");
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(36);
  const [board, setBoard] = useState<Background>("auto");
  const { resolvedColorScheme } = useColorScheme();
  const activeDimension = category && dimension !== "all"
    ? iconCategories.find(({ id }) => id === category)!.kind
    : dimension;
  const categories = iconCategories.filter(({ kind }) => activeDimension === "all" || kind === activeDimension);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return searchableIcons.filter(({ item, text }) => (
      (activeDimension === "all" || item.kind === activeDimension) &&
      (!category || item.category === category) &&
      text.includes(term)
    ));
  }, [activeDimension, category, query]);

  function changeDimension(next: Dimension) {
    setDimension(next);
    onCategoryChange(undefined);
  }

  const groupedIcons = useMemo(() => {
    if (category) return null;
    return categories
      .map((cat) => ({ cat, items: filtered.filter(({ item }) => item.category === cat.id) }))
      .filter((group) => group.items.length > 0);
  }, [categories, category, filtered]);

  function resetFilters() {
    setQuery("");
    setDimension("all");
    onCategoryChange(undefined);
  }

  return (
    <div className={styles.gallery}>
      <GalleryHero label="@lec-space/icons" title="为项目选一枚图标。" description="预览原色品牌标识和 Lucide 界面图标，调整尺寸与底色，再复制引用代码。" stats={iconStats}>
        <div className={styles.heroActions}>
          <Button variant="primary" shape="pill" icon={<BookOpen size={15} />} onClick={() => onNavigate({ page: "guide" })}>查看使用指南</Button>
          <Button shape="pill" onClick={() => onNavigate({ page: "emoji" })}>浏览 3D 表情库 <ArrowRight size={15} /></Button>
        </div>
      </GalleryHero>

      {((activeDimension === "all" && !category) || category === "product") && (
        <Card className={styles.showcase} aria-label="LEC 产品 App 图标展廊">
          <div className={styles.sectionTitle}>
            <Heading as="h2" size="card">LEC 产品图标</Heading>
            <span>Icon Composer · 256 × 256</span>
          </div>
          <div className={styles.showcaseGrid}>
            {productIcons.map((item) => (
              <Button key={item.id} variant="ghost" className={styles.product}
                aria-label={`${item.label} App 图标`}
                onClick={(event) => onOpen({ type: "icon", item }, event.currentTarget)}>
                <img width={256} height={256} src={appIconUrl(item.appIcons[resolvedColorScheme === "dark" ? "dark" : "default"])} alt="" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>
        </Card>
      )}

      <section id="gallery-results" aria-label="浏览图标">
        <div className={styles.controls}>
          <div className={styles.controlRow}>
            <SearchField label="搜索图标" placeholder="搜索名称、组件名或分类…" query={query} onQueryChange={setQuery} />
            <SegmentedControl<Dimension>
              aria-label="图标类型" value={activeDimension} onValueChange={changeDimension}
              options={[
                { value: "all", label: `全部（${iconCounts.all}）` },
                { value: "brand", label: `品牌图标（${iconCounts.brand}）` },
                { value: "ui", label: `界面图标（${iconCounts.ui}）` },
              ]}
            />
          </div>
          <div className={styles.controlRow}>
            <div className={styles.controlGroup}>
              <SizeControl label="图标预览尺寸" sizes={[24, 36, 48]} value={size} onChange={setSize} />
              <SegmentedControl<Background>
                aria-label="预览底板" size="sm" value={board} onValueChange={setBoard}
                options={[{ value: "auto", label: "自动" }, { value: "light", label: "浅底" }, { value: "dark", label: "深底" }]}
              />
            </div>
            <span className={styles.resultCount} role="status">显示 {filtered.length} 个</span>
          </div>
          <CategoryChips<Category | "all">
            categories={[{ id: "all", label: "全部", count: iconCounts[activeDimension] }, ...categories]}
            value={category ?? "all"}
            onChange={(next) => {
              if (next === "all") changeDimension(activeDimension);
              else {
                setDimension(activeDimension);
                onCategoryChange(next);
              }
            }}
          />
        </div>
        {filtered.length > 0 ? (
          groupedIcons ? (
            <div className={styles.gridSections} aria-label="图标预览网格">
              {groupedIcons.map(({ cat, items }) => (
                <div key={cat.id} className={styles.gridSection}>
                  <header className={styles.gridSectionHead}>
                    <div className={styles.gridSectionTitle}>
                      <h3>{cat.label}</h3>
                      <Tag size="sm" tone="neutral">{items.length}</Tag>
                    </div>
                    <p>{cat.description}</p>
                  </header>
                  <div className={styles.grid}>
                    {items.map(({ item }) => <IconTile key={item.id} item={item} size={size} board={board} onOpen={onOpen} />)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.grid} aria-label="图标预览网格">
              {filtered.map(({ item }) => <IconTile key={item.id} item={item} size={size} board={board} onOpen={onOpen} />)}
            </div>
          )
        ) : (
          <Empty className={styles.empty} title="未找到图标" description="试试其他关键词，或切换分类。"
            action={<Button size="sm" variant="secondary" shape="pill" onClick={resetFilters}>清除筛选</Button>} />
        )}
      </section>
    </div>
  );
}

export function EmojiImage({ item, size, className }: { item: EmojiItem; size: number; className?: string }) {
  return <img
    className={className}
    src={getEmojiAssetUrl(item.key)}
    alt={item.label}
    width={Math.round(size * item.width / item.height)}
    height={size}
    decoding="async"
  />;
}

const EmojiTile = memo(function EmojiTile({ item, size, onOpen }: { item: EmojiItem; size: number; onOpen: OpenDetail }) {
  return (
    <GalleryCard id={emojiCardId(item)} label={item.label} subtitle={item.shortcode}
      onOpen={(event) => onOpen({ type: "emoji", item }, event.currentTarget)}>
      <EmojiImage item={item} size={size} />
    </GalleryCard>
  );
});

export function EmojiGallery({ onOpen }: { onOpen: OpenDetail }) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(36);
  const [category, setCategory] = useState<EmojiCategory | "all">("all");
  const [sample, setSample] = useState("上线顺利 🚀 [DONE] [牛] :fire:");
  const filtered = useMemo(() => searchEmojis(query, category), [query, category]);
  const tokens = useMemo(() => parseEmojiTokens(sample), [sample]);

  return (
    <div className={styles.gallery}>
      <GalleryHero label="@lec-space/icons/emoji" title="让文字更有表情。" description="浏览 Fluent 3D 与 LEC 原创表情，用 Unicode、方括号标记或 shortcode 和文字混排。" stats={emojiStats} />
      <Card className={styles.playground}>
        <div className={styles.sectionTitle}>
          <Heading as="h2" size="card">文本混排演练</Heading>
          <span>Unicode · [标记] · :shortcode:</span>
        </div>
        <Input aria-label="表情混排文本" value={sample} onValueChange={setSample} placeholder="输入文字和表情标记" />
        <div className={styles.playgroundPreview} aria-label="混排预览" aria-live="polite">
          {tokens.map((token, index) => token.type === "text"
            ? token.value
            : <EmojiImage key={index} className={styles.inlineEmoji} item={token.item} size={26} />)}
        </div>
      </Card>
      <section aria-label="浏览 3D 表情">
        <div className={styles.controls}>
          <div className={styles.controlRow}>
            <SearchField label="搜索表情" placeholder="搜索名称、表情标记或 Key…" query={query} onQueryChange={setQuery} />
            <SizeControl label="表情预览尺寸" sizes={[20, 36, 52]} value={size} onChange={setSize} />
            <span className={styles.resultCount} role="status">显示 {filtered.length} 个</span>
          </div>
          <CategoryChips<EmojiCategory | "all">
            categories={[{ id: "all", label: "全部", count: emojiCatalog.length }, ...emojiGroups]}
            value={category} onChange={setCategory} />
        </div>
        {filtered.length > 0 ? (
          <div className={styles.grid} aria-label="表情预览网格">
            {filtered.map((item) => <EmojiTile key={item.key} item={item} size={size} onOpen={onOpen} />)}
          </div>
        ) : (
          <Empty className={styles.empty} title="未找到表情" description="试试名称、标记或 Unicode 表情。"
            action={<Button size="sm" variant="secondary" shape="pill" onClick={() => { setQuery(""); setCategory("all"); }}>清除筛选</Button>} />
        )}
      </section>
    </div>
  );
}
