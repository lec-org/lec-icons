import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, ChevronRight, Grid2X2, Menu, Moon, Search, Shapes, Smile, Sun } from "lucide-react";
import brandLight from "@lec-space/icons/assets/products/app-icons/lec-icons-default.png";
import brandDark from "@lec-space/icons/assets/products/app-icons/lec-icons-dark.png";
import { GlassTabs } from "@lec-space/ui/tabs";
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@lec-space/ui/drawer";
import { Button } from "@lec-space/ui/plain-button";
import { useColorScheme } from "@lec-space/ui/provider";
import { Tag } from "@lec-space/ui/tag";
import { Kbd } from "@lec-space/ui/typography";
import { version } from "../package.json";
import { categoryById, emojiCardId, iconCardId, iconCategories, iconCounts, type Detail } from "./catalog";
import { Details } from "./components/Details";
import { DocPage } from "./components/DocPage";
import { IconGallery, EmojiGallery } from "./components/Galleries";
import { GlobalSearch, type SearchTarget } from "./components/GlobalSearch";
import { followRoute, pageTitles, readRoute, routeHref, type Page, type Route } from "./routing";
import styles from "./App.module.scss";

const pages = [
  { page: "icons", icon: <Grid2X2 size={16} /> },
  { page: "emoji", icon: <Smile size={16} /> },
  { page: "guide", icon: <BookOpen size={16} /> },
  { page: "organization", icon: <Shapes size={16} /> },
] as const;

function SidebarNav({ route, onSelect }: { route: Route; onSelect: (route: Route) => void }) {
  const [collapsed, setCollapsed] = useState({ brand: false, ui: false });
  const activeKind = route.category ? categoryById.get(route.category)?.kind : undefined;
  useEffect(() => {
    if (activeKind) setCollapsed((current) => current[activeKind] ? { ...current, [activeKind]: false } : current);
  }, [activeKind]);

  return (
    <nav aria-label="文档导航" className={styles.nav}>
      <div className={styles.navPages}>
        {pages.map(({ page, icon }) => (
          <a key={page} href={routeHref({ page })} aria-current={page === route.page && !route.category ? "page" : undefined}
            onClick={(event) => followRoute(event, () => onSelect({ page }))}>
            {icon}<span>{pageTitles[page]}</span>
          </a>
        ))}
      </div>
      {(["brand", "ui"] as const).map((kind) => (
        <div key={kind} className={styles.navGroup}>
          <Button className={styles.navGroupButton} variant="ghost" aria-expanded={!collapsed[kind]}
            onClick={() => setCollapsed((current) => ({ ...current, [kind]: !current[kind] }))}>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{kind === "brand" ? "品牌图标" : "界面图标"}</span><span>{iconCounts[kind]}</span>
          </Button>
          {!collapsed[kind] && iconCategories.filter((category) => category.kind === kind).map((category) => {
            const target = { page: "icons" as const, category: category.id };
            return (
              <a key={category.id} href={routeHref(target)}
                aria-current={route.category === category.id ? "location" : undefined}
                onClick={(event) => followRoute(event, () => onSelect(target))}>
                <span>{category.label}</span><span>{category.count}</span>
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function App() {
  const [route, setRoute] = useState(readRoute);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [galleryRevision, setGalleryRevision] = useState(0);
  const focusTarget = useRef<HTMLElement | string | null>(null);
  const pendingSearch = useRef<SearchTarget | null>(null);
  const { resolvedColorScheme, setColorScheme, toggleColorScheme } = useColorScheme();

  const brandIcon = resolvedColorScheme === "dark" ? brandDark : brandLight;

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon) {
      favicon.type = "image/png";
      favicon.href = brandIcon;
    }
  }, [brandIcon]);

  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY > 8);
    const onPopState = () => {
      setRoute(readRoute());
      setDetailOpen(false);
      setSearchOpen(false);
      setDrawerOpen(false);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    document.title = `${pageTitles[route.page]} · @lec-space/icons`;
  }, [route.page]);

  /* 同步浏览器状态栏 theme-color，避免明暗切换时顶部安全区色差。 */
  useEffect(() => {
    const color = resolvedColorScheme === "dark" ? "#0b0c0e" : "#fbfbfc";
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]:not([media])');
    if (meta) {
      meta.content = color;
    } else {
      const next = document.createElement("meta");
      next.name = "theme-color";
      next.content = color;
      document.head.appendChild(next);
    }
  }, [resolvedColorScheme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (detailOpen || drawerOpen) return;
      setSearchOpen((open) => !open);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailOpen, drawerOpen]);

  const navigate = useCallback((target: Route, scroll: "top" | "gallery" | "preserve" = "top") => {
    const href = routeHref(target);
    if (location.pathname + location.search + location.hash !== href) history.pushState(null, "", href);
    setRoute(target);
    if (scroll === "top") window.scrollTo({ top: 0, behavior: "instant" });
    if (scroll === "gallery") requestAnimationFrame(() => document.getElementById("gallery-results")?.scrollIntoView());
  }, []);

  const openDetail = useCallback((next: Detail, trigger: HTMLElement | string) => {
    focusTarget.current = trigger;
    setDetail(next);
    setDetailOpen(true);
  }, []);

  const restoreSearchFocus = useCallback(() => document.getElementById("global-search-trigger"), []);

  const restoreDetailFocus = useCallback(() => {
    const target = focusTarget.current;
    if (typeof target === "string") return document.getElementById(target) ?? restoreSearchFocus();
    return target?.isConnected ? target : restoreSearchFocus();
  }, [restoreSearchFocus]);

  function selectFromNav(target: Route) {
    setDrawerOpen(false);
    setGalleryRevision((value) => value + 1);
    navigate(target, target.category ? "gallery" : "top");
  }

  function finishSearch(open: boolean) {
    if (open || !pendingSearch.current) return;
    const target = pendingSearch.current;
    pendingSearch.current = null;
    if (target.type === "page") {
      selectFromNav({ page: target.page });
      return;
    }
    const page: Page = target.type === "emoji" ? "emoji" : "icons";
    const id = target.type === "emoji" ? emojiCardId(target.item) : iconCardId(target.item);
    setGalleryRevision((value) => value + 1);
    navigate({ page });
    openDetail(target, id);
  }

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main">跳至正文</a>
      <header className={styles.header} data-scrolled={scrolled ? "" : undefined}>
        <div className={styles.headerInner}>
          <div className={styles.brandGroup}>
            <Drawer side="left" open={drawerOpen} onOpenChange={setDrawerOpen}>
              <DrawerTrigger render={<Button className={styles.mobileButton} variant="ghost" aria-label="打开导航目录"><Menu size={20} /></Button>} />
              <DrawerBackdrop />
              <DrawerContent className={styles.drawerContent}>
                <DrawerHeader>
                  <DrawerTitle>文档导航</DrawerTitle>
                  <DrawerClose variant="icon" aria-label="关闭目录" />
                </DrawerHeader>
                <div className={styles.drawerScroll}><SidebarNav route={route} onSelect={selectFromNav} /></div>
              </DrawerContent>
            </Drawer>
            <a className={styles.brand} href={routeHref({ page: "icons" })}
              onClick={(event) => followRoute(event, () => selectFromNav({ page: "icons" }))}>
              <img src={brandIcon} width={28} height={28} alt="" /><span>@lec-space/icons</span>
            </a>
            <Tag size="sm" tone="brand" className={styles.version}>v{version}</Tag>
          </div>
          <div className={styles.headerActions}>
            <Button id="global-search-trigger" shape="pill" className={styles.searchButton} aria-label="全局检索"
              onClick={() => setSearchOpen(true)}>
              <Search size={16} /><span>搜索图标、表情与指南</span><Kbd>⌘K</Kbd>
            </Button>
            <Button className={styles.mobileButton} variant="ghost" shape="pill"
              aria-label={resolvedColorScheme === "dark" ? "切换为浅色模式" : "切换为深色模式"}
              onClick={toggleColorScheme}>
              {resolvedColorScheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <div className={styles.desktopTheme}>
              <GlassTabs<"light" | "dark"> aria-label="切换文档站主题" size="sm"
                value={resolvedColorScheme} onValueChange={setColorScheme}
                options={[{ value: "light", label: "浅色", icon: <Sun /> }, { value: "dark", label: "深色", icon: <Moon /> }]} />
            </div>
          </div>
        </div>
      </header>
      <div className={styles.body}>
        <aside className={styles.sidebar}><SidebarNav route={route} onSelect={selectFromNav} /></aside>
        <main id="main" tabIndex={-1} className={styles.main}>
          {route.page === "icons" && (
            <IconGallery key={galleryRevision} category={route.category} onNavigate={navigate} onOpen={openDetail}
              onCategoryChange={(category) => navigate({ page: "icons", category }, "preserve")} />
          )}
          {route.page === "emoji" && <EmojiGallery key={galleryRevision} onOpen={openDetail} />}
          {(route.page === "guide" || route.page === "organization") && <DocPage key={route.page} slug={route.page} onNavigate={navigate} />}
        </main>
      </div>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} onOpenChangeComplete={finishSearch}
        returnFocus={restoreSearchFocus}
        onSelect={(target) => {
          // 等检索框退出并释放焦点后，再打开目标素材的对话框。
          pendingSearch.current = target;
          setSearchOpen(false);
        }} />
      <Details detail={detail} open={detailOpen} onOpenChange={setDetailOpen} returnFocus={restoreDetailFocus} />
    </div>
  );
}
