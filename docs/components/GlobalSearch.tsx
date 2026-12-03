import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, Grid2X2, Search, Shapes, Smile } from "lucide-react";
import { searchEmojis } from "@lec-space/icons/emoji";
import {
  Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@lec-space/ui/dialog";
import { Empty } from "@lec-space/ui/empty";
import { Button } from "@lec-space/ui/plain-button";
import { Tag } from "@lec-space/ui/tag";
import { BrandOrInterface, DARK_INK_BRAND_ICONS, icons, iconSearchText, type Detail } from "../catalog";
import { DOC_PAGES } from "../guideContent";
import { pageTitles, type Page } from "../routing";
import { EmojiImage } from "./Galleries";
import { SearchField } from "./GalleryControls";
import styles from "../App.module.scss";

export type SearchTarget = Detail | { type: "page"; page: Page };

const pageIcons: Record<Page, ReactNode> = {
  icons: <Grid2X2 size={16} aria-hidden="true" />,
  emoji: <Smile size={16} aria-hidden="true" />,
  guide: <BookOpen size={16} aria-hidden="true" />,
  organization: <Shapes size={16} aria-hidden="true" />,
};

const pageTargets = (Object.keys(pageTitles) as Page[]).map((page) => ({
  type: "page" as const,
  page,
  title: pageTitles[page],
  description: page === "guide" || page === "organization"
    ? DOC_PAGES[page].description
    : page === "icons" ? "品牌、界面图标与 App 图标" : "Fluent 3D、LEC 原创表情和文本混排",
}));
const iconIndex = icons.map((item) => ({
  item,
  searchText: iconSearchText(item),
  names: [item.name, item.label, item.component].map((name) => name.toLowerCase()),
}));

function SearchResults({ query, onSelect }: { query: string; onSelect: (target: SearchTarget) => void }) {
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const documents = pageTargets.filter(({ page, title, description }) => {
      const sections = page === "guide" || page === "organization" ? DOC_PAGES[page].sections : [];
      return [page, title, description, ...sections.map((section) => section.title)].join(" ").toLowerCase().includes(term);
    }).map(({ page, title, description }) => ({
      id: page, title, description, label: "文档", exact: title.toLowerCase() === term || page === term,
      darkInk: false,
      thumb: pageIcons[page],
      target: { type: "page", page } satisfies SearchTarget,
    }));
    if (!term) return documents;

    const iconResults = iconIndex.filter(({ searchText }) => searchText.includes(term)).map(({ item, names }) => ({
      id: item.id, title: item.label, description: item.component, label: item.kind === "brand" ? "品牌图标" : "界面图标",
      exact: names.includes(term),
      darkInk: item.kind === "brand" && DARK_INK_BRAND_ICONS.has(item.name),
      thumb: <BrandOrInterface item={item} size={18} />,
      target: { type: "icon", item } satisfies SearchTarget,
    }));
    const emojiResults = searchEmojis(term).map((item) => ({
      id: item.key, title: item.label, description: item.shortcode, label: "3D 表情",
      exact: [item.key, item.label, item.shortcode, item.unicode].some((value) => value?.toLowerCase() === term),
      darkInk: false,
      thumb: <EmojiImage item={item} size={22} />,
      target: { type: "emoji", item } satisfies SearchTarget,
    }));
    return [...iconResults, ...emojiResults, ...documents].sort((a, b) => Number(b.exact) - Number(a.exact));
  }, [query]);

  return (
    <>
      {results.length > 0 ? (
        <div className={styles.searchResults} onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
          const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
          const next = buttons[index + (event.key === "ArrowDown" ? 1 : -1)];
          if (next) {
            event.preventDefault();
            next.focus();
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            document.getElementById("global-search-input")?.focus();
          }
        }}>
          {results.map(({ id, title, description, label, darkInk, thumb, target }) => (
            <Button key={id} variant="ghost" className={styles.searchResult} onClick={() => onSelect(target)}>
              <span className={styles.resultLeading}>
                <span className={styles.resultThumb} data-dark-ink={darkInk ? "" : undefined}>{thumb}</span>
                <span className={styles.resultText}><strong>{title}</strong><span>{description}</span></span>
              </span>
              <Tag size="sm" tone="neutral">{label}</Tag>
            </Button>
          ))}
        </div>
      ) : <Empty size="sm" icon={<Search />} title="未找到匹配内容" description="试试图标名称、表情标记或指南标题。" />}
    </>
  );
}

export function GlobalSearch({ open, onOpenChange, onOpenChangeComplete, returnFocus, onSelect }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenChangeComplete: (open: boolean) => void;
  returnFocus: () => HTMLElement | null;
  onSelect: (target: SearchTarget) => void;
}) {
  const [query, setQuery] = useState("");
  return (
    <Dialog open={open} onOpenChange={onOpenChange} onOpenChangeComplete={(next) => {
      if (!next) setQuery("");
      onOpenChangeComplete(next);
    }}>
      <DialogBackdrop />
      <DialogContent size="md" initialFocus={() => document.getElementById("global-search-input")}
        finalFocus={returnFocus} className={styles.searchDialog}>
        <DialogHeader>
          <DialogTitle>全局检索</DialogTitle>
          <DialogDescription>搜索图标、3D 表情和使用指南。按 Enter 打开第一条结果。</DialogDescription>
        </DialogHeader>
        <DialogClose aria-label="关闭检索" variant="icon" />
        <SearchField id="global-search-input" label="检索全部资源" placeholder="试试微信、DONE 或快速开始…" query={query} onQueryChange={setQuery} autoFocus
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing || (event.key !== "Enter" && event.key !== "ArrowDown")) return;
            const first = event.currentTarget.closest("[role=dialog]")?.querySelector<HTMLButtonElement>(`.${styles.searchResult}`);
            if (!first) return;
            event.preventDefault();
            if (event.key === "Enter") first.click();
            else first.focus();
          }} />
        <SearchResults query={query} onSelect={onSelect} />
      </DialogContent>
    </Dialog>
  );
}
