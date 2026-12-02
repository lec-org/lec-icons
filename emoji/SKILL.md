---
name: add-lec-emoji
description: 为 @lec-space/icons/emoji 新增 Microsoft Fluent Emoji 3D 表情或 LEC 原创无边框/小黄脸举牌 3D 表情的标准工作流（含下载脚本、AI 生图规范、透明底精抠与清单元数据同步）。
---

# 新增 LEC 3D 表情指南（`@lec-space/icons/emoji`）

本技能指导如何在 `packages/icons` 中规范新增表情，保证视觉风格（Microsoft Fluent Emoji 3D 充气软胶质感）、透明底质量、命名规则、版权声明与导出类型 100% 一致。

## 目录与文件约定

- `emoji.json`：唯一真相清单（含 `categories` 与 `emojis`）
- `assets/emoji/fluent-3d/<hex>.webp`：微软 Fluent Emoji 3D 官方开源素材（MIT License）
- `assets/emoji/custom/lec-<slug>.png`：LEC 原创 3D 透明底素材（`128px` 高度，自动按宽比裁切）
- `src/emoji/catalog.ts`：由 `emoji/scripts/sync-emoji.ts` 自动生成，**切勿手改**
- `src/emoji/index.ts`：统一查询、资源 URL 与文本分词入口（`@lec-space/icons/emoji`）
- `emoji/scripts/`：本地工具脚本目录
  - `fetch-fluent-3d.py`：下载 Fluent Emoji 3D WebP 并打印 `emoji.json` 模板
  - `matte-3d.m` + `matte-3d.sh`：纯白底精抠透明底、反向去白边、保护举牌白字与统一裁切
  - `sync-emoji.ts`：校验所有素材存在性与唯一性，生成 `src/emoji/catalog.ts`

---

## 流程 A：新增 Microsoft Fluent Emoji 3D 表情（标准 Unicode）

1. **拉取官方 3D WebP 素材**：
   在 `packages/icons` 根目录运行（可直接传 Emoji 字符或 Unicode hex 码点）：
   ```sh
   python3 emoji/scripts/fetch-fluent-3d.py 🚀 1f44d ❤️
   ```
   脚本会自动从 npmmirror / jsDelivr 拉取 `assets/emoji/fluent-3d/<hex>.webp`，并在终端打印真实像素尺寸与 `emoji.json` 模板。

2. **将条目追加到 `emoji.json`**：
   - `key`：遵循飞书风格命名 `Lec_Emoji_<PascalName>_0`（如 `"Lec_Emoji_Rocket_0"`），末尾 `_0` 为视觉版本号，必须全局唯一。
   - `label`：极简地道中文短名（2~4 字，如 `"起飞"`、`"撒花"`、`"捂脸"`），必须全局唯一，将自动生成 `emojiKeyMap[label] = key` 与 `[label]` 标记。
   - `shortcode`：小写蛇形短码（如 `":rocket:"`），必须全局唯一。
   - `unicode`：对应原生 Unicode 字符（如 `"🚀"`）。
   - `category`：必须是 `emoji.json` 中已定义的分类之一（`custom` / `collab` / `emotion` / `state` / `work`）。
   - `keywords`：补充中文同义词、口语别名，便于 `EmojiPicker` 搜索。

3. **同步代码并验收**（见下文「同步与验收」）。

---

## 流程 B：新增 LEC 自制 3D 表情（无边框立体字 / 小黄脸举牌 / 无框符号）

当标准 Unicode Emoji 中没有目标表达，或官方造型不够满意时（如 `OK`、`YES`、`NO`、`DONE`、`LGTM`、`牛`、无框绿勾/红叉），采用 **AI 真 3D 渲染 + 本地精抠透明底** 流程：

### 1. 生图规范与统一 Prompt 模板

生成 `1:1` 正方形纯平纯白背景（`#FFFFFF`，**严禁地面阴影、投影、外光晕或装饰白边**）的高清原图：

- **模板 1：无边框 3D 充气立体字（英文单词 / 汉字 / 数字）**
  - 主体：仅目标字符，英文采用微右倾圆润粗体字，中文采用**特粗/超粗圆体**（笔画宽约占字宽 20%，保证 18~20px 小图依然饱满醒目）。
  - 材质：完全对齐 Microsoft Fluent Emoji 3D 充气软胶/果冻塑料质感，鲜亮高明度渐变（**暗色模式避坑：底部最深色也不要用暗蓝/黑灰，优先高明度渐变**）。
  - 构图：正交正面平视、绝对居中、四周留白 12%~15%，纯平纯白背景 `#FFFFFF`，无边框无投影。

- **模板 2：1:1 小黄脸举牌（如 `DONE` / `LGTM` / `GET` / `THANKS`）**
  - 主体：上半部占 ~52% 为 Fluent Emoji 3D 暖黄色小黄脸（带对应神态与柔和腮红），下半部占 ~48% 紧贴前方为圆角厚实的彩色 3D 软胶横牌，正中印有纯白色粗壮微斜体微浮雕大写英文。
  - 构图：左右基本等宽形成紧凑 1:1 单图标，纯平纯白背景 `#FFFFFF`，无投影。

- **模板 3：无方框粗圆 3D 符号（如 `绿勾 ✓` / `红叉 ✕`）**
  - 主体：粗壮圆润胶囊端点 3D 符号本身，严禁出现外框、方框或圆形底板，纯平纯白背景 `#FFFFFF`。

### 2. 运行本地精抠透明底脚本

使用 `emoji/scripts/matte-3d.sh` 自动完成纯白背景抠图、边缘反向去白边（确保暗色主题零白边）与统一尺寸裁切：

- **无边框立体字 / 镂空符号（需要清理 O/D/P 内部白洞，第 5 参数为 `1`）**：
  ```sh
  bash emoji/scripts/matte-3d.sh /path/to/raw.jpg lec-ok 128 0.06 1
  ```
- **小黄脸举牌 / 内部含纯白图案或白字（必须传 `0` 保护内部白字！）**：
  ```sh
  bash emoji/scripts/matte-3d.sh /path/to/raw.jpg lec-done 128 0.05 0
  ```

输出文件会自动写入 `assets/emoji/custom/<id>.png`，终端会打印最终像素尺寸（`width x height`），请如实填入 `emoji.json`。

### 3. 登记进 `emoji.json`

```json
{
  "key": "Lec_Emoji_Example_0",
  "label": "示例",
  "unicode": null,
  "shortcode": ":example:",
  "category": "custom",
  "kind": "custom-3d",
  "file": "emoji/custom/lec-example.png",
  "width": 128,
  "height": 128,
  "keywords": ["示例", "example"],
  "license": "MIT",
  "source": "LEC Original 3D"
}
```
> 若自制表情用于替换某个标准 Unicode 表情（例如无框绿勾替换 `✅`），填写对应 `"unicode": "✅"` 即可；否则填 `null`，业务统一存 `Lec_Emoji_*_0` Key 或 `[中文短名]`。

---

## 同步、校验与发布

每次改动 `emoji.json` 或新增表情素材后，在 `packages/icons` 根目录依次执行：

```sh
# 1. 校验素材完整性与唯一性，并重新生成 src/emoji/catalog.ts
bun emoji/scripts/sync-emoji.ts

# 2. 类型检查、构建产物与运行单元测试（含 emoji 资产与解析测试）
pnpm typecheck
pnpm build
bun test ./test

# 3. 本地验证 VitePress 图标站 /emoji 页面渲染正常
pnpm --filter @lec-space/icons-docs build
```

最后先在 `packages/icons` 子仓提交并推送到 `main`，再按平台规范更新根仓 `lec-platform` 的子模块引用。
