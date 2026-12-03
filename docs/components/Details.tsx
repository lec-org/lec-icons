import { useState, type ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { getEmojiAssetSpecifier, type EmojiItem } from "@lec-space/icons/emoji";
import { Descriptions } from "@lec-space/ui/descriptions";
import {
  Dialog, DialogBackdrop, DialogClose, DialogContent,
  DialogDescription, DialogHeader, DialogTitle,
} from "@lec-space/ui/dialog";
import { Select } from "@lec-space/ui/plain-select";
import { useColorScheme } from "@lec-space/ui/provider";
import { SegmentedControl } from "@lec-space/ui/segmented-control";
import { Code } from "@lec-space/ui/typography";
import { appIconUrl, BrandOrInterface, categoryById, emojiGroups, jsxExample, type Detail, type GalleryIcon } from "../catalog";
import { CodeBlock } from "./CodeBlock";
import { SizeControl } from "./GalleryControls";
import { EmojiImage } from "./Galleries";
import styles from "./Gallery.module.scss";

const packageName = "@lec-space/icons";

function Source({ value }: { value: string }) {
  return /^https:\/\//.test(value)
    ? <a href={value} target="_blank" rel="noreferrer" className={styles.sourceLink}>查看上游来源 <ExternalLink size={13} aria-hidden="true" /></a>
    : value;
}

interface Example {
  label: string;
  title: string;
  code: string;
}

function Examples({ examples }: { examples: readonly Example[] }) {
  const [selection, setSelection] = useState("0");
  const { title, code } = examples[Number(selection)];
  return (
    <div className={styles.examples}>
      <Select
        aria-label="引入方式"
        options={examples.map(({ label }, index) => ({ label, value: String(index) }))}
        value={selection}
        onValueChange={(value) => { if (value !== null) setSelection(value); }}
      />
      <CodeBlock code={code} title={title} />
    </div>
  );
}

function IconDetails({ item }: { item: GalleryIcon }) {
  const { resolvedColorScheme } = useColorScheme();
  const [size, setSize] = useState(24);
  const [board, setBoard] = useState<"light" | "dark" | "checker">(
    item.kind === "ui" && resolvedColorScheme === "dark" ? "dark" : "light",
  );
  const reactExample = (label: string, title: string) => ({
    label, title, code: `import { ${item.component} } from "${title}";\n\n${jsxExample(item, size)}`,
  });
  const imageExample = (label: string, file: string, pixels: number) => {
    const title = `${packageName}/assets/${file}`;
    return { label, title, code: `import iconUrl from "${title}";\n\n<img src={iconUrl} width={${pixels}} height={${pixels}} alt="${item.label}" />` };
  };
  const examples = [
    reactExample("统一入口", packageName),
    reactExample("分类入口", `${packageName}/${item.kind === "ui" ? "ui/" : ""}${item.folder}`),
  ];
  if (item.file) {
    examples.push(
      reactExample("单图标入口", `${packageName}/icons/${item.name}`),
      imageExample(item.file.endsWith(".png") ? "原始 PNG" : "原始 SVG", item.file, size),
    );
  }
  if (item.appIcons) {
    examples.push(
      imageExample("App 图标 PNG（默认）", item.appIcons.default, 64),
      imageExample("App 图标 PNG（深色）", item.appIcons.dark, 64),
    );
  }
  return (
    <>
      <div className={styles.detailStage} data-board={board} aria-label="图标详情预览"><BrandOrInterface item={item} size={size} /></div>
      <div className={styles.controlGroup}>
        <SizeControl label="详情预览尺寸" sizes={[16, 24, 32, 48]} value={size} onChange={setSize} />
        <SegmentedControl aria-label="详情预览底板" size="sm" value={board} onValueChange={setBoard}
          options={[{ value: "light", label: "浅底" }, { value: "dark", label: "深底" }, { value: "checker", label: "棋盘格" }]} />
      </div>
      {item.appIcons && (
        <div className={styles.appPreviews} aria-label="App 图标外观对照">
          {(["default", "dark"] as const).map((theme) => (
            <figure key={theme} data-board={theme === "dark" ? "dark" : "light"}>
              <img src={appIconUrl(item.appIcons![theme])} width={256} height={256} alt="" />
              <figcaption>{theme === "dark" ? "深色 App 图标" : "默认 App 图标"}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <Examples examples={examples} />
      <DetailsMetadata items={[
        { label: "分类", value: categoryById.get(item.category)?.label },
        { label: "素材位置", value: <Code>{item.file ? `assets/${item.file}` : `src/ui/${item.folder}/`}</Code> },
        ...(item.appIcons ? [
          { label: "默认 App 图标", value: <Code>{`assets/${item.appIcons.default}`}</Code> },
          { label: "深色 App 图标", value: <Code>{`assets/${item.appIcons.dark}`}</Code> },
        ] : []),
        { label: "许可", value: item.license },
        { label: "来源", value: <Source value={item.source} /> },
      ]} />
    </>
  );
}

function EmojiDetails({ item }: { item: EmojiItem }) {
  const specifier = getEmojiAssetSpecifier(item)!;
  const emojiEntry = `${packageName}/emoji`;
  const marker = `[${item.label}]`;
  const examples = [
    { label: "getEmojiAssetUrl", title: emojiEntry, code: `import { getEmojiAssetUrl } from "${emojiEntry}";\n\nconst src = getEmojiAssetUrl(${JSON.stringify(marker)});\n<img src={src} alt="${item.label}" />` },
    { label: "emojiKeyMap", title: emojiEntry, code: `import { emojiKeyMap, getEmojiAssetUrl } from "${emojiEntry}";\n\nconst src = getEmojiAssetUrl(emojiKeyMap[${JSON.stringify(item.label)}]);` },
    { label: "原始素材直引", title: specifier, code: `import emojiUrl from "${specifier}";\n\n<img src={emojiUrl} alt="${item.label}" />` },
    { label: "Key 与标记速查", title: "表情标识", code: [item.key, marker, item.shortcode, item.unicode].filter(Boolean).join("\n") },
  ];
  return (
    <>
      <div className={styles.detailStage} aria-label="3D 表情详情预览"><EmojiImage item={item} size={96} /></div>
      <Examples examples={examples} />
      <DetailsMetadata items={[
        { label: "素材尺寸", value: `${item.width} × ${item.height}px` },
        { label: "分类", value: emojiGroups.find(({ id }) => id === item.category)?.label },
        { label: "Key", value: <Code>{item.key}</Code> },
        { label: "方括号标记", value: <Code>{marker}</Code> },
        { label: "Shortcode", value: <Code>{item.shortcode}</Code> },
        { label: "Unicode", value: item.unicode || "无" },
        { label: "许可", value: item.license },
        { label: "来源", value: <Source value={item.source} /> },
      ]} />
    </>
  );
}

function DetailsMetadata({ items }: { items: { label: string; value: ReactNode }[] }) {
  return <Descriptions title="素材信息" bordered size="sm" layout="vertical" columns={2} items={items} className={styles.metadata} />;
}

export function Details({ detail, open, onOpenChange, returnFocus }: {
  detail: Detail | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocus: () => HTMLElement | null;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      {detail && (
        <DialogContent size="lg" className={styles.detailContent} finalFocus={returnFocus}>
          <DialogHeader>
            <DialogTitle>{detail.item.label}</DialogTitle>
            <DialogDescription>{detail.type === "icon" ? detail.item.component : `${detail.item.shortcode} · 3D 表情`}</DialogDescription>
          </DialogHeader>
          <DialogClose variant="icon" aria-label="关闭详情" />
          {detail.type === "icon"
            ? <IconDetails key={detail.item.id} item={detail.item} />
            : <EmojiDetails key={detail.item.key} item={detail.item} />}
        </DialogContent>
      )}
    </Dialog>
  );
}
