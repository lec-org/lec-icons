import { ArrowLeft, ArrowRight, ArrowUp, ExternalLink } from "lucide-react";
import { Fragment } from "react";
import { Callout } from "@lec-space/ui/callout";
import { Button } from "@lec-space/ui/plain-button";
import { Card } from "@lec-space/ui/plain-card";
import { Separator } from "@lec-space/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@lec-space/ui/table";
import { Tag } from "@lec-space/ui/tag";
import { Code, Heading } from "@lec-space/ui/typography";
import { version } from "../../package.json";
import { DOC_PAGES } from "../guideContent";
import { followRoute, pageTitles, routeHref, type Route } from "../routing";
import { CodeBlock } from "./CodeBlock";
import styles from "./DocPage.module.scss";

type DocSlug = keyof typeof DOC_PAGES;

function InlineText({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\(https:\/\/[^)]+\))/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) return <Code key={index}>{part.slice(1, -1)}</Code>;
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
    if (link) return <a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]} <ExternalLink size={12} aria-hidden="true" /></a>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function DocPage({ slug, onNavigate }: { slug: DocSlug; onNavigate: (route: Route) => void }) {
  const page = DOC_PAGES[slug];
  const previous = slug === "guide" ? "emoji" : "guide";
  const next = slug === "guide" ? "organization" : "icons";
  return (
    <div className={styles.layout}>
      <article className={styles.article}>
        <div className={styles.pageHeader}>
          <div className={styles.meta}><Tag tone="brand" size="sm">使用文档</Tag><span>v{version}</span></div>
          <Heading as="h1" size="display">{page.title}</Heading>
          <p>{page.description}</p>
        </div>
        <Callout tone="info" title={slug === "guide" ? "选择合适的入口" : "从清单开始维护"}>
          {slug === "guide" ? "品牌图标保留原色，界面图标继承文字颜色。需要图片 URL 时，可直接引入原始素材。"
            : "先更新素材与清单，再运行生成命令。文档站通过共享包读取清单和组件。"}
        </Callout>
        {page.sections.map((section) => (
          <section key={section.id} id={section.id} className={styles.section}>
            <Heading as="h2" size="section">{section.title}</Heading>
            {section.blocks.map((block, index) => {
              switch (block.type) {
                case "paragraph": return <p key={index}><InlineText text={block.text} /></p>;
                case "code": return <CodeBlock key={index} code={block.code} title={block.lang} />;
                case "steps": return <ol key={index}>{block.items.map((line) => <li key={line}><InlineText text={line} /></li>)}</ol>;
                case "table": return (
                  <Table key={index} responsiveCards>
                    <TableHeader><TableRow>{block.headers.map((header) => <TableHead key={header} scope="col">{header}</TableHead>)}</TableRow></TableHeader>
                    <TableBody>
                      {block.rows.map((row) => (
                        <TableRow key={row[0]}>
                          {row.map((cell, column) => <TableCell key={block.headers[column]} label={block.headers[column]}><InlineText text={cell} /></TableCell>)}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                );
              }
            })}
          </section>
        ))}
        <Separator />
        <nav aria-label="上下篇文档" className={styles.pager}>
          <a href={routeHref({ page: previous })} onClick={(event) => followRoute(event, () => onNavigate({ page: previous }))}>
            <Card interactive padding="sm"><span><ArrowLeft size={13} /> 上一页</span><strong>{pageTitles[previous]}</strong></Card>
          </a>
          <a href={routeHref({ page: next })} onClick={(event) => followRoute(event, () => onNavigate({ page: next }))}>
            <Card interactive padding="sm"><span>下一页 <ArrowRight size={13} /></span><strong>{pageTitles[next]}</strong></Card>
          </a>
        </nav>
      </article>
      <aside className={styles.toc}>
        <nav aria-label="本页目录">
          <p>本页目录</p>
          <ul>{page.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul>
        </nav>
        <Button variant="ghost" size="sm" icon={<ArrowUp size={14} />} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>返回顶部</Button>
      </aside>
    </div>
  );
}
