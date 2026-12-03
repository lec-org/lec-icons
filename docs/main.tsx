import { createRoot } from "react-dom/client";
import { useState } from "react";
import "@lec-space/ui/styles";
import { GlassToastRegion } from "@lec-space/ui/glass-toast";
import { UIProvider, type ColorScheme } from "@lec-space/ui/provider";
import { App } from "./App";
import "./global.scss";

const THEME_KEY = "lec-icons-docs-theme";

function readTheme(): ColorScheme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // 禁用存储时继续使用系统外观。
  }
  return "system";
}

function Root() {
  const [theme, setTheme] = useState(readTheme);
  return (
    <UIProvider locale="zh-CN" defaultColorScheme="system" syncDocumentTheme colorScheme={theme}
      onColorSchemeChange={(next) => {
        setTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch { /* 存储不可用时，仍在当前页面切换主题。 */ }
      }}>
      <App />
      <GlassToastRegion side="top" align="center" />
    </UIProvider>
  );
}

createRoot(document.getElementById("root")!).render(<Root />);
