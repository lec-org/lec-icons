import type { MouseEvent } from "react";
import { categoryById, type Category } from "./catalog";

export const pageTitles = {
  icons: "图标库",
  emoji: "3D 表情库",
  guide: "快速开始",
  organization: "分类与维护",
};

export type Page = keyof typeof pageTitles;
export interface Route {
  page: Page;
  category?: Category;
}

const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function readRoute(): Route {
  const path = window.location.pathname;
  const localPath = base && path.startsWith(`${base}/`) ? path.slice(base.length) : path;
  const slug = localPath.replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
  const page = slug === "emoji" || slug === "guide" || slug === "organization" ? slug : "icons";
  const category = new URLSearchParams(window.location.search).get("category") as Category | null;
  return { page, category: page === "icons" && category && categoryById.has(category) ? category : undefined };
}

export function routeHref({ page, category }: Route) {
  return `${base}/${page}${category ? `?category=${category}` : ""}`;
}

export function followRoute(event: MouseEvent<HTMLAnchorElement>, navigate: () => void) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate();
}
