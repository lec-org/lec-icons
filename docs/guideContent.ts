type Block =
  | { type: "paragraph"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "steps"; items: string[] };

interface DocPage {
  title: string;
  description: string;
  sections: { id: string; title: string; blocks: Block[] }[];
}

export const DOC_PAGES: Record<"guide" | "organization", DocPage> = {
  "guide": {
    "title": "快速开始",
    "description": "安装图标包，在 React、Vue 或工作区项目中引用图标和 3D 表情。",
    "sections": [
      {
        "id": "install",
        "title": "从 npm 安装",
        "blocks": [
          {
            "type": "code",
            "lang": "sh",
            "code": "npm install @lec-space/icons@1.4.0"
          },
          {
            "type": "paragraph",
            "text": "npm 发布包提供编译后的 ESM、类型声明、原始素材与许可证；消费项目无需编译本库的 TSX 源码。"
          },
          {
            "type": "paragraph",
            "text": "`@lec-space/icons` 可以从 npm 安装，也可以在 Lec Platform 工作区内引用。当前收录 114 枚品牌图标、57 枚界面图标和 90 枚 3D 表情。React 项目可以使用组件，Vue 或纯图片场景可以引入品牌原始素材。"
          }
        ]
      },
      {
        "id": "workspace",
        "title": "在 workspace 中接入",
        "blocks": [
          {
            "type": "paragraph",
            "text": "在应用的 `package.json` 中添加依赖，然后在 Lec Platform 根目录运行 `pnpm install`。"
          },
          {
            "type": "code",
            "lang": "json",
            "code": "{\n  \"dependencies\": {\n    \"@lec-space/icons\": \"workspace:*\"\n  }\n}"
          }
        ]
      },
      {
        "id": "unified",
        "title": "从统一入口引入",
        "blocks": [
          {
            "type": "code",
            "lang": "tsx",
            "code": "import { PythonIcon, ReactIcon, Search, Settings } from '@lec-space/icons';\n\nexport function Toolbar() {\n  return (\n    <div>\n      <PythonIcon size={20} />\n      <span>Python</span>\n      <ReactIcon size={24} title=\"React\" />\n      <button aria-label=\"搜索\"><Search size={18} /></button>\n      <button aria-label=\"设置\"><Settings size={18} /></button>\n    </div>\n  );\n}"
          },
          {
            "type": "paragraph",
            "text": "品牌组件以 `Icon` 结尾，界面组件沿用 Lucide 名称。点击图标库里的任意图标，可以查看准确的导出名。"
          }
        ]
      },
      {
        "id": "categories",
        "title": "从分类入口引入",
        "blocks": [
          {
            "type": "paragraph",
            "text": "原始素材和 React 组件使用相同的分类目录。"
          },
          {
            "type": "code",
            "lang": "tsx",
            "code": "import { LecStudioIcon, LineIcon, OrbitIcon, SsoIcon, DocIcon, DevtronIcon, LecUiIcon, LecIconsIcon } from '@lec-space/icons/products';\nimport { PythonIcon, CppIcon } from '@lec-space/icons/languages';\nimport { ReactIcon, NestJsIcon } from '@lec-space/icons/frameworks';\nimport { PostgreSqlIcon } from '@lec-space/icons/databases';\nimport { GitHubIcon, DockerIcon } from '@lec-space/icons/tools';\nimport { WeChatIcon } from '@lec-space/icons/platforms';\n\nimport { Search, Copy } from '@lec-space/icons/ui/actions';\nimport { ArrowLeft, House } from '@lec-space/icons/ui/navigation';\nimport { CircleCheck } from '@lec-space/icons/ui/status';"
          },
          {
            "type": "paragraph",
            "text": "「社区与平台」分类收录微信、QQ、抖音 / TikTok、哔哩哔哩、小红书、X、Discord、Telegram、LeetCode 等 36 枚国内与全球常用社区平台品牌图标。也可以直接引入单个品牌组件。统一入口和单图标入口均支持构建工具按需裁剪。"
          },
          {
            "type": "code",
            "lang": "tsx",
            "code": "import { PythonIcon } from '@lec-space/icons/icons/python';"
          }
        ]
      },
      {
        "id": "assets",
        "title": "使用原始 SVG 或 PNG",
        "blocks": [
          {
            "type": "paragraph",
            "text": "在 Vite 项目中，可以直接把品牌素材作为图片 URL 引入。"
          },
          {
            "type": "code",
            "lang": "tsx",
            "code": "import pythonUrl from '@lec-space/icons/assets/languages/python.svg';\nimport cangjieUrl from '@lec-space/icons/assets/languages/cangjie.png';\nimport lineAppIconUrl from '@lec-space/icons/assets/products/app-icons/line-default.png';\nimport lecUiMarkUrl from '@lec-space/icons/assets/products/lec-ui-mark.svg';\n\n<img src={pythonUrl} width={24} height={24} alt=\"Python\" />\n<img src={cangjieUrl} width={24} height={24} alt=\"仓颉\" />\n<img src={lineAppIconUrl} width={64} height={64} alt=\"Line App Icon\" />\n<img src={lecUiMarkUrl} width={24} height={24} alt=\"lec-space/ui\" />"
          },
          {
            "type": "paragraph",
            "text": "在 Vue 中使用同一份素材。"
          },
          {
            "type": "code",
            "lang": "vue",
            "code": "<script setup lang=\"ts\">\nimport pythonUrl from '@lec-space/icons/assets/languages/python.svg';\n</script>\n\n<template>\n  <img :src=\"pythonUrl\" alt=\"Python\" width=\"24\" height=\"24\" />\n</template>"
          },
          {
            "type": "paragraph",
            "text": "仓颉来源提供的是 PNG，包内保留原始格式。已有的 `@lec-space/icons/assets/python.svg` 等短路径也继续可用。"
          }
        ]
      },
      {
        "id": "props",
        "title": "尺寸、颜色与名称",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "属性或场景",
              "用法"
            ],
            "rows": [
              [
                "品牌图标大小",
                "`size={20}`，也接受 `\"1.5em\"`，默认 20px"
              ],
              [
                "单独指定宽高",
                "`width={32} height={24}`"
              ],
              [
                "品牌图标颜色",
                "保留原始品牌配色"
              ],
              [
                "界面图标颜色",
                "用 CSS `color` 或 Lucide 的 `color` 属性"
              ],
              [
                "旁边已有文字",
                "品牌图标默认作为装饰隐藏"
              ],
              [
                "独立品牌图标",
                "设置 `title=\"Python\"` 或 `aria-label=\"Python\"`"
              ],
              [
                "图标按钮",
                "把操作名称放在按钮的 `aria-label` 上"
              ]
            ]
          },
          {
            "type": "code",
            "lang": "tsx",
            "code": "import { PythonIcon, Search } from '@lec-space/icons';\n\n<PythonIcon size={24} title=\"Python\" />\n<Search size={20} color=\"currentColor\" strokeWidth={1.75} />"
          },
          {
            "type": "paragraph",
            "text": "图标库支持明暗主题。自动模式为原色品牌图标提供浅色底板，界面图标随主题变化；也可以指定浅底或深底进行对照。应用可以根据自己的背景选择图标的展示底色。"
          }
        ]
      },
      {
        "id": "catalog",
        "title": "查看清单",
        "blocks": [
          {
            "type": "paragraph",
            "text": "数量、名称和分类都来自包内清单。"
          },
          {
            "type": "code",
            "lang": "ts",
            "code": "import { iconCatalog, iconCategories } from '@lec-space/icons/catalog';\nimport { uiCatalog, uiIconNames } from '@lec-space/icons/ui';\n\nconst databases = iconCatalog.filter((icon) => icon.category === 'database');\nconst actions = uiCatalog.filter((icon) => icon.category === 'actions');"
          }
        ]
      },
      {
        "id": "emoji",
        "title": "使用 3D 表情",
        "blocks": [
          {
            "type": "paragraph",
            "text": "表情入口提供静态资源 URL、Key 映射以及混排分词，支持 Unicode、方括号标记和 shortcode。"
          },
          {
            "type": "code",
            "lang": "tsx",
            "code": "import { emojiKeyMap, getEmojiAssetUrl, parseEmojiTokens } from '@lec-space/icons/emoji';\n\nconst doneUrl = getEmojiAssetUrl(emojiKeyMap.DONE);\nconst tokens = parseEmojiTokens('上线顺利 🚀 [DONE] [牛] :fire:');"
          }
        ]
      }
    ]
  },
  "organization": {
    "title": "分类与维护",
    "description": "了解图标目录、素材来源，以及新增和验证图标的流程。",
    "sections": [
      {
        "id": "structure",
        "title": "文件夹结构",
        "blocks": [
          {
            "type": "code",
            "lang": "text",
            "code": "packages/icons/\n├── assets/\n│   ├── products/         # LEC 工作室与旗下产品定稿矢量，及 app-icons/ 液态玻璃 PNG\n│   ├── languages/        # 语言、HTML 与 CSS\n│   ├── frameworks/       # 框架、运行时与构建工具\n│   ├── databases/        # 数据库与缓存\n│   ├── tools/            # 开发、版本管理与部署\n│   ├── platforms/        # 社区与平台\n│   └── emoji/            # Fluent 3D 与 LEC 原创表情\n├── src/\n│   ├── brand/\n│   │   ├── products/\n│   │   ├── languages/\n│   │   ├── frameworks/\n│   │   ├── databases/\n│   │   ├── tools/\n│   │   └── platforms/\n│   ├── ui/\n│   │   ├── navigation/\n│   │   ├── actions/\n│   │   ├── status/\n│   │   ├── files/\n│   │   ├── communication/\n│   │   └── system/\n│   ├── emoji/\n│   ├── IconBase.tsx\n│   ├── catalog.ts\n│   └── index.ts\n├── categories.json\n├── icons.json\n├── ui-icons.json\n├── emoji.json\n├── licenses/\n└── docs/                 # React + Vite + @lec-space/ui 文档站"
          },
          {
            "type": "table",
            "headers": [
              "分类目录",
              "收录范围"
            ],
            "rows": [
              [
                "products",
                "乐程软件工作室（A 原貌）与 Line、Orbit、SSO、Doc、devtron、lec-space/ui、lec-icons 定稿图标及 App Icon PNG"
              ],
              [
                "languages",
                "C、C++、Python、Java、Zig、仓颉等语言与网页基础标识"
              ],
              [
                "frameworks",
                "React、Vue、NestJS、Bun、Vite 等框架与运行时"
              ],
              [
                "databases",
                "PostgreSQL、MySQL、MongoDB、Redis、SQLite"
              ],
              [
                "tools",
                "Git、GitHub、Docker、Kubernetes、VS Code 等工具"
              ],
              [
                "platforms",
                "微信、QQ、抖音 / TikTok、快手、哔哩哔哩、小红书、知乎、稀土掘金、微博、Gitee、CSDN、V2EX、X、Discord、Telegram、YouTube、Slack、LeetCode、Codeforces 等 36 枚社区与平台图标"
              ],
              [
                "ui/navigation",
                "方向、页面入口与跳转"
              ],
              [
                "ui/actions",
                "搜索、编辑、复制、上传、下载与执行"
              ],
              [
                "ui/status",
                "成功、警告、等待与状态提示"
              ],
              [
                "ui/files",
                "文件、代码、题目与列表"
              ],
              [
                "ui/communication",
                "通知、邮件与成员"
              ],
              [
                "ui/system",
                "时间、硬件、配色与终端"
              ]
            ]
          }
        ]
      },
      {
        "id": "brand",
        "title": "新增品牌图标",
        "blocks": [
          {
            "type": "steps",
            "items": [
              "把原始素材放入相应的 `assets/<分类>/` 文件夹。",
              "在 `icons.json` 添加名称、组件名、分类、文件路径、来源和许可。",
              "运行生成命令，更新 React 组件、分类入口和导出映射。",
              "检查图标预览，再运行类型检查与测试。"
            ]
          },
          {
            "type": "code",
            "lang": "sh",
            "code": "pnpm --filter @lec-space/icons generate\npnpm --filter @lec-space/icons typecheck\npnpm --filter @lec-space/icons test\npnpm icons:build"
          },
          {
            "type": "paragraph",
            "text": "生成器为渐变、遮罩和裁剪引用分配实例级 ID，确保多个相同图标同时出现时正确显示。应用运行时使用仓库里的本地素材。"
          }
        ]
      },
      {
        "id": "interface",
        "title": "新增界面图标",
        "blocks": [
          {
            "type": "paragraph",
            "text": "在 `ui-icons.json` 中填写 Lucide 的导出名、中文名称和界面分类，再运行 `generate`。生成器会更新对应的 `src/ui/<分类>/index.ts`、清单和统一入口。"
          }
        ]
      },
      {
        "id": "categories",
        "title": "新增分类",
        "blocks": [
          {
            "type": "paragraph",
            "text": "分类定义放在 `categories.json`，其中 `id` 用于清单筛选，`folder` 用于目录和分类导入路径。更改现有分类时保持 `id` 稳定，可以让已有筛选代码继续使用。"
          }
        ]
      },
      {
        "id": "docs",
        "title": "文档站",
        "blocks": [
          {
            "type": "paragraph",
            "text": "以下命令在 Lec Platform 根目录执行。"
          },
          {
            "type": "code",
            "lang": "sh",
            "code": "pnpm icons:dev       # http://127.0.0.1:5175\npnpm icons:build     # 生成静态站点\npnpm icons:preview   # 预览构建结果"
          },
          {
            "type": "paragraph",
            "text": "站点使用 React 19、Vite、Sass CSS Modules 和 `@lec-space/ui`，根入口位于 `docs/main.tsx`。图标直接渲染 React 组件，统计和分类来自包内清单。站点可作为静态文件发布。"
          },
          {
            "type": "paragraph",
            "text": "独立检出图标仓后，从仓库根目录运行以下命令。"
          },
          {
            "type": "code",
            "lang": "sh",
            "code": "pnpm install --frozen-lockfile\npnpm --filter @lec-space/icons build\npnpm --filter @lec-space/icons-docs dev\nDOCS_BASE_PATH=/lec-icons/ pnpm --filter @lec-space/icons-docs build"
          },
          {
            "type": "paragraph",
            "text": "构建产物位于 `docs/dist/`，包含供 GitHub Pages 处理子路径访问的 `404.html`。部署到根路径时可省略 `DOCS_BASE_PATH`。"
          }
        ]
      },
      {
        "id": "licenses",
        "title": "来源与许可",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Devicon 品牌 SVG 的来源保存在 `icons.json`。界面图标由 Lucide 提供。仓颉素材来自官方编辑器扩展，保留原始 PNG 和许可说明。"
          },
          {
            "type": "table",
            "headers": [
              "来源",
              "适用内容",
              "许可"
            ],
            "rows": [
              [
                "[Devicon](https://github.com/devicons/devicon)",
                "清单标注的品牌 SVG",
                "MIT"
              ],
              [
                "[Simple Icons](https://simpleicons.org/)",
                "社区与平台路径",
                "CC0-1.0"
              ],
              [
                "[Lucide](https://lucide.dev/)",
                "界面图标",
                "ISC / Feather MIT"
              ],
              [
                "[Fluent Emoji](https://github.com/microsoft/fluentui-emoji)",
                "Fluent 3D 表情",
                "MIT"
              ],
              [
                "[仓颉官方扩展](https://marketplace.visualstudio.com/items?itemName=Huawei.Cangjie)",
                "仓颉原始 PNG",
                "Apache-2.0"
              ],
              [
                "[LEC 软件工作室](https://github.com/lec-org)",
                "原创品牌与 LEC 3D 表情",
                "以对应清单为准"
              ],
              [
                "[Devtron](https://github.com/devtron-labs/dashboard)",
                "devtron 改编图标",
                "Apache-2.0"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "具体许可文本随包放在 `licenses/`。页面中的图标详情也提供来源链接和许可名称。第三方品牌标识的使用仍应遵守其品牌规范。"
          }
        ]
      }
    ]
  }
};
