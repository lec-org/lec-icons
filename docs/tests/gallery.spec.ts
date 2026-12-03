import { expect, test, type Locator, type Page } from "@playwright/test";

function gallery(page: Page, name = "图标预览网格") {
  return page.locator(`[aria-label="${name}"]`);
}

async function expectImagesLoaded(images: Locator, count: number) {
  await expect(images).toHaveCount(count);
  await expect.poll(() => images.evaluateAll((nodes) => nodes.every((node) => {
    const img = node as HTMLImageElement;
    return img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
  }))).toBe(true);
}

async function chooseImport(dialog: Locator, label: string) {
  await dialog.getByRole("combobox", { name: "引入方式" }).click();
  await dialog.page().getByRole("option", { name: label, exact: true }).click();
}

test("首页渲染全部 171 枚真实图标与 7 款 App 图标", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1, name: "为项目选一枚图标。" })).toBeVisible();
  const grid = gallery(page);
  const previews = grid.locator("[data-board] > svg");
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(171);
  await expect(previews).toHaveCount(171);
  expect(await previews.evaluateAll((nodes) => nodes.every((node) => (
    node instanceof SVGSVGElement && node.viewBox.baseVal.width > 0 && node.hasChildNodes()
  )))).toBe(true);
  const cangjieImage = grid.locator("svg image");
  await expect(cangjieImage).toHaveCount(1);
  expect(await cangjieImage.evaluate(async (node) => {
    const img = new Image();
    img.src = node.getAttribute("href") ?? "";
    await img.decode();
    return img.naturalWidth > 0 && img.naturalHeight > 0;
  })).toBe(true);
  await expectImagesLoaded(page.locator('[aria-label="LEC 产品 App 图标展廊"] img'), 7);
  const lineApp = page.getByRole("button", { name: "Line App 图标" });
  await lineApp.click();
  await expectImagesLoaded(page.getByRole("dialog", { name: "Line" }).locator("img"), 2);
  await page.keyboard.press("Escape");
  await expect(lineApp).toBeFocused();
  expect(errors).toEqual([]);
});

test("目录、维度、分类芯片与浏览预览控制同步", async ({ page }) => {
  await page.goto("./");
  const grid = gallery(page);
  const nav = page.getByRole("navigation", { name: "文档导航" });
  const chips = page.getByRole("group", { name: "分类筛选" });
  const types = page.getByRole("tablist", { name: "图标类型" });

  await nav.getByRole("button", { name: "品牌图标 114" }).click();
  await expect(nav.getByRole("link", { name: "数据库 5" })).toHaveCount(0);
  await nav.getByRole("button", { name: "品牌图标 114" }).click();
  await nav.getByRole("link", { name: "LEC 产品与品牌 8" }).click();
  await expect(page).toHaveURL(/\/icons\?category=product$/);
  await expect(grid.getByRole("button", { name: /^Line LineIcon$/ })).toBeVisible();
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(8);
  await expectImagesLoaded(page.locator('[aria-label="LEC 产品 App 图标展廊"] img'), 7);
  await chips.getByRole("button", { name: "数据库 5" }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 5 个");
  await chips.getByRole("button", { name: "社区与平台 36" }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 36 个");
  await page.goBack();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 5 个");
  await types.getByRole("tab", { name: "界面图标（57）" }).click();
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(57);
  await types.getByRole("tab", { name: "品牌图标（114）" }).click();
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(114);
  await types.getByRole("tab", { name: "全部（171）" }).click();
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(171);
  await page.getByRole("tablist", { name: "图标预览尺寸" }).getByRole("tab", { name: "48px" }).click();
  await expect(grid.locator("svg").first()).toHaveAttribute("width", "48");
  await page.getByRole("tablist", { name: "预览底板", exact: true }).getByRole("tab", { name: "深底" }).click();
  await expect(grid.locator('[data-board="dark"]')).toHaveCount(171);
  const search = page.getByRole("textbox", { name: "搜索图标" });
  await search.fill("数据库");
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(5);
  await page.getByRole("button", { name: "清除搜索图标" }).click();
  await expect(search).toHaveValue("");
  await expect(grid.locator("[data-gallery-item]")).toHaveCount(171);
});

test("搜索品牌图标，检查代码、元数据、复制和焦点恢复", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./");
  const input = page.getByRole("textbox", { name: "搜索图标" });
  const grid = gallery(page);
  for (const [name, folder, asset] of [
    ["WeChatIcon", "platforms", "wechat.svg"],
    ["DouyinIcon", "platforms", "douyin.svg"],
    ["PythonIcon", "languages", "python.svg"],
    ["LineIcon", "products", "line.svg"],
    ["LecIconsIcon", "products", "lec-icons.svg"],
    ["LecUiIcon", "products", "lec-ui.svg"],
  ]) {
    await input.fill(name);
    await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 1 个");
    const tile = grid.getByRole("button", { name: new RegExp(` ${name}$`) });
    await tile.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("pre")).toContainText(`import { ${name} } from "@lec-space/icons";`);
    await dialog.getByRole("tab", { name: "48px" }).click();
    await dialog.getByRole("tab", { name: "棋盘格" }).click();
    await expect(dialog.locator('[data-board="checker"] > svg')).toHaveAttribute("width", "48");
    await chooseImport(dialog, "分类入口");
    await expect(dialog.locator("pre")).toContainText(`@lec-space/icons/${folder}`);
    await chooseImport(dialog, "单图标入口");
    await expect(dialog.locator("pre")).toContainText(`@lec-space/icons/icons/${asset.replace(".svg", "")}`);
    await chooseImport(dialog, "原始 SVG");
    await expect(dialog.locator("pre")).toContainText(`@lec-space/icons/assets/${folder}/${asset}`);
    if (folder === "products") {
      await expectImagesLoaded(dialog.locator("img"), 2);
      await chooseImport(dialog, "App 图标 PNG（默认）");
      await expect(dialog.locator("pre")).toContainText(`app-icons/${asset.replace(".svg", "")}-default.png`);
      await chooseImport(dialog, "App 图标 PNG（深色）");
      await expect(dialog.locator("pre")).toContainText(`app-icons/${asset.replace(".svg", "")}-dark.png`);
    }
    await dialog.getByRole("button", { name: "复制", exact: true }).click();
    const code = await dialog.locator("pre").innerText();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(code);
    await expect(dialog.getByRole("button", { name: "已复制", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(tile).toBeFocused();
    await grid.getByRole("button", { name: `复制 ${name} JSX` }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(`<${name} size={24} />`);
    await expect(dialog).toHaveCount(0);
  }

  await input.fill("CangjieIcon");
  await grid.getByRole("button", { name: / CangjieIcon$/ }).click();
  const dialog = page.getByRole("dialog");
  await chooseImport(dialog, "原始 PNG");
  await expect(dialog.locator("pre")).toContainText("@lec-space/icons/assets/languages/cangjie.png");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await input.fill("Search");
  await grid.getByRole("button", { name: / Search$/ }).click();
  await chooseImport(dialog, "分类入口");
  await expect(dialog.locator("pre")).toContainText("@lec-space/icons/ui/actions");
});

test("全局快捷键检索图标、表情与指南", async ({ page }) => {
  await page.goto("guide");
  await page.keyboard.press("Meta+k");
  let search = page.getByRole("dialog", { name: "全局检索" });
  await expect(search.getByRole("textbox")).toBeFocused();
  await search.getByRole("textbox").fill("微信");
  await search.getByRole("textbox").press("Enter");
  await expect(page.getByRole("dialog", { name: "微信" })).toBeVisible();
  await expect(page).toHaveURL(/\/icons$/);
  await page.keyboard.press("Escape");
  await expect(gallery(page).getByRole("button", { name: "微信 WeChatIcon" })).toBeFocused();

  await page.keyboard.press("Control+k");
  search = page.getByRole("dialog", { name: "全局检索" });
  await search.getByRole("textbox").fill("DONE");
  await search.getByRole("textbox").press("Enter");
  await expect(page.getByRole("dialog", { name: "DONE", exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/emoji$/);
  await page.keyboard.press("Escape");
  await expect(gallery(page, "表情预览网格").getByRole("button", { name: /DONE.*:done:/ })).toBeFocused();

  await page.keyboard.press("Control+k");
  await search.getByRole("textbox").fill("来源与许可");
  await search.getByRole("textbox").press("Enter");
  await expect(page.getByRole("heading", { name: "分类与维护", level: 1 })).toBeVisible();
});

test("主题切换同步根节点与 App 图标变体，刷新后保留", async ({ page }) => {
  await page.goto("./");
  const root = page.locator("html");
  const line = page.getByRole("button", { name: "Line App 图标" }).locator("img");
  const headerIcon = page.getByRole("banner").locator("img");
  const galleryIcon = page.getByRole("button", { name: "lec-icons App 图标" }).locator("img");
  const favicon = page.locator('link[rel="icon"]');
  async function expectBrand(variant: "default" | "dark") {
    await expect(galleryIcon).toHaveAttribute("src", new RegExp("lec-icons-" + variant));
    const url = await galleryIcon.getAttribute("src");
    await expect(headerIcon).toHaveAttribute("src", url!);
    await expect(favicon).toHaveAttribute("href", url!);
  }
  await expectBrand("default");
  const switcher = page.getByRole("radiogroup", { name: "切换文档站主题" });
  await expect(line).toHaveAttribute("src", /line-default/);
  await switcher.getByRole("radio", { name: "深色" }).click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(line).toHaveAttribute("src", /line-dark/);
  await expectBrand("dark");
  await page.reload();
  await expectBrand("dark");
  await expect(root).toHaveAttribute("data-theme", "dark");
  await switcher.getByRole("radio", { name: "浅色" }).click();
  await expect(root).toHaveAttribute("data-theme", "light");
  await expectBrand("default");
  await expect(line).toHaveAttribute("src", /line-default/);
});

test("吸顶导航根据滚动与减弱透明度偏好切换材质", async ({ page, context }) => {
  await page.goto("./");
  const header = page.getByRole("banner");
  await expect(header).not.toHaveAttribute("data-scrolled", "");
  await page.evaluate(() => window.scrollTo(0, 100));
  await expect(header).toHaveAttribute("data-scrolled", "");
  await expect(header).toHaveCSS("backdrop-filter", "blur(18px) saturate(1.65)");
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
  await expect(header).toHaveCSS("backdrop-filter", "none");
});

test("3D 表情资产、尺寸、分类、混排与四种引用方式", async ({ page }) => {
  await page.goto("emoji");
  const grid = gallery(page, "表情预览网格");
  await expect(page.getByRole("heading", { name: "让文字更有表情。", level: 1 })).toBeVisible();
  await expectImagesLoaded(grid.locator("img"), 90);
  await expectImagesLoaded(page.locator('[aria-label="混排预览"] img'), 4);
  const playground = page.getByRole("textbox", { name: "表情混排文本" });
  await playground.fill("Hello [DONE] :fire: 🙂");
  await expect(page.locator('[aria-label="混排预览"]')).toContainText("Hello");
  await expectImagesLoaded(page.locator('[aria-label="混排预览"] img'), 3);
  await page.getByRole("tab", { name: "52px" }).click();
  await expect(grid.getByRole("img", { name: "DONE", exact: true })).toHaveAttribute("height", "52");
  await page.getByRole("button", { name: /Lec 定制 3D/ }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 10 个");
  await page.getByRole("textbox", { name: "搜索表情" }).fill("DONE");
  const tile = grid.getByRole("button", { name: /DONE.*:done:/ });
  await tile.click();
  const dialog = page.getByRole("dialog", { name: "DONE", exact: true });
  await expect(dialog.locator("pre")).toContainText("getEmojiAssetUrl");
  await chooseImport(dialog, "emojiKeyMap");
  await expect(dialog.locator("pre")).toContainText('emojiKeyMap["DONE"]');
  await chooseImport(dialog, "原始素材直引");
  await expect(dialog.locator("pre")).toContainText("@lec-space/icons/assets/emoji/custom/lec-done.png");
  await chooseImport(dialog, "Key 与标记速查");
  await expect(dialog.locator("pre")).toContainText("Lec_Emoji_Done_0");
  await page.keyboard.press("Escape");
  await expect(tile).toBeFocused();
});

test("使用指南与维护页支持直达、页内目录与翻页", async ({ page }) => {
  await page.goto("guide");
  await expect(page.getByRole("heading", { level: 1, name: "快速开始" })).toBeVisible();
  await expect(page.locator("pre").filter({ hasText: "WeChatIcon" })).toContainText("@lec-space/icons/platforms");
  await page.getByRole("navigation", { name: "本页目录" }).getByRole("link", { name: "使用 3D 表情" }).click();
  await expect(page).toHaveURL(/\/guide#emoji$/);
  await page.getByRole("navigation", { name: "上下篇文档" }).getByRole("link", { name: /分类与维护/ }).click();
  await expect(page).toHaveURL(/\/organization$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: "分类与维护" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Simple Icons" })).toBeVisible();
});

test.describe("390 × 844 移动端深色与减弱动效", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: "dark", reducedMotion: "reduce" });

  test("无横向溢出，抽屉导航与详情均在视口内", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator("html")).toHaveCSS("color-scheme", "light dark");
    expect(await page.evaluate(() => matchMedia("(prefers-color-scheme: dark)").matches)).toBe(true);
    const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth);
    expect(await noOverflow()).toBe(true);
    expect(await page.getByRole("textbox", { name: "搜索图标" }).evaluate((input) => getComputedStyle(input).fontSize)).toBe("16px");

    await page.getByRole("button", { name: "打开导航目录" }).click();
    const drawer = page.getByRole("dialog", { name: "文档导航" });
    await expect(drawer).toBeInViewport({ ratio: 0.99 });
    await drawer.getByRole("link", { name: "社区与平台 36" }).click();
    await expect(drawer).toHaveCount(0);
    await expect(page.getByRole("main").getByRole("status")).toHaveText("显示 36 个");
    await gallery(page).getByRole("button", { name: "微信 WeChatIcon" }).click();
    const dialog = page.getByRole("dialog", { name: "微信" });
    await expect(dialog).toBeInViewport({ ratio: 0.99 });
    await chooseImport(dialog, "分类入口");
    await expect(dialog.locator("pre")).toContainText("@lec-space/icons/platforms");
    await dialog.getByRole("button", { name: "关闭详情" }).click();
    await expect(dialog).toHaveCount(0);
    await page.getByRole("button", { name: "打开导航目录" }).click();
    await drawer.getByRole("link", { name: "快速开始" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "快速开始" })).toBeVisible();
    expect(await noOverflow()).toBe(true);
  });
});
