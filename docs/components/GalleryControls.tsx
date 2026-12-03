import { Search } from "lucide-react";
import type { KeyboardEventHandler, ReactNode } from "react";
import { Input, InputAddon, InputClear, InputGroup } from "@lec-space/ui/input";
import { Card } from "@lec-space/ui/plain-card";
import { SegmentedControl } from "@lec-space/ui/segmented-control";
import { Statistic } from "@lec-space/ui/statistic";
import { Tag } from "@lec-space/ui/tag";
import { Heading } from "@lec-space/ui/typography";
import styles from "./Gallery.module.scss";

export function SearchField({ id, label, placeholder, query, onQueryChange, autoFocus, onKeyDown }: {
  id?: string;
  label: string;
  placeholder: string;
  query: string;
  onQueryChange: (value: string) => void;
  autoFocus?: boolean;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
}) {
  return (
    <InputGroup className={styles.searchField}>
      <InputAddon><Search size={15} aria-hidden="true" /></InputAddon>
      <Input
        id={id}
        aria-label={label}
        placeholder={placeholder}
        value={query}
        onValueChange={onQueryChange}
        autoFocus={autoFocus}
        onKeyDown={onKeyDown}
      />
      <InputClear aria-label={`清除${label}`} />
    </InputGroup>
  );
}

export function SizeControl({ label, sizes, value, onChange }: {
  label: string;
  sizes: readonly number[];
  value: number;
  onChange: (size: number) => void;
}) {
  return <SegmentedControl
    aria-label={label}
    size="sm"
    value={String(value)}
    options={sizes.map((size) => ({ value: String(size), label: `${size}px` }))}
    onValueChange={(next) => onChange(Number(next))}
  />;
}

export function CategoryChips<T extends string>({ categories, value, onChange }: {
  categories: readonly { id: T; label: string; count: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className={styles.chips} role="group" aria-label="分类筛选">
      {categories.map(({ id, label, count }) => (
        <button key={id} type="button" className={styles.chip} aria-pressed={value === id} onClick={() => onChange(id)}>
          {label} <span>{count}</span>
        </button>
      ))}
    </div>
  );
}

export function GalleryHero({ label, title, description, stats, children }: {
  label: string;
  title: string;
  description: string;
  stats: readonly { label: string; value: number; icon: ReactNode }[];
  children?: ReactNode;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <Tag className={styles.packageTag} size="sm" tone="brand">{label}</Tag>
        <Heading as="h1" size="display" className={styles.heroTitle}>{title}</Heading>
        <p>{description}</p>
        {children}
      </div>
      <div className={styles.stats}>
        {stats.map(({ label: stat, value, icon }) => (
          <Card key={stat} padding="sm" className={styles.stat}>
            <span className={styles.statGlyph} aria-hidden="true">{icon}</span>
            <Statistic label={stat} value={value} size="sm" animated={false} />
          </Card>
        ))}
      </div>
    </section>
  );
}
