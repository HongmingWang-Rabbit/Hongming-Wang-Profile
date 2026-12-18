import type { Locale } from "@/i18n/config";

export interface LocalizedText {
  en: string;
  zh: string;
}

export interface ReviewFeatureVideo {
  slug: string;
  hero: boolean;
  group: "multi-agent" | "orchestration" | "browser-qa" | "economics";
  category: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  receipt: LocalizedText;
  caveat: LocalizedText;
  durationSec: number;
}

export interface TelemetryRow {
  agent: string;
  model: string;
  calls: number;
  errors: string;
  hasError: boolean;
  cacheHit: string;
  highCache?: boolean;
  outputSpeed: string;
  retailApi: string;
  miraCredits: string;
  multiplier: LocalizedText;
  isTotal?: boolean;
}

export interface ScorecardAxis {
  label: LocalizedText;
  detail: LocalizedText;
  score: number;
  max: number;
  tone: "primary" | "blue" | "amber" | "rose";
}

export interface CompetitorRow {
  product: string;
  category: LocalizedText;
  oss: LocalizedText;
  models: LocalizedText;
  cloudMobile: LocalizedText;
  startingCost: LocalizedText;
  bestFit: LocalizedText;
  highlight?: boolean;
}

export interface ReviewFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ProductReview {
  slug: string;
  productName: string;
  productUrl: string;
  version: string;
  datePublished: string;
  dateModified: string;
  score: number;
  maxScore: number;
  verdictBadge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summaryBlock: LocalizedText;
  tags: string[];
  coverImage: string;
  pdfUrl: string;
  csvUrl: string;
  markdownUrl: string;
  hdBaseUrl: string;
  mediaBaseUrl: string;
  kpis: {
    value: string;
    label: LocalizedText;
    accent?: boolean;
  }[];
  scorecard: ScorecardAxis[];
  features: ReviewFeatureVideo[];
  telemetry: TelemetryRow[];
  evalDefects: {
    seeded: LocalizedText[];
    organic: LocalizedText[];
  };
  pros: LocalizedText[];
  cons: LocalizedText[];
  competitors: CompetitorRow[];
  faqs: ReviewFaqItem[];
}

export const miraReview: ProductReview = {
  slug: "mira-pro-v0-0-902",
  productName: "Mira (mira.pro)",
  productUrl: "https://mira.pro",
  version: "v0.0.902",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  score: 84,
  maxScore: 100,
  verdictBadge: {
    en: "Strong Buy for Multi-Model Teams",
    zh: "多模型团队强推荐",
  },
  title: {
    en: "Mira (mira.pro) v0.0.902 Hands-On Product Review & 2026 Benchmark",
    zh: "Mira（mira.pro）v0.0.902 深度实测评测与 2026 基准报告",
  },
  subtitle: {
    en: "Independent 310-call benchmark of Mira (formerly Mirasim) across Claude Code, OpenAI Codex, and Google Antigravity — with 8 real walkthrough loops, cost-ledger receipts, two-proxy tradeoffs, Agent PM swarms, Plugin SDK audit, and a 10-tool 2026 comparison.",
    zh: "基于 310 次真实调用的 Mira（原 Mirasim）深度评测，覆盖 Claude Code、OpenAI Codex 与 Google Antigravity——包含 8 段实录演示、真实成本账单、双代理取舍、Agent PM 编排、插件 SDK 审计及 10 款 2026 竞品横评。",
  },
  summaryBlock: {
    en: "Mira (mira.pro, formerly Mirasim) is a local-first multiplayer AI agent workspace that wraps 11 unmodified native CLIs—including Claude Code, OpenAI Codex, and Google Antigravity—on plain local files and Git worktrees. In our 310-call December 2026 benchmark of v0.0.902, Mira scored 84/100, cutting $17.67 in retail API spend to 7.76 Mira Credits (2.28×–3.41× savings) at 92.5% peak cache hit, with real mid-session model switching, embedded Computer Use, blind /eval QA, and Agent Plugins 1.0 extensibility—offset by closed-source governance, a 5.5% observed relay error rate, and China/Macau geo-restrictions.",
    zh: "Mira（mira.pro，原 Mirasim）是一款本地优先的多人 AI Agent 工作台，在本地纯文件与 Git worktree 上直接封装了 11 个未魔改的原生 CLI（涵盖 Claude Code、OpenAI Codex、Google Antigravity 等）。在 2026 年 12 月针对 v0.0.902 的 310 次真实调用实测中，Mira 综合得分 84/100：将 $17.67 官方 API 零售价压至 7.76 Mira Credits（2.28×–3.41× 成本优势，峰值缓存命中率 92.5%），并实测验证了同对话跨模型切换、内置分屏 Computer Use、盲测 /eval 及 Agent Plugins 1.0 扩展生态；主要短板为闭源强制登录、实测 5.5% 中转层报错率及中国大陆/澳门地区限制。",
  },
  tags: [
    "Product Review",
    "AI Agent Workspace",
    "Mira.pro",
    "Claude Code",
    "OpenAI Codex",
    "Computer Use",
    "Multi-Agent",
    "Benchmark",
  ],
  coverImage: "/reviews/mira-pro-v0-0-902/og-preview.jpg",
  pdfUrl: "/reviews/mira-pro-v0-0-902/Mira_Pro_v0.0.902_Product_Review.pdf",
  csvUrl: "/reviews/mira-pro-v0-0-902/full_eval_batch1_2.csv",
  markdownUrl: "/reviews/mira-pro-v0-0-902.md",
  hdBaseUrl: "https://mira-pro-review.vercel.app/hd",
  mediaBaseUrl: "/reviews/mira-pro-v0-0-902/media",
  kpis: [
    {
      value: "310 Calls",
      label: { en: "305 Relay · 5 Direct", zh: "305 中转 · 5 直连" },
    },
    {
      value: "2.28×–3.41×",
      label: { en: "$17.67 → 7.76 Credits", zh: "$17.67 → 7.76 积分" },
      accent: true,
    },
    {
      value: "92.5%",
      label: { en: "Peak Prompt Cache Hit", zh: "峰值缓存命中率" },
    },
    {
      value: "6 Defects",
      label: { en: "Caught Blind by /eval", zh: "/eval 盲测抓出缺陷" },
      accent: true,
    },
  ],
  scorecard: [
    {
      label: { en: "1. Multi-Agent Orchestration & Throughput", zh: "1. 多 Agent 编排与吞吐能力" },
      detail: { en: "11 native CLIs, mid-session swap, Git worktrees, Mira Bot, /goal", zh: "11 个原生 CLI、同对话切换、Git worktree、Mira Bot、/goal" },
      score: 18,
      max: 20,
      tone: "primary",
    },
    {
      label: { en: "2. Real Economics & Credit Telemetry", zh: "2. 真实经济性与成本账单" },
      detail: { en: "2.28×–3.41× verified savings, 92.5% cache hit, 5.5% relay errors", zh: "实测 2.28×–3.41× 省钱、92.5% 缓存命中、5.5% 中转报错" },
      score: 13,
      max: 15,
      tone: "primary",
    },
    {
      label: { en: "3. Unique Platform Superpowers", zh: "3. 平台独占能力" },
      detail: { en: "Embedded Computer Use, blind /eval QA, Library Docs, Live Social Data", zh: "内置分屏 Computer Use、盲测 /eval、Library 文档、35 平台实时数据" },
      score: 13,
      max: 15,
      tone: "primary",
    },
    {
      label: { en: "4. Multiplayer, Cloud, Mobile & Extensibility", zh: "4. 多人协作、云空间与扩展生态" },
      detail: { en: "Linux/Mac Cloud, iOS/iPad Remote Desktop, Agent Plugins 1.0, ACP, ui-cli", zh: "Linux/Mac 云空间、移动端远控、Agent Plugins 1.0、ACP、ui-cli" },
      score: 13,
      max: 15,
      tone: "blue",
    },
    {
      label: { en: "5. Security, Privacy & Enterprise Controls", zh: "5. 安全、隐私与企业控制" },
      detail: { en: "Plain local files, Seatbelt/bwrap sandbox, AWS STS negative-control checks", zh: "本地纯文件、Seatbelt/bwrap 沙箱、AWS STS 反向权限自检" },
      score: 12,
      max: 15,
      tone: "blue",
    },
    {
      label: { en: "6. UX Ergonomics & Learning Curve", zh: "6. 界面体验与上手门槛" },
      detail: { en: "Power-dense multi-pane UI; steeper onboarding than minimalist T3 Code", zh: "信息密度高、功能极全；比极简工具（如 T3 Code）上手更陡" },
      score: 8,
      max: 10,
      tone: "amber",
    },
    {
      label: { en: "7. Openness, Portability & Risk Durability", zh: "7. 开放性、可迁移性与长期风险" },
      detail: { en: "Closed-source client + mandatory login, CN/MO block, limited-time 10× promo", zh: "闭源且强制登录、中国大陆/澳门受限、Codex 10× 为限时优惠" },
      score: 7,
      max: 10,
      tone: "rose",
    },
  ],
  features: [
    {
      slug: "mira-01-mid-session-swap",
      hero: true,
      group: "multi-agent",
      category: { en: "Multi-Agent Swap", zh: "同对话跨模型切换" },
      title: {
        en: "Swap frontier models mid-thread without losing context.",
        zh: "同一对话无缝切换不同厂模型，不丢上下文。",
      },
      desc: {
        en: "When Claude Opus 5.5 stalled thinking for 3m 31s on our benchmark fixture, we switched the exact same session to Codex GPT-6.3 Astra. Mira injected 'CARRIED OVER FROM CLAUDE' and Codex built the SQLite app + 5 tests in ~3 minutes.",
        zh: "当 Claude Opus 5.5 思考卡住 3 分 31 秒时，在同一会话直接切换到 Codex GPT-6.3 Astra。Mira 自动注入上下文承接，Codex 约 3 分钟写完 SQLite 应用并跑通 5 项测试。",
      },
      receipt: {
        en: "Opus 3m31s stall → Codex built & verified in 3m (~$0.05 Mira Credits)",
        zh: "Opus 卡顿 3m31s → 切 Codex 3 分钟交付过测（约 $0.05 积分）",
      },
      caveat: {
        en: "Caveat: In-place turn rewind differs by native CLI (Codex appends a rerun instead of rewriting history in place).",
        zh: "注意：原生 CLI 能力有差异（Claude 支持原地回退，Codex 采用追加重跑）。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-02-computer-use-embedded",
      hero: true,
      group: "browser-qa",
      category: { en: "Computer Use", zh: "内置分屏浏览器操作" },
      title: {
        en: "Built-in Computer Use with live pointer & Take over.",
        zh: "聊天旁内置分屏 Computer Use，实时光标 + 随时接管。",
      },
      desc: {
        en: "Claude Code opens localhost right inside Mira's split embedded browser, visibly moves its labeled pointer across fields, submits the Fern & Kiln form, and keeps a 'Take over | Stop' bar anchored at the bottom.",
        zh: "Claude Code 直接在 Mira 右侧内嵌浏览器打开本地页面，带标签光标逐步填写并提交表单，底部常驻“Take over | Stop”人工接管栏。",
      },
      receipt: {
        en: "End-to-end form fill & submit in 54s · Zero Playwright setup",
        zh: "54 秒端到端填表提交 · 零 Playwright 脚本配置",
      },
      caveat: {
        en: "Caveat: Disabled by default on fresh install; native macOS <select> popups needed keyboard/retry care.",
        zh: "注意：全新安装默认关闭；macOS 原生 <select> 下拉弹窗偶发需要键盘操作或重试。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-03-cross-lab-messaging",
      hero: true,
      group: "multi-agent",
      category: { en: "Cross-Lab Sessions", zh: "三家大模型同屏协作" },
      title: {
        en: "Three frontier labs collaborating in one window.",
        zh: "Google、Anthropic、OpenAI 三家原生 CLI 同屏协同。",
      },
      desc: {
        en: "Google Antigravity (Gemini 4 Neon), Claude Code (Opus 5.5), and OpenAI Codex (GPT-6.3 Astra) run natively in split panes — with Claude sending a live 'From Claude · Reviewer' handoff straight into Codex's session.",
        zh: "Google Antigravity（Gemini 4 Neon）、Claude Code（Opus 5.5）与 Codex（GPT-6.3 Astra）同窗口分屏运行，Claude 审阅完直接发署名消息触发 Codex 执行。",
      },
      receipt: {
        en: "Gemini 4 (125.5 tok/s) + Opus 5.5 + GPT-6.3 Astra live handoff",
        zh: "Gemini 4（125.5 tok/s）+ Opus 5.5 + GPT-6.3 实时交接",
      },
      caveat: {
        en: "Caveat: read_session truncates excerpts at 2 KB; long specs should be shared via workspace files or Library Docs.",
        zh: "注意：read_session 默认 2 KB 截断；长文档需写进工作区文件或 Library Doc 再传递。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-04-steer-library-docs",
      hero: false,
      group: "orchestration",
      category: { en: "Steer & Library Docs", zh: "实时纠偏与文档库" },
      title: {
        en: "Steer running turns & ship interactive Library Tables.",
        zh: "执行中途实时 Steer 纠偏，并生成可评论的 Library 表格。",
      },
      desc: {
        en: "Redirect an active research run mid-flight without cancelling, queue follow-up prompts with pinned models, and save cited findings into Mira Library Docs with inline table cell comments.",
        zh: "无需中断任务即可中途插入纠偏指令，队列支持锁定各自模型与推理强度，并直接在分屏中产出带单元格评论的对比表。",
      },
      receipt: {
        en: "Mid-turn Steer caught an unverified claim before doc publish",
        zh: "单次 Steer 在发布前当场拦住模型未核实声明",
      },
      caveat: {
        en: "Caveat: Dense multi-pane layout takes adjustment for solo terminal minimalists.",
        zh: "注意：多栏工作台密度较高，偏好极简终端的个人开发者需要适应期。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-05-goal-bugfix-lifecycle",
      hero: false,
      group: "orchestration",
      category: { en: "/goal Lifecycle", zh: "/goal 目标闭环" },
      title: {
        en: "Ship to acceptance criteria with /goal pause & resume.",
        zh: "按验收标准自主推进，原生支持 /goal pause 与 resume。",
      },
      desc: {
        en: "Codex independently diagnosed and fixed all 3 seeded multi-file bugs in 53s (+3/-3 lines), shipped deterministic CSV export via /goal in 34s, and responded cleanly to /goal pause and /goal resume.",
        zh: "Codex 53 秒定位并修复 3 个跨文件埋点 Bug（+3/-3 行，5/5 全过），34 秒通过 /goal 交付 CSV 导出与 3 项单测，暂停/恢复即时响应。",
      },
      receipt: {
        en: "53s bugfix (5/5 pass) · 34s /goal feature (3/3 new tests pass)",
        zh: "53 秒修 3 Bug（5/5 过）· 34 秒 /goal 新功能（新增 3 测试全绿）",
      },
      caveat: {
        en: "Caveat: Goal boards are currently unavailable on Windows desktop.",
        zh: "注意：Windows 桌面端目前暂不支持 Goal 看板。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-06-parallel-worktrees-cost",
      hero: false,
      group: "economics",
      category: { en: "Parallel Worktrees", zh: "并发 Git Worktree" },
      title: {
        en: "Four isolated Git worktrees running concurrently — for $0.08.",
        zh: "4 个隔离 Git worktree 并发开发——总计仅花 $0.08。",
      },
      desc: {
        en: "Launched four independent Codex GPT-6.3 Astra sessions on isolated Git worktrees of one repository (aging, filter, formatter, validator) with zero file conflicts and 92.5% prompt cache hits.",
        zh: "同一仓库同时开启 4 个隔离 worktree 跑 Codex（账龄、过滤、格式化、校验），零文件冲突，缓存命中率达 92.5%。",
      },
      receipt: {
        en: "37 Codex calls · $0.817 retail API → $0.082 Mira Credits (10×)",
        zh: "37 次调用 · $0.817 零售价 → $0.082 Mira 积分（10×）",
      },
      caveat: {
        en: "Caveat: The 10× GPT-6.3 Astra credit multiplier is explicitly marked 'Limited time'.",
        zh: "注意：GPT-6.3 Astra 的 10× 费率官方标注为“限时优惠”。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-07-mira-bot-assistants",
      hero: false,
      group: "orchestration",
      category: { en: "Mira Bot Dispatch", zh: "Mira Bot 并发派发" },
      title: {
        en: "One message dispatches three specialized assistants.",
        zh: "发一条需求，Mira Bot 并发调度 3 个专业助手并汇总决策。",
      },
      desc: {
        en: "DM Mira Bot with a multi-part brief — it spawns Architect, Builder, and Reviewer in parallel on the right-hand Assistant Work Items bar, then bubbles only open design choices as clickable 1–4 cards.",
        zh: "向 Mira Bot 下发多模块需求后，自动并发拉起 Architect / Builder / Reviewer 三个独立会话，右侧实时追踪进度，仅把需拍板的选择题以 1–4 卡片弹出。",
      },
      receipt: {
        en: "3 parallel assistant sessions tracked live + clickable triage cards",
        zh: "3 路助手并发追踪 + 可点击决策卡片",
      },
      caveat: {
        en: "Caveat: Requires enabling assistants under Members first; disabled assistants cause text-only fallback.",
        zh: "注意：需先在 Members 中启用助手，否则会退回纯文字回复。",
      },
      durationSec: 21,
    },
    {
      slug: "mira-08-eval-and-usage-ledger",
      hero: false,
      group: "browser-qa",
      category: { en: "/eval & Cost Ledger", zh: "盲测 /eval 与成本账单" },
      title: {
        en: "Simulated /eval users catch mobile bugs + full CSV Ledger.",
        zh: "盲测 /eval 抓出移动端隐藏按钮 + 逐调用 CSV 账单。",
      },
      desc: {
        en: "Blind /eval tested our pottery studio form across desktop (1280×800) and mobile (390×844), catching our 2 seeded bugs (hidden mobile Submit button + misleading error copy) plus 4 organic UX flaws — alongside a per-call Cost & Cache Ledger.",
        zh: "不看源码盲测桌面（1280×800）和移动视口（390×844），直接抓出刻意埋的 2 个 Bug 与 4 个额外表单 UX 缺陷，并同步导出本地逐调用成本与缓存账单。",
      },
      receipt: {
        en: "2 seeded bugs + 4 organic UX flaws found blind · 310-call CSV Ledger",
        zh: "盲测抓出 2 个埋点 Bug + 4 个 UX 缺陷 · 310 次 CSV 实测账单",
      },
      caveat: {
        en: "Caveat: First /eval run stalled on a native macOS <select> popup; retry hit a ~2-min dead-runtime tab lock before succeeding.",
        zh: "注意：首次 /eval 在原生 <select> 下拉弹窗卡死，重试时触发约 2 分钟浏览器标签锁后才顺利完成。",
      },
      durationSec: 21,
    },
  ],
  telemetry: [
    {
      agent: "Claude Code",
      model: "Opus 5.5 (high)",
      calls: 181,
      errors: "13 (7.2%)",
      hasError: true,
      cacheHit: "92.5%",
      highCache: true,
      outputSpeed: "65.9 tok/s",
      retailApi: "$14.623",
      miraCredits: "7.311 cr",
      multiplier: { en: "2.0×", zh: "2.0×" },
    },
    {
      agent: "Claude Code",
      model: "Opus 5.5 (medium)",
      calls: 8,
      errors: "0",
      hasError: false,
      cacheHit: "7.3%",
      outputSpeed: "29.5 tok/s",
      retailApi: "$0.077",
      miraCredits: "0.039 cr",
      multiplier: { en: "2.0×", zh: "2.0×" },
    },
    {
      agent: "Codex",
      model: "GPT-6.3 Astra (low)",
      calls: 114,
      errors: "4 (3.5%)",
      hasError: true,
      cacheHit: "92.5%",
      highCache: true,
      outputSpeed: "28.0 tok/s",
      retailApi: "$2.697",
      miraCredits: "0.270 cr",
      multiplier: { en: "10.0× (limited-time)", zh: "10.0×（限时）" },
    },
    {
      agent: "Codex",
      model: "GPT-6.1 Sol (low)",
      calls: 6,
      errors: "0",
      hasError: false,
      cacheHit: "80.3%",
      outputSpeed: "33.1 tok/s",
      retailApi: "$0.149",
      miraCredits: "0.015 cr",
      multiplier: { en: "10.0× (limited-time)", zh: "10.0×（限时）" },
    },
    {
      agent: "Antigravity",
      model: "Gemini 4 Neon",
      calls: 1,
      errors: "0",
      hasError: false,
      cacheHit: "0.0%",
      outputSpeed: "125.5 tok/s",
      retailApi: "$0.129",
      miraCredits: "$0 (direct)",
      multiplier: { en: "Own Account", zh: "自有账号直连" },
    },
    {
      agent: "TOTAL MEASURED SUITE",
      model: "305 Relay · 5 Direct",
      calls: 310,
      errors: "17 (5.5%)",
      hasError: true,
      cacheHit: "92.5% peak",
      highCache: true,
      outputSpeed: "—",
      retailApi: "$17.674",
      miraCredits: "7.763 cr (~$5.18 Plus)",
      multiplier: { en: "2.28× – 3.41×", zh: "2.28× – 3.41×" },
      isTotal: true,
    },
  ],
  evalDefects: {
    seeded: [
      {
        en: "Hidden mobile Submit button (<=640px CSS display: none) caught at 390×844 viewport without inspecting source.",
        zh: "移动端提交按钮彻底消失（≤640px 下 CSS display: none），390×844 盲测直接命中。",
      },
      {
        en: "Misleading 'That time is already taken' validation error shown even when required name/date fields were blank.",
        zh: "空表单/漏填必填字段时错误提示误导为“该时间已被预约”。",
      },
    ],
    organic: [
      {
        en: "Premature form submission on Enter key inside inputs.",
        zh: "在输入框按 Enter 键过早触发提交报错。",
      },
      {
        en: "Stale success confirmation state persisting across subsequent edits.",
        zh: "提交成功状态残留，后续编辑容易造成混淆。",
      },
      {
        en: "Low-contrast placeholder text readability issue.",
        zh: "Placeholder 占位文字对比度偏低，辨识度不足。",
      },
      {
        en: "Native segmented <input type='date'> keyboard friction.",
        zh: "原生分段日期输入框键盘填写交互摩擦。",
      },
    ],
  },
  pros: [
    {
      en: "Unmodified native CLIs (11 built-in + custom ACP) on plain local files and Git worktrees — zero lock-in.",
      zh: "本地纯文件 + Git worktree 上运行 11 个未魔改原生 CLI（+ 开放 ACP），无数据锁定。",
    },
    {
      en: "Genuine mid-thread cross-lab model handoff (Claude Opus 5.5 ↔ Codex GPT-6.3 Astra ↔ Antigravity Gemini 4).",
      zh: "真·同线程跨厂商切模型（Opus 5.5 ↔ GPT-6.3 Astra ↔ Gemini 4），不丢上下文。",
    },
    {
      en: "Verified 2.28×–3.41× credit savings vs retail API (92.5% cache hit) plus local per-call CSV ledger.",
      zh: "实测 2.28×–3.41× 成本优势（92.5% 缓存命中）与本地逐调用 CSV 账单。",
    },
    {
      en: "Best-in-class side-by-side embedded Computer Use with live pointer + Take over bar and blind /eval QA.",
      zh: "极佳的内置分屏 Computer Use（实时光标 + 一键 Take over）与零脚本盲测 /eval。",
    },
    {
      en: "Real multi-agent swarm orchestration: Agent PM 'Can call' graph, start_session spawning, 24-hop & ping-pong circuit breakers, and cross-machine Space Network.",
      zh: "完整的 Agent PM 编排与防失控熔断（24 跳/5 分钟 12 轮停机）及跨机 Space Network。",
    },
    {
      en: "Strong extensibility for a closed-source app: Agent Plugins 1.0 (window.space SDK), mirasim.ai/sdk/v1.js, ACP, and declarative mirasim ui-cli JSON automation.",
      zh: "超出闭源软件常规的扩展能力：Agent Plugins 1.0、公开 Web SDK、ACP 与声明式 mirasim ui-cli。",
    },
  ],
  cons: [
    {
      en: "5.5% observed non-200 relay error rate (17/310 calls: 7.2% on Opus 5.5 high, 3.5% on GPT-6.3 Astra).",
      zh: "实测中转层非 200 报错率 5.5%（17/310 次：Opus 5.5 7.2%、GPT-6.3 3.5%）。",
    },
    {
      en: "10× GPT-6.3/6.1 credit pricing is explicitly 'Limited time', and 2×–10× discounts never apply to your own Claude/ChatGPT subscriptions.",
      zh: "Codex 10× 费率明确标注为“限时优惠”，且 2×–10× 折扣不适用于自有 Claude/ChatGPT 订阅。",
    },
    {
      en: "Closed-source desktop client with mandatory account sign-in even for $0 local mode.",
      zh: "桌面端闭源，且即使纯本地免费模式也强制登录账号。",
    },
    {
      en: "Mainland China & Macau geo-block refuses Cloud Spaces, Space Network, and Mira Credits (local BYOK unaffected).",
      zh: "中国大陆与澳门地区限制云空间、跨机网络与 Mira Credits（仅本地 BYOK 不受影响）。",
    },
    {
      en: "Windows parity gaps: lacks Goal boards, GUI pane, Share Desktop, and per-workspace OS sandboxing.",
      zh: "Windows 端功能缺口：缺少 Goal 看板、GUI 面板、桌面共享与工作区级 OS 沙箱。",
    },
    {
      en: "/eval native macOS <select> popup stalls and dead-runtime tab lock friction; 2 KB read_session excerpt cap; no third-party self-serve upload to Assistant Market yet.",
      zh: "/eval 遇原生 <select> 下拉框易卡死与标签锁等待；read_session 有 2 KB 截断；Assistant Market 暂未开放第三方自助上架。",
    },
  ],
  competitors: [
    {
      product: "Mira (mira.pro)",
      category: { en: "Multiplayer Agent Workspace", zh: "多人 Agent 工作台" },
      oss: { en: "No (plain local files)", zh: "闭源（本地纯文件）" },
      models: { en: "11 native CLIs + ACP (CC, Codex, Antigravity, Grok, Kimi, DSH+)", zh: "11 原生 CLI + ACP（CC/Codex/Antigravity/Grok/Kimi 等）" },
      cloudMobile: { en: "Linux ($49+) & Mac ($249) Cloud + iOS/iPad/Android", zh: "Linux ($49+) & Mac ($249) 云空间 + 移动端" },
      startingCost: { en: "$0 local · $19 Plus · $10 packs (2–10×)", zh: "$0 本地 · $19 Plus · 积分包（2–10×）" },
      bestFit: { en: "Multi-model teams, lower credit bills, built-in QA & Space Apps", zh: "多模型团队、降低 API 成本、内置 QA 与空间应用" },
      highlight: true,
    },
    {
      product: "Grok Bot (xAI)",
      category: { en: "Cloud Computer Teammate", zh: "云端电脑 AI 队友" },
      oss: { en: "No", zh: "闭源" },
      models: { en: "Grok models (system-routed; Grok Build also runs in Mira)", zh: "Grok 模型（系统自动路由；Grok Build 也可在 Mira 内运行）" },
      cloudMobile: { en: "Dedicated cloud PC (FS/browser) + Slack, Teams, Zoom", zh: "独立云电脑（文件/浏览器）+ Slack / Teams / Zoom" },
      startingCost: { en: "$30/mo X Premium ($100 Super / $200 Ultra)", zh: "$30/月 X Premium（$100 Super / $200 Ultra）" },
      bestFit: { en: "Zero-setup async bots answering in Slack, Teams, calls & X", zh: "开箱即用、常驻 Slack / Teams / 会议与 X 的异步云端 Bot" },
    },
    {
      product: "Orca",
      category: { en: "Worktree Agent IDE", zh: "Worktree Agent IDE" },
      oss: { en: "MIT", zh: "MIT 开源" },
      models: { en: "Any CLI agent + scripted bots", zh: "任意 CLI Agent + 脚本机器人" },
      cloudMobile: { en: "Remote Orca Server / BYO VM + mobile", zh: "自建远程 Orca Server + 移动端" },
      startingCost: { en: "$0 (BYOS/API)", zh: "$0（自带订阅/API）" },
      bestFit: { en: "Open-source fans wanting heavy Git worktree & diff review IDE", zh: "看重 MIT 开源与深度 Git worktree/diff 审查" },
    },
    {
      product: "T3 Code",
      category: { en: "Thread Control Plane", zh: "线程控制面" },
      oss: { en: "MIT", zh: "MIT 开源" },
      models: { en: "CC, Codex, Antigravity, OpenCode, ACP", zh: "CC、Codex、Antigravity、OpenCode、ACP" },
      cloudMobile: { en: "Self-hosted / T3 Connect + web/mobile", zh: "自托管 / T3 Connect + 网页/移动端" },
      startingCost: { en: "$0 (BYOS/API)", zh: "$0（自带订阅/API）" },
      bestFit: { en: "Minimalist solo devs wanting clean threads & zero markup", zh: "偏好极简界面与零溢价的个人开发者" },
    },
    {
      product: "Conductor",
      category: { en: "Mac Parallel Workspace", zh: "Mac 并行工作台" },
      oss: { en: "No", zh: "闭源" },
      models: { en: "CC, Codex, Cursor, OpenCode, Antigravity", zh: "CC、Codex、Cursor、OpenCode、Antigravity" },
      cloudMobile: { en: "Firecracker Cloud Sandboxes (Mac-first)", zh: "Firecracker 云沙箱（Mac 优先）" },
      startingCost: { en: "Free Mac / Paid Cloud", zh: "Mac 免费 / 云端付费" },
      bestFit: { en: "Mac-only orgs standardizing on Firecracker cloud sandboxes", zh: "纯 Mac 团队 + Firecracker 云沙箱标准化" },
    },
    {
      product: "Claude Code / Codex CLI",
      category: { en: "1st-Party Terminal CLIs", zh: "第一方终端 CLI" },
      oss: { en: "Codex Apache-2", zh: "Codex Apache-2" },
      models: { en: "Single-vendor flagship models only", zh: "仅单厂商旗舰模型" },
      cloudMobile: { en: "Vendor cloud tasks / Slack / GitHub", zh: "厂商云任务 / Slack / GitHub" },
      startingCost: { en: "$20–$200+/mo each", zh: "各 $20–$200+/月" },
      bestFit: { en: "Single-lab purists happy living strictly in terminal/tmux", zh: "只用单一模型、习惯纯终端/tmux 的极客" },
    },
    {
      product: "Google Antigravity",
      category: { en: "Agent-First Google IDE", zh: "Google Agent IDE" },
      oss: { en: "No", zh: "闭源" },
      models: { en: "Gemini 4 + select Claude (also runs inside Mira)", zh: "Gemini 4 + 部分 Claude（也可在 Mira 内运行）" },
      cloudMobile: { en: "Desktop IDE + Python SDK (solo focus)", zh: "桌面 IDE + Python SDK（偏个人）" },
      startingCost: { en: "Free weekly · $19.99–$199", zh: "每周免费额度 · $19.99–$199" },
      bestFit: { en: "Solo devs wanting generous Google AI Pro/Ultra quotas & SDK", zh: "看重 Google AI 订阅配额与原生 IDE 的开发者" },
    },
    {
      product: "Cursor",
      category: { en: "AI Code Editor", zh: "AI 代码编辑器" },
      oss: { en: "No", zh: "闭源" },
      models: { en: "Multi-model + fast Tab autocomplete", zh: "多模型 + 极速 Tab 补全" },
      cloudMobile: { en: "VS Code fork + cloud agents ($30+)", zh: "VS Code 分支 + 云端 Agent ($30+)" },
      startingCost: { en: "$0 · $8–$200/mo", zh: "$0 · $8–$200/月" },
      bestFit: { en: "Hands-on engineers who live for inline Tab autocomplete", zh: "高频手写代码、重度依赖行内 Tab 补全" },
    },
    {
      product: "OpenClaw",
      category: { en: "Personal Chat Gateway", zh: "个人聊天网关" },
      oss: { en: "MIT", zh: "MIT 开源" },
      models: { en: "BYO APIs/plans + ACP + ClawHub skills", zh: "自带 API/订阅 + ACP + ClawHub 技能" },
      cloudMobile: { en: "Self-hosted VPS/Docker + 20+ chats", zh: "自托管 VPS/Docker + 20+ 聊天软件" },
      startingCost: { en: "$0 + VPS + retail APIs", zh: "$0 + VPS + 官方零售 API" },
      bestFit: { en: "Tinkerers texting personal bots inside WhatsApp/iMessage", zh: "喜欢在 WhatsApp/Telegram/iMessage 里发消息驱使个人 Bot" },
    },
    {
      product: "Devin / Cowork / Manus",
      category: { en: "Managed Cloud Bots", zh: "托管云端 Bot" },
      oss: { en: "No", zh: "闭源" },
      models: { en: "Vendor-managed / opaque (Manus)", zh: "厂商托管 / 黑盒（Manus）" },
      cloudMobile: { en: "Cloud-only sandboxes / PRs / Slack", zh: "纯云端沙箱 / PR / Slack" },
      startingCost: { en: "$20–$200+/mo", zh: "$20–$200+/月" },
      bestFit: { en: "Ticket-to-PR queues (Devin) or 5-min browser decks (Manus)", zh: "工单自动提 PR（Devin）或轻量托管任务（Manus）" },
    },
  ],
  faqs: [
    {
      q: {
        en: "What is Mira (mira.pro) and how is it different from Cursor?",
        zh: "Mira（mira.pro）是什么？和 Cursor 有什么本质区别？",
      },
      a: {
        en: "Mira (formerly Mirasim) is a multiplayer AI agent workspace rather than a VS Code editor fork. Instead of reimplementing agent loops or focusing on inline Tab autocomplete like Cursor, Mira launches 11 unmodified native CLIs (Claude Code, Codex, Antigravity, Kimi Code, OpenCode, etc.) side-by-side on plain local files and Git worktrees, adding mid-session model switching, embedded Computer Use, blind /eval QA, shared team channels, and optional discounted Mira Credits.",
        zh: "Mira（原 Mirasim）不是像 Cursor 那样的 VS Code 分支代码编辑器，而是一个多人 AI Agent 工作台。它不重写底层 Agent 循环，也不主打行内 Tab 补全，而是直接并排驱动 11 个未魔改的原生 CLI（Claude Code、Codex、Antigravity 等），在本地纯文件和 Git worktree 上叠加同对话换模型、内置 Computer Use、盲测 /eval 与团队协作通道。",
      },
    },
    {
      q: {
        en: "If I use my own local Claude Code or Codex CLI inside Mira, why did it burn Mira Credits?",
        zh: "为什么在 Mira 里跑本地自己的 Claude Code / Codex CLI 还是会扣 Mira 积分？",
      },
      a: {
        en: "Mira separates which CLI executes locally from who pays for tokens via a two-proxy architecture. Every session passes through a localhost loopback proxy (127.0.0.1) for telemetry and mid-session swaps; your Paying with setting (relay.mode) controls whether that local proxy forwards directly to your provider (relay.mode=local, $0 Mira credits) or through Mira's cloud gateway (relay.mode=cloud via relay.mirasim.ai, billing Mira Credits). In our 310-call benchmark, 305 calls ran with relay.mode=cloud and 5 ran direct.",
        zh: "Mira 把“本地运行哪个 CLI”和“谁来为 Token 买单”拆成了两层代理：所有请求先经过本机回环代理（127.0.0.1）实现统计和热切模型，再由 relay.mode 决定直连官方账号（local，消耗 $0 Mira 积分）还是走 Mira 云中转 relay.mirasim.ai（cloud，扣 Mira 积分）。在我们的 310 次测试中，305 次走 cloud 中转、5 次直连自有账号。",
      },
    },
    {
      q: {
        en: "Do Mira's 2×–10× token savings work with my existing Claude Max or ChatGPT Pro subscription?",
        zh: "Mira 宣传的 2×–10× 省钱倍率能叠加在自己的 Claude Max / ChatGPT Pro 订阅上吗？",
      },
      a: {
        en: "No. Mira's 2× (Claude Opus/Sonnet 5.5) and 10× limited-time (GPT-6.3 Astra / GPT-6.1 Sol) discounts apply strictly when paying with Mira Credits compared against official retail API list prices. When relay.mode=local uses your own Claude or ChatGPT subscription, requests go straight to Anthropic or OpenAI at standard 1× quota rates and $0 Mira cost.",
        zh: "不能。Mira 的 2×（Claude Opus/Sonnet 5.5）和 10× 限时（GPT-6.3 Astra / 6.1 Sol）仅在使用 Mira Credits 对比官方零售 API 单价时生效。当你切换 relay.mode=local 使用自有 Claude/ChatGPT 订阅时，请求直连官方、按 1× 正常扣减你的订阅配额，Mira 不收任何费用也不提供倍率。",
      },
    },
    {
      q: {
        en: "What is Mira's /eval command and what bugs did it actually find?",
        zh: "Mira 的 /eval 命令是什么？实测到底抓出了哪 6 个缺陷？",
      },
      a: {
        en: "/eval is Mira's built-in simulated-user QA and visual design review skill (explicitly triggered via /eval or $eval). Rather than reading code, isolated simulated users test your app through its real URL across desktop and mobile viewports with screenshots stored locally (viewable via mirasim eval). On our Fern & Kiln booking fixture, /eval caught both deliberately seeded bugs—a mobile Submit button hidden via display: none at <=640px and a misleading 'time already taken' error on empty fields—plus 4 organic UX flaws (premature Enter submit, stale success state, low-contrast placeholders, and segmented date-input friction).",
        zh: "/eval 是 Mira 内置的模拟用户 QA 与视觉走查技能（仅手动调用 /eval 或 $eval 触发）。它不读源码，而是像真实新用户一样打开页面实操桌面与手机视口并保存全程截图（mirasim eval 查看）。在我们的测试预约页中，它盲测抓出了刻意埋的 2 个 Bug（移动端提交按钮被 display: none 隐藏 + 空表单误导报错）外加 4 个真实 UX 缺陷（回车过早提交、成功状态残留、占位符低对比度、原生日期控件摩擦）。",
      },
    },
    {
      q: {
        en: "Does Mira support an Agent PM leading an agent swarm and cross-machine agent messaging?",
        zh: "Mira 支持 Agent PM 带领 Agent 集群编排，以及不同电脑上的 Agent 互相通信吗？",
      },
      a: {
        en: "Yes. Under Members (v0.0.787+), you can draw a visual 'Can call' delegation graph so an Agent PM invokes Architect, Coder, and QA assistants, while connected sessions expose start_session, list_sessions, read_session (2 KB cap), and send_session_message (8 KB cap) guarded by a 30-msg burst cap, 24-hop limit, and 12-msg/5-min ping-pong circuit breaker. Across machines, Personal Plus ($19/mo) links up to 10 of your own computers and Space Plus/Cloud Spaces link team hosts over Mira's E2EE Space Network so list_sessions(all) can message agents across laptops, Linux servers, and Apple Silicon Cloud Macs (hosts must stay online and sync code via Git).",
        zh: "支持。在 Members（v0.0.787+）中可拖拽配置“Can call”委派图让 Agent PM 调度下级助手，并通过 start_session / send_session_message 动态拉起会话，内置 30 条突发限流、24 跳上限与 5 分钟 12 轮乒乓熔断。跨机器方面，Personal Plus（$19/月）可互联最多 10 台自有电脑，Space Plus / Cloud Spaces 可通过端到端加密的 Space Network 跨主机调用 list_sessions(all) 互发消息（前提是主机在线，磁盘不共享需走 Git 同步）。",
      },
    },
    {
      q: {
        en: "Does Mira have an open-source SDK to build custom plugins, agents, or team templates?",
        zh: "Mira 有开源 SDK 可以自建插件、自定义 Agent 或团队模板吗？",
      },
      a: {
        en: "Mira's desktop client is closed-source, so there is no open-source client SDK repo, but it ships a full documented extension stack on disk: Agent Plugins 1.0 (extensions['pro.mira'] with the built-in window.space Page SDK for custom viewers, side panels, tools, and sandboxed functions.js, validated/packed via mirasim-publish plugin and listable via public GitHub repos with the mira-plugin topic), the public Web SDK (mirasim.ai/sdk/v1.js) for monetized Space Apps, open ACP support (ui-cli agent custom-save) for custom agent engines, and declarative mirasim ui-cli commands to script custom Agent PM team setups (though Mira's built-in Assistant Market has no third-party self-serve upload yet).",
        zh: "Mira 客户端本身闭源、无开源客户端仓库，但内置了一套文档完整的扩展工具链：支持 Agent Plugins 1.0（extensions['pro.mira'] 与内置 window.space SDK，可做自定义查看器、侧边栏、工具与沙箱函数，支持私有 Git 安装或通过带 mira-plugin 标签的公开 GitHub 仓库提交市场）、公开 Web SDK（mirasim.ai/sdk/v1.js，含付费能力）、开放 ACP 自定义 Agent（ui-cli agent custom-save），以及用 mirasim ui-cli 声明式脚本批量创建 Agent 团队（仅官方 Assistant Market 暂未开放第三方自助上传）。",
      },
    },
    {
      q: {
        en: "Is Mira safe to use on private or proprietary repositories?",
        zh: "在私有/商业代码仓库中使用 Mira 安全吗？",
      },
      a: {
        en: "Yes when configured properly. Keep relay.mode=local (mirasim ui-cli --port 4970 config set relay.mode=local) so prompts and code travel directly from your Mac to Anthropic, OpenAI, Google, or local Ollama without touching relay.mirasim.ai, and optionally disable local metadata recording and analytics via touch ~/.mirasim/capture.off and MIRASIM_ANALYTICS=0. On Team/Cloud Spaces, Mira enforces macOS Seatbelt or Linux bubblewrap per-workspace sandboxing and runs 3 negative-control deny tests when verifying AWS STS trust policies.",
        zh: "正确配置下安全可控。将默认路由设为 relay.mode=local 后，提示词与代码直连官方模型或本地 Ollama，完全不经过 relay.mirasim.ai；还可配合 touch ~/.mirasim/capture.off 与 MIRASIM_ANALYTICS=0 关闭本地元数据记录与遥测。团队与云空间则提供 macOS Seatbelt / Linux bubblewrap 工作区级沙箱，并在 AWS STS 验证时自动执行 3 项反向拒绝测试。",
      },
    },
    {
      q: {
        en: "Does Mira work in mainland China or on Windows?",
        zh: "Mira 在中国大陆和 Windows 上能用吗？",
      },
      a: {
        en: "Partially on both. In mainland China and Macau, Mira Credits, Space Network, and hosted Cloud Spaces are geo-blocked, though the free local BYOK desktop workbench works. On Windows, the core desktop workbench runs, but Goal boards, the GUI pane, Share Desktop, and per-workspace OS sandboxing are currently macOS/Linux only.",
        zh: "均有明确限制。中国大陆与澳门地区屏蔽了 Mira Credits、Space Network 与托管云空间，仅本地免费 BYOK 工作台可用；Windows 端可运行基础工作台，但目前缺少 Goal 看板、GUI 面板、桌面共享以及工作区级操作系统沙箱。",
      },
    },
  ],
};

export const productReviews: ProductReview[] = [miraReview];

export function getAllReviews(): ProductReview[] {
  return productReviews;
}

export function getReviewBySlug(slug: string): ProductReview | undefined {
  return productReviews.find((r) => r.slug === slug);
}

export function getAllReviewSlugs(): string[] {
  return productReviews.map((r) => r.slug);
}

export function getLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

export function formatReviewDate(dateString: string, locale: Locale): string {
  const [y, m, d] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
