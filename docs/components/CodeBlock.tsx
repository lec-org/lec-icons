import { Check, Copy } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { toast } from "@lec-space/ui/glass-toast";
import { Button } from "@lec-space/ui/plain-button";
import styles from "./CodeBlock.module.scss";

// 词法高亮只生成 React 文本节点，代码示例按原文复制。
function highlight(code: string): ReactNode[] {
  const pattern = /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(?<tag><\/?[A-Za-z][\w.-]*)|(?<number>\b\d+(?:\.\d+)?\b)|(?<keyword>\b(?:import|from|export|function|return|const|let|type|true|false|null|undefined|new|if|else|pnpm|npm)\b)/g;
  const result: ReactNode[] = [];
  let offset = 0;
  for (const match of code.matchAll(pattern)) {
    const start = match.index;
    const kind = Object.keys(match.groups!).find((name) => match.groups![name] !== undefined)!;
    result.push(code.slice(offset, start), <span key={start} className={styles[kind]}>{match[0]}</span>);
    offset = start + match[0].length;
  }
  result.push(code.slice(offset));
  return result;
}

export async function copyText(text: string, message = "代码已复制") {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
    return true;
  } catch {
    toast.error("复制失败，请手动选中复制");
    return false;
  }
}

export function CodeBlock({ code, title }: { code: string; title: string }) {
  const tokens = useMemo(() => highlight(code), [code]);
  const [lastCopied, setLastCopied] = useState<string>();
  const copied = lastCopied === code;
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>{title}</span>
        <Button size="sm" variant="ghost" icon={copied ? <Check size={14} /> : <Copy size={14} />}
          onClick={async () => setLastCopied(await copyText(code) ? code : undefined)}>
          {copied ? "已复制" : "复制"}
        </Button>
      </div>
      <pre tabIndex={0} aria-label={title}><code>{tokens}</code></pre>
    </div>
  );
}
