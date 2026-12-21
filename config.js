// 课迹套件 · 充值与专业版购买页配置文件
// 上线时只需用记事本修改这一个文件，保存后刷新网页即可生效。
// 注意：本文件只放公开的售卖链接、下载链接和客服联系方式，绝不要放任何私钥或上游 API Key！

window.KEJI_SITE_CONFIG = {
  brand: {
    name: '课迹套件',
    subtitle: '独立老师 / 家教 / 工作室的本地 AI 教学工作流',
    // 售后客服微信号（留空则隐藏复制微信号按钮）
    contactWechat: '在此填写你的微信号',
    // 官方爱发电主页（用于页脚展示与创作者认证）
    afdianUrl: 'https://afdian.com/a/kejiwork',
    // 售后邮箱（选填）
    supportEmail: 'support@example.com',
    // 客服微信二维码图片路径，例如 './wechat-qr.png'（把图片放在本目录后填入即可；留空显示友好占位图）
    supportQrImage: '',
    // 页脚版权说明
    copyright: '© 2026 课迹套件 · 本地优先 · 数据归老师本人所有',
    // ICP 备案号（上线国内域名后填写，例如 '京ICP备XXXXXXXX号-1'；留空不显示）
    icp: ''
  },

  // 自有点数网关地址（部署好 keji-gateway 后填写，例如 'https://ai.你的域名.com'）
  // 留空时，「自助查点数余额」会温和提示老师直接在软件内查看余额。
  gatewayUrl: '',

  // 软件一键唤起协议名（与 课迹题库 v1.2.0-r90 / 课迹双端 r6.1 保持一致，通常无需修改）
  deepLinks: {
    bankScheme: 'kjbank',
    kejiScheme: 'keji'
  },

  // 安装包与说明书下载链接（国内推荐放阿里云/腾讯云 OSS 或网盘直链；GitHub Releases 可作备用）
  downloads: [
    {
      id: 'bank',
      title: '课迹题库（Windows 桌面版）',
      version: 'v1.2.0',
      desc: '含安装包与图文使用说明书，单安装包免费试用，输入激活码即刻解锁专业版',
      url: ''
    },
    {
      id: 'keji',
      title: '课迹（Windows PC + Android 双端）',
      version: '3.0.1',
      desc: '电脑管档与打印、手机随身记录与回消息，同一张激活码自动解锁双端',
      url: ''
    },
    {
      id: 'manual',
      title: '图文使用说明书（PDF）',
      version: '最新版',
      desc: '从安装、交接箱联动、AI 加油包兑换到品牌组卷，一册看懂',
      url: ''
    }
  ],

  // 统一课迹 AI 点数的双引擎档位（同一份点数，随时按需切换）
  engineTiers: [
    {
      id: 'standard',
      badge: '日常默认 · 极高性价比',
      featured: false,
      name: '基础档 · DeepSeek 引擎',
      textCost: 1,
      visionCost: 2,
      desc: '覆盖 90% 日常带课、家长反馈、话术、常规出卷与变式补题，1,000 点非常耐用。'
    },
    {
      id: 'pro',
      badge: '难题按需切',
      featured: true,
      name: '进阶档 · GPT / Gemini 引擎',
      textCost: 3,
      visionCost: 5,
      desc: '适合压轴难题精讲、英语长难句、极潦草手写批改与复杂几何图高精度识别。'
    }
  ],

  // 课迹 AI 省心加油包（永不过期、不按月清零；PC 兑换后手机局域网同步共享余额）
  // 把 buyUrl 替换成你在面包多 / 爱发电 / 微信小店建好的商品链接即可。
  topupPacks: [
    {
      id: 'pack-29',
      badge: '最受欢迎 · 零门槛推荐',
      featured: true,
      name: '29 元 AI 省心加油包',
      price: 29,
      unit: '一次性',
      points: 1000,
      codeType: 'KJPT',
      tagline: '同一套点数，可随时在 DeepSeek 基础档与 GPT / Gemini 进阶档之间自由切换',
      highlights: [
        '1,000 点通用 AI 点数（约可写 1,000 条家长反馈或识别 500 页原卷，普通老师够用大半个学期）',
        '永不过期、不按月清零，寒暑假停课也不浪费',
        'PC 兑换一次，手机端局域网同步自动共享同一余额',
        '调用失败 / 网络超时系统自动退点，绝不白扣'
      ],
      buyUrl: 'https://afdian.com/item/f5fac59afd4f11f1b03652540083324c'
    },
    {
      id: 'pack-79',
      badge: '工作室划算包 · 立省 8 元',
      featured: false,
      name: '79 元工作室大容量包',
      price: 79,
      unit: '一次性',
      points: 3000,
      codeType: 'KJPT',
      tagline: '适合高频录入旧卷、带班较多或常切 GPT / Gemini 进阶档的老师',
      highlights: [
        '3,000 点通用 AI 点数（折合每百点仅 ¥2.63，工作室/多班老师轻松用 1 年+）',
        '永不过期、支持多次叠加兑换，余额自动累计',
        '题库高精度识别 / 变式出题与课迹双端通用',
        '同样享受失败自动退点保障'
      ],
      buyUrl: 'https://afdian.com/item/f5fac59afd4f11f1b03652540083324c'
    }
  ],

  // 阶梯早鸟提示条（满 30 名后改为 '' 即可自动隐藏）
  earlyBirdNotice: '首发前 30 名早鸟特惠：单品 ¥59（含 300 点）· 三端全套一码通 ¥99（直接白送价值 ¥29 的 1,000 点加油包！满 30 名恢复 ¥129）',

  // 免费体验与专业版一次性买断方案（单安装包激活码解锁，无需重装，永不丢数据）
  proPlans: [
    {
      id: 'free',
      tier: 'free',
      badge: '开箱即用',
      featured: false,
      name: '免费轻量体验版',
      price: 0,
      unit: '永久免费',
      giftPoints: 50,
      codeType: '',
      cta: '免费下载体验',
      summary: '下载安装直接开用，不注册账号、不绑卡、不填 API。',
      features: [
        '自动赠送 50 点 AI 体验额度（免配置）',
        '课迹题库最多新建 100 题（已有题永久可查/导出）',
        '课迹 PC / Android 最多管理 2 位活跃学生',
        '基础单份导入、默认简洁版 PDF 导出、完整备份恢复',
        '个人反馈模板限 1 套 + 2 个基础高情商沟通场景'
      ],
      buyUrl: ''
    },
    {
      id: 'pc-pro',
      tier: 'pc',
      badge: '首发早鸟价',
      featured: false,
      name: '课迹双端专业版',
      price: 59,
      originalPrice: 89,
      unit: '一次买断',
      giftPoints: 300,
      codeType: 'KJPRO',
      cta: '抢早鸟价 ¥59',
      summary: 'Windows PC + Android 手机一码解锁，适合日常带课与家长沟通。',
      features: [
        '附赠 300 点 AI 启动额度（日常带课约够用 1 个月）',
        '无限学生档案 + 无限个人反馈模板',
        '完整 7×3 高情商沟通话术包 + 教学资产包同步',
        'A4 复练卷自定义个人品牌抬头与水印',
        '解锁与题库零配置交接箱联动 + 自带 API Key'
      ],
      buyUrl: 'https://afdian.com/item/bebd5656fd4f11f19fbc52540083324c'
    },
    {
      id: 'bank-pro',
      tier: 'bank',
      badge: '首发早鸟价',
      featured: false,
      name: '课迹题库专业版',
      price: 59,
      originalPrice: 89,
      unit: '一次买断',
      giftPoints: 300,
      codeType: 'KJPRO',
      cta: '抢早鸟价 ¥59',
      summary: '独立整理旧卷与个人讲义，一码永久解锁离线专业功能。',
      features: [
        '附赠 300 点 AI 启动额度（约可高精度识别 150 页原卷）',
        '无限题库容量 + 整文件夹批量导入',
        '50G 零副本原卷库自动监测与无损归档',
        '品牌化自定义抬头 / Logo / 水印 PDF 与 DOCX 导出',
        '解锁教研资产包导出 + 自带 API Key'
      ],
      buyUrl: 'https://afdian.com/item/bebd5656fd4f11f19fbc52540083324c'
    },
    {
      id: 'suite-pro',
      tier: 'suite',
      badge: '前 30 名早鸟 · 白送 ¥29 加油包',
      featured: true,
      name: '课迹全套专业版',
      price: 99,
      originalPrice: 169,
      unit: '一次买断',
      giftPoints: 1000,
      codeType: 'KJPRO',
      cta: '抢三端早鸟 ¥99',
      summary: '一张激活码同时解锁「课迹题库 + 课迹 PC + 课迹 Android」全部权益。',
      features: [
        '白送 1,000 点 AI 加油包（价值 ¥29，日常够用大半个学期，三端通用）',
        '含课迹题库 + 课迹 PC + 课迹 Android 全部专业权益',
        '完整闭环：拍错题 → 交接箱一键出复练卷 → 家长反馈',
        '断网离线可验证、永久有效，无需注册任何账号',
        '支持保留原有全部数据，输入激活码原地升级'
      ],
      buyUrl: 'https://afdian.com/item/bebd5656fd4f11f19fbc52540083324c'
    }
  ],

  // 透明双档点数价目表（与软件内及网关 X-Keji-Tier 严格一致）
  pointSchedule: [
    { standardCost: 1, proCost: 3, title: '微信家长反馈 / 帮回家长消息', desc: '每次生成 1 条可直接复制的高情商或个人风格反馈' },
    { standardCost: 1, proCost: 3, title: '历史反馈风格卡提炼', desc: '从 3~5 条旧反馈中提炼你的专属表达习惯' },
    { standardCost: 1, proCost: 3, title: '助手归档分类 / 口述口诀整理', desc: '智能判断旧卷归档目录，或把口述压缩成避坑口诀' },
    { standardCost: 1, proCost: 3, title: 'AI 变式补题（按题计点）', desc: '生成 1 道同考点变式草稿，人工确认后再入卷' },
    { standardCost: 2, proCost: 5, title: '课后拍照识错题', desc: '每次提交 1~4 张练习照片，AI 辅助标记错题与薄弱点' },
    { standardCost: 2, proCost: 5, title: '高精度原卷视觉识别（按页计点）', desc: '每识别 1 页 A4 试卷 / 扫描件 / 复杂公式排版页' }
  ]
};
