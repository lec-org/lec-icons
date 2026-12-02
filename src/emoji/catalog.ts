/** 由 emoji/scripts/sync-emoji.ts 从 emoji.json 自动生成，请勿手动编辑。 */

export interface EmojiCategoryMeta {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export type EmojiKind = 'fluent-3d' | 'custom-3d';

export interface EmojiItem {
  readonly key: EmojiKey;
  readonly label: EmojiLabel;
  readonly unicode: string | null;
  readonly shortcode: EmojiShortcode;
  readonly category: EmojiCategory;
  readonly kind: EmojiKind;
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly keywords: readonly string[];
  readonly license: string;
  readonly source: string;
}

export const emojiCategories = [
  {
    "id": "custom",
    "label": "Lec 定制 3D",
    "description": "自制 3D 小黄脸举牌与无边框立体字（OK / YES / NO / +1 / -1 / GET / DONE / LGTM / THANKS / 牛）"
  },
  {
    "id": "collab",
    "label": "高频协作",
    "description": "文档评论与团队沟通最常用的点赞、通过、否决与互动手势"
  },
  {
    "id": "emotion",
    "label": "常用情绪",
    "description": "覆盖笑哭、感动、思考、惊讶、大哭、委屈、震惊等高频情绪表达"
  },
  {
    "id": "state",
    "label": "进阶与研发状态",
    "description": "融化、叹气、偷瞄、Code Review 审视、摸鱼、寄了、小丑、在看等年轻化表达"
  },
  {
    "id": "work",
    "label": "文档与日常物品",
    "description": "庆祝、上线起飞、灵感、DDL、奖杯、咖啡奶茶、红包等协作日常元素"
  }
] as const;

/** 参考飞书表情映射结构：中文短描述 -> Lec_Emoji_<Name>_0 语义 Key。 */
export const emojiKeyMap = {
  "666": "Lec_Emoji_Awesome_0",
  "OK": "Lec_Emoji_OK_0",
  "YES": "Lec_Emoji_Yes_0",
  "NO": "Lec_Emoji_No_0",
  "+1": "Lec_Emoji_PlusOne_0",
  "-1": "Lec_Emoji_MinusOne_0",
  "GET": "Lec_Emoji_Get_0",
  "DONE": "Lec_Emoji_Done_0",
  "LGTM": "Lec_Emoji_Lgtm_0",
  "THANKS": "Lec_Emoji_Thanks_0",
  "牛": "Lec_Emoji_Niu_0",
  "赞": "Lec_Emoji_Thumbsup_0",
  "好的": "Lec_Emoji_OkHand_0",
  "谢谢": "Lec_Emoji_Pray_0",
  "加油": "Lec_Emoji_Fighting_0",
  "鼓掌": "Lec_Emoji_Applaud_0",
  "握手": "Lec_Emoji_Shake_0",
  "比心": "Lec_Emoji_FingerHeart_0",
  "敬礼": "Lec_Emoji_Salute_0",
  "通过": "Lec_Emoji_Check_0",
  "不通过": "Lec_Emoji_Cross_0",
  "满分": "Lec_Emoji_Hundred_0",
  "火": "Lec_Emoji_Fire_0",
  "踩": "Lec_Emoji_Thumbsdown_0",
  "再见": "Lec_Emoji_Wave_0",
  "耶": "Lec_Emoji_Yeah_0",
  "微笑": "Lec_Emoji_Smile_0",
  "害羞": "Lec_Emoji_Shy_0",
  "大笑": "Lec_Emoji_Laugh_0",
  "呲牙": "Lec_Emoji_Grin_0",
  "哈哈": "Lec_Emoji_Joyful_0",
  "笑哭": "Lec_Emoji_Lol_0",
  "捂脸": "Lec_Emoji_Facepalm_0",
  "感动": "Lec_Emoji_Touched_0",
  "送心": "Lec_Emoji_Love_0",
  "爱慕": "Lec_Emoji_Drool_0",
  "惊喜": "Lec_Emoji_Wow_0",
  "飞吻": "Lec_Emoji_Smooch_0",
  "偷笑": "Lec_Emoji_Chuckle_0",
  "吐舌": "Lec_Emoji_Tongue_0",
  "酷": "Lec_Emoji_ShowOff_0",
  "思考": "Lec_Emoji_Thinking_0",
  "疑惑": "Lec_Emoji_What_0",
  "翻白眼": "Lec_Emoji_RollEyes_0",
  "尬笑": "Lec_Emoji_Embarrassed_0",
  "大哭": "Lec_Emoji_Wail_0",
  "委屈": "Lec_Emoji_Wronged_0",
  "发怒": "Lec_Emoji_Angry_0",
  "震惊": "Lec_Emoji_Shocked_0",
  "裂开": "Lec_Emoji_Explode_0",
  "惊呆": "Lec_Emoji_Gasp_0",
  "融化": "Lec_Emoji_Melt_0",
  "叹气": "Lec_Emoji_Sigh_0",
  "倒脸": "Lec_Emoji_UpsideDown_0",
  "红脸": "Lec_Emoji_Blush_0",
  "嘘": "Lec_Emoji_Shhh_0",
  "闭嘴": "Lec_Emoji_Silent_0",
  "无语": "Lec_Emoji_Speechless_0",
  "汗": "Lec_Emoji_Sweat_0",
  "鼾睡": "Lec_Emoji_Sleep_0",
  "哈欠": "Lec_Emoji_Yawn_0",
  "生病": "Lec_Emoji_Sick_0",
  "吐": "Lec_Emoji_Puke_0",
  "晕": "Lec_Emoji_Dizzy_0",
  "骷髅": "Lec_Emoji_Skull_0",
  "小丑": "Lec_Emoji_Clown_0",
  "机智": "Lec_Emoji_Smart_0",
  "看": "Lec_Emoji_Glance_0",
  "击掌": "Lec_Emoji_HighFive_0",
  "偷看": "Lec_Emoji_Peek_0",
  "审视": "Lec_Emoji_Review_0",
  "撒花": "Lec_Emoji_Party_0",
  "庆祝": "Lec_Emoji_Celebrate_0",
  "起飞": "Lec_Emoji_Rocket_0",
  "灵光一闪": "Lec_Emoji_Witty_0",
  "置顶": "Lec_Emoji_Pin_0",
  "闹钟": "Lec_Emoji_Alarm_0",
  "公告": "Lec_Emoji_Notice_0",
  "奖杯": "Lec_Emoji_Trophy_0",
  "文档": "Lec_Emoji_Book_0",
  "讨论": "Lec_Emoji_Chat_0",
  "日程": "Lec_Emoji_Calendar_0",
  "搬砖": "Lec_Emoji_Code_0",
  "咖啡": "Lec_Emoji_Coffee_0",
  "奶茶": "Lec_Emoji_BubbleTea_0",
  "蛋糕": "Lec_Emoji_Cake_0",
  "礼物": "Lec_Emoji_Gift_0",
  "爱心": "Lec_Emoji_Heart_0",
  "玫瑰": "Lec_Emoji_Rose_0",
  "红包": "Lec_Emoji_RedEnvelope_0"
} as const;

export const emojiCatalog = [
  {
    "key": "Lec_Emoji_OK_0",
    "label": "OK",
    "unicode": null,
    "shortcode": ":ok:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-ok.png",
    "width": 220,
    "height": 128,
    "keywords": [
      "OK",
      "收到",
      "好的",
      "没问题"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Yes_0",
    "label": "YES",
    "unicode": null,
    "shortcode": ":yes:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-yes.png",
    "width": 250,
    "height": 128,
    "keywords": [
      "YES",
      "赞同",
      "同意",
      "没问题"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_No_0",
    "label": "NO",
    "unicode": null,
    "shortcode": ":no:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-no.png",
    "width": 227,
    "height": 128,
    "keywords": [
      "NO",
      "拒绝",
      "不行",
      "否定"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_PlusOne_0",
    "label": "+1",
    "unicode": null,
    "shortcode": ":plus1:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-plus1.png",
    "width": 168,
    "height": 128,
    "keywords": [
      "+1",
      "附议",
      "加一",
      "同意"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_MinusOne_0",
    "label": "-1",
    "unicode": null,
    "shortcode": ":minus1:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-minus1.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "-1",
      "反对",
      "减一"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Get_0",
    "label": "GET",
    "unicode": null,
    "shortcode": ":get:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-get.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "GET",
      "收到",
      "明白了",
      "get"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Done_0",
    "label": "DONE",
    "unicode": null,
    "shortcode": ":done:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-done.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "DONE",
      "搞定",
      "完成",
      "done"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Lgtm_0",
    "label": "LGTM",
    "unicode": null,
    "shortcode": ":lgtm:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-lgtm.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "LGTM",
      "通过评审",
      "代码通过",
      "lgtm"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Thanks_0",
    "label": "THANKS",
    "unicode": null,
    "shortcode": ":thanks:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-thanks.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "THANKS",
      "感谢",
      "谢谢",
      "thx"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Niu_0",
    "label": "牛",
    "unicode": null,
    "shortcode": ":niu:",
    "category": "custom",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-niu.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "牛",
      "太强了",
      "厉害",
      "牛逼"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Thumbsup_0",
    "label": "赞",
    "unicode": "👍",
    "shortcode": ":thumbsup:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f44d.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "赞",
      "点赞",
      "强",
      "同意"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_OkHand_0",
    "label": "好的",
    "unicode": "👌",
    "shortcode": ":ok_hand:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f44c.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "好的",
      "OK手势",
      "没问题"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Pray_0",
    "label": "谢谢",
    "unicode": "🙏",
    "shortcode": ":pray:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f64f.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "谢谢",
      "感谢",
      "拜托",
      "抱拳"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Fighting_0",
    "label": "加油",
    "unicode": "💪",
    "shortcode": ":fighting:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4aa.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "加油",
      "肌肉",
      "强",
      "冲"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Applaud_0",
    "label": "鼓掌",
    "unicode": "👏",
    "shortcode": ":applaud:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f44f.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "鼓掌",
      "掌声",
      "棒"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Shake_0",
    "label": "握手",
    "unicode": "🤝",
    "shortcode": ":shake:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f91d.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "握手",
      "合作",
      "达成一致",
      "碰拳"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_FingerHeart_0",
    "label": "比心",
    "unicode": "🫰",
    "shortcode": ":finger_heart:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1faf0.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "比心",
      "爱心手势"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Salute_0",
    "label": "敬礼",
    "unicode": "🫡",
    "shortcode": ":salute:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1fae1.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "敬礼",
      "收到",
      "致敬"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Check_0",
    "label": "通过",
    "unicode": "✅",
    "shortcode": ":check:",
    "category": "collab",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-check.png",
    "width": 154,
    "height": 128,
    "keywords": [
      "通过",
      "已完成",
      "绿勾",
      "打勾"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Cross_0",
    "label": "不通过",
    "unicode": "❌",
    "shortcode": ":cross:",
    "category": "collab",
    "kind": "custom-3d",
    "file": "emoji/custom/lec-cross.png",
    "width": 128,
    "height": 128,
    "keywords": [
      "不通过",
      "否决",
      "红叉",
      "错误"
    ],
    "license": "MIT",
    "source": "LEC Original 3D"
  },
  {
    "key": "Lec_Emoji_Hundred_0",
    "label": "满分",
    "unicode": "💯",
    "shortcode": ":hundred:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4af.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "满分",
      "100",
      "极好"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Fire_0",
    "label": "火",
    "unicode": "🔥",
    "shortcode": ":fire:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f525.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "火",
      "火热",
      "热门",
      "太强了"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Thumbsdown_0",
    "label": "踩",
    "unicode": "👎",
    "shortcode": ":thumbsdown:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f44e.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "踩",
      "不同意",
      "差评"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Wave_0",
    "label": "再见",
    "unicode": "👋",
    "shortcode": ":wave:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f44b.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "再见",
      "挥手",
      "打招呼",
      "拜拜"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Yeah_0",
    "label": "耶",
    "unicode": "✌️",
    "shortcode": ":yeah:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/270c-fe0f.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "耶",
      "胜利",
      "剪刀手"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Awesome_0",
    "label": "666",
    "unicode": "🤙",
    "shortcode": ":awesome:",
    "category": "collab",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f919.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "666",
      "溜",
      "酷"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Smile_0",
    "label": "微笑",
    "unicode": "🙂",
    "shortcode": ":smile:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f642.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "微笑",
      "笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Shy_0",
    "label": "害羞",
    "unicode": "😊",
    "shortcode": ":shy:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f60a.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "害羞",
      "开心",
      "憨笑",
      "暖笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Laugh_0",
    "label": "大笑",
    "unicode": "😄",
    "shortcode": ":laugh:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f604.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "大笑",
      "开心",
      "哈哈"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Grin_0",
    "label": "呲牙",
    "unicode": "😁",
    "shortcode": ":grin:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f601.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "呲牙",
      "露齿笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Joyful_0",
    "label": "哈哈",
    "unicode": "😆",
    "shortcode": ":joyful:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f606.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "哈哈",
      "笑",
      "狂笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Lol_0",
    "label": "笑哭",
    "unicode": "😂",
    "shortcode": ":lol:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f602.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "笑哭",
      "破涕为笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Facepalm_0",
    "label": "捂脸",
    "unicode": "🤣",
    "shortcode": ":facepalm:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f923.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "捂脸",
      "笑趴",
      "捂脸笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Touched_0",
    "label": "感动",
    "unicode": "🥹",
    "shortcode": ":touched:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f979.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "感动",
      "破防",
      "喜极而泣"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Love_0",
    "label": "送心",
    "unicode": "🥰",
    "shortcode": ":love:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f970.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "送心",
      "抱心",
      "比心喜爱"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Drool_0",
    "label": "爱慕",
    "unicode": "😍",
    "shortcode": ":drool:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f60d.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "爱慕",
      "花痴",
      "色",
      "超喜欢"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Wow_0",
    "label": "惊喜",
    "unicode": "🤩",
    "shortcode": ":wow:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f929.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "惊喜",
      "星星眼",
      "崇拜"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Smooch_0",
    "label": "飞吻",
    "unicode": "😘",
    "shortcode": ":smooch:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f618.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "飞吻",
      "亲亲",
      "吻"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Chuckle_0",
    "label": "偷笑",
    "unicode": "🤭",
    "shortcode": ":chuckle:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f92d.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "偷笑",
      "捂嘴笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Tongue_0",
    "label": "吐舌",
    "unicode": "😜",
    "shortcode": ":tongue:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f61c.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "吐舌",
      "调皮",
      "做鬼脸"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_ShowOff_0",
    "label": "酷",
    "unicode": "😎",
    "shortcode": ":show_off:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f60e.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "酷",
      "墨镜",
      "大佬"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Thinking_0",
    "label": "思考",
    "unicode": "🤔",
    "shortcode": ":thinking:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f914.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "思考",
      "疑问",
      "摸下巴"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_What_0",
    "label": "疑惑",
    "unicode": "🤨",
    "shortcode": ":what:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f928.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "疑惑",
      "挑眉",
      "怀疑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_RollEyes_0",
    "label": "翻白眼",
    "unicode": "🙄",
    "shortcode": ":roll_eyes:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f644.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "翻白眼",
      "白眼"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Embarrassed_0",
    "label": "尬笑",
    "unicode": "😅",
    "shortcode": ":embarrassed:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f605.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "尬笑",
      "尴尬",
      "流汗",
      "擦汗"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Wail_0",
    "label": "大哭",
    "unicode": "😭",
    "shortcode": ":wail:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f62d.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "大哭",
      "流泪",
      "哭泣"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Wronged_0",
    "label": "委屈",
    "unicode": "🥺",
    "shortcode": ":wronged:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f97a.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "委屈",
      "可怜",
      "求求了"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Angry_0",
    "label": "发怒",
    "unicode": "😡",
    "shortcode": ":angry:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f621.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "发怒",
      "生气",
      "愤怒"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Shocked_0",
    "label": "震惊",
    "unicode": "😱",
    "shortcode": ":shocked:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f631.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "震惊",
      "惊恐",
      "吓死"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Explode_0",
    "label": "裂开",
    "unicode": "🤯",
    "shortcode": ":explode:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f92f.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "裂开",
      "头炸",
      "大脑过载"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Gasp_0",
    "label": "惊呆",
    "unicode": "🫢",
    "shortcode": ":gasp:",
    "category": "emotion",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1fae2.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "惊呆",
      "捂嘴惊讶",
      "吃惊"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Melt_0",
    "label": "融化",
    "unicode": "🫠",
    "shortcode": ":melt:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1fae0.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "融化",
      "躺平",
      "社死"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Sigh_0",
    "label": "叹气",
    "unicode": "😮‍💨",
    "shortcode": ":sigh:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f62e-200d-1f4a8.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "叹气",
      "呼气",
      "释然"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_UpsideDown_0",
    "label": "倒脸",
    "unicode": "🙃",
    "shortcode": ":upside_down:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f643.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "倒脸",
      "倒脸微笑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Blush_0",
    "label": "红脸",
    "unicode": "😳",
    "shortcode": ":blush:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f633.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "红脸",
      "呆住",
      "脸红"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Shhh_0",
    "label": "嘘",
    "unicode": "🤫",
    "shortcode": ":shhh:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f92b.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "嘘",
      "保密",
      "小声"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Silent_0",
    "label": "闭嘴",
    "unicode": "🤐",
    "shortcode": ":silent:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f910.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "闭嘴",
      "拉链嘴"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Speechless_0",
    "label": "无语",
    "unicode": "😒",
    "shortcode": ":speechless:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f612.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "无语",
      "嫌弃",
      "黑线"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Sweat_0",
    "label": "汗",
    "unicode": "😰",
    "shortcode": ":sweat:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f630.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "汗",
      "冷汗",
      "紧张"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Sleep_0",
    "label": "鼾睡",
    "unicode": "😴",
    "shortcode": ":sleep:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f634.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "鼾睡",
      "睡觉",
      "摸鱼"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Yawn_0",
    "label": "哈欠",
    "unicode": "🥱",
    "shortcode": ":yawn:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f971.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "哈欠",
      "打哈欠",
      "困"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Sick_0",
    "label": "生病",
    "unicode": "😷",
    "shortcode": ":sick:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f637.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "生病",
      "口罩",
      "雾霾"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Puke_0",
    "label": "吐",
    "unicode": "🤮",
    "shortcode": ":puke:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f92e.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "吐",
      "呕吐",
      "吐血"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Dizzy_0",
    "label": "晕",
    "unicode": "😵‍💫",
    "shortcode": ":dizzy:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f635-200d-1f4ab.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "晕",
      "头晕",
      "蚊香眼"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Skull_0",
    "label": "骷髅",
    "unicode": "💀",
    "shortcode": ":skull:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f480.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "骷髅",
      "寄了"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Clown_0",
    "label": "小丑",
    "unicode": "🤡",
    "shortcode": ":clown:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f921.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "小丑",
      "小丑竟是我"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Smart_0",
    "label": "机智",
    "unicode": "🤓",
    "shortcode": ":smart:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f913.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "机智",
      "学霸",
      "极客"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Glance_0",
    "label": "看",
    "unicode": "👀",
    "shortcode": ":glance:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f440.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "看",
      "在看",
      "围观",
      "暗中观察"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_HighFive_0",
    "label": "击掌",
    "unicode": "🙌",
    "shortcode": ":high_five:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f64c.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "击掌",
      "欢呼"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Peek_0",
    "label": "偷看",
    "unicode": "🫣",
    "shortcode": ":peek:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1fae3.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "偷看",
      "偷瞄",
      "捂眼偷看"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Review_0",
    "label": "审视",
    "unicode": "🧐",
    "shortcode": ":review:",
    "category": "state",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f9d0.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "审视",
      "Code Review",
      "观察"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Party_0",
    "label": "撒花",
    "unicode": "🎉",
    "shortcode": ":party:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f389.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "撒花",
      "礼花",
      "庆祝"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Celebrate_0",
    "label": "庆祝",
    "unicode": "🥳",
    "shortcode": ":celebrate:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f973.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "庆祝",
      "派对",
      "狂欢"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Rocket_0",
    "label": "起飞",
    "unicode": "🚀",
    "shortcode": ":rocket:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f680.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "起飞",
      "火箭",
      "上线"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Witty_0",
    "label": "灵光一闪",
    "unicode": "💡",
    "shortcode": ":witty:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4a1.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "灵光一闪",
      "灵感",
      "灯泡",
      "好主意"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Pin_0",
    "label": "置顶",
    "unicode": "📌",
    "shortcode": ":pin:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4cc.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "置顶",
      "图钉",
      "标记"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Alarm_0",
    "label": "闹钟",
    "unicode": "⏰",
    "shortcode": ":alarm:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/23f0.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "闹钟",
      "DDL",
      "提醒"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Notice_0",
    "label": "公告",
    "unicode": "📢",
    "shortcode": ":notice:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4e2.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "公告",
      "喇叭",
      "广播"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Trophy_0",
    "label": "奖杯",
    "unicode": "🏆",
    "shortcode": ":trophy:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f3c6.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "奖杯",
      "冠军",
      "AC"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Book_0",
    "label": "文档",
    "unicode": "📖",
    "shortcode": ":book:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4d6.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "文档",
      "书本",
      "阅读"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Chat_0",
    "label": "讨论",
    "unicode": "💬",
    "shortcode": ":chat:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4ac.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "讨论",
      "气泡",
      "留言"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Calendar_0",
    "label": "日程",
    "unicode": "📅",
    "shortcode": ":calendar:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4c5.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "日程",
      "日历",
      "排期"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Code_0",
    "label": "搬砖",
    "unicode": "💻",
    "shortcode": ":code:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f4bb.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "搬砖",
      "敲键盘",
      "写代码",
      "电脑"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Coffee_0",
    "label": "咖啡",
    "unicode": "☕",
    "shortcode": ":coffee:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/2615.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "咖啡",
      "续命"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_BubbleTea_0",
    "label": "奶茶",
    "unicode": "🧋",
    "shortcode": ":bubble_tea:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f9cb.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "奶茶",
      "饮品"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Cake_0",
    "label": "蛋糕",
    "unicode": "🎂",
    "shortcode": ":cake:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f382.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "蛋糕",
      "生日"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Gift_0",
    "label": "礼物",
    "unicode": "🎁",
    "shortcode": ":gift:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f381.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "礼物",
      "福利"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Heart_0",
    "label": "爱心",
    "unicode": "❤️",
    "shortcode": ":heart:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/2764-fe0f.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "爱心",
      "红心"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_Rose_0",
    "label": "玫瑰",
    "unicode": "🌹",
    "shortcode": ":rose:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f339.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "玫瑰",
      "送花"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  },
  {
    "key": "Lec_Emoji_RedEnvelope_0",
    "label": "红包",
    "unicode": "🧧",
    "shortcode": ":red_envelope:",
    "category": "work",
    "kind": "fluent-3d",
    "file": "emoji/fluent-3d/1f9e7.webp",
    "width": 256,
    "height": 256,
    "keywords": [
      "红包",
      "发红包"
    ],
    "license": "MIT",
    "source": "https://github.com/microsoft/fluentui-emoji"
  }
] as const;

export type EmojiCategory = typeof emojiCategories[number]['id'];
export type EmojiKey = typeof emojiCatalog[number]['key'];
export type EmojiLabel = typeof emojiCatalog[number]['label'];
export type EmojiShortcode = typeof emojiCatalog[number]['shortcode'];
