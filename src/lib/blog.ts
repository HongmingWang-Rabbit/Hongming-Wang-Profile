import type { Locale } from "@/i18n/config";

export interface BlogPost {
  slug: string;
  date: string; // ISO date string
  readingTime: { en: number; zh: number };
  tags: string[];
  coverImage?: string;
  youtubeId?: string;
  videoCaption?: { en: string; zh: string };
  title: { en: string; zh: string };
  subtitle: { en: string; zh: string };
  content: { en: string; zh: string };
}

// Blog post registry — add new posts here
export const blogPosts: BlogPost[] = [
  {
    slug: "five-ai-agent-orchestrators-ranked",
    date: "2026-12-26",
    readingTime: { en: 8, zh: 8 },
    tags: ["AI Agents", "Claude Code", "Codex", "Developer Tools", "Multi-Agent"],
    coverImage: "/blog/five-ai-agent-orchestrators-ranked/cover.png",
    youtubeId: "leQ-QuNWLQQ",
    videoCaption: {
      en: "Full 8-minute walkthrough: 48 hours testing Orca, Herdr, T3 Code, Mira, and AgentsRoom across real production repos, remote SSH boxes, and mobile workflows.",
      zh: "完整 8 分钟实测视频：48 小时在真实生产仓库、远程 SSH 服务器与移动端工作流中深度评测 Orca、Herdr、T3 Code、Mira 与 AgentsRoom。",
    },
    title: {
      en: "I Tested 5 AI Agent Workspaces on Real Repos (Ranked #5 to #1)",
      zh: "实测 5 款多智能体 AI 编排工具：从 #5 到 #1 的真实工程排名",
    },
    subtitle: {
      en: "Once you run Claude Code, Codex, and Antigravity across multiple repositories, remote machines, and your phone, terminal tabs break down fast. Here is what happened when I put Orca, Herdr, T3 Code, Mira, and AgentsRoom through 48 hours of real workloads.",
      zh: "当你同时在多个代码库、远程服务器和手机端并行跑 Claude Code、Codex 与 Antigravity 时，纯终端标签页很快就会失控。我用 48 小时把 Orca、Herdr、T3 Code、Mira 和 AgentsRoom 放进真实项目里硬测了一遍，这是从第 5 到第 1 的完整复盘。",
    },
    content: {
      en: `If you run Claude Code, Codex, and Antigravity across multiple repositories, remote SSH boxes, and your phone, terminal tabs stop scaling very quickly. You lose track of which agent is blocked waiting for approval, which branch needs a code review, and how much quota is left across providers.

So instead of reading landing pages or running toy hello-world demos, I spent 48 hours putting five cross-provider AI agent workspaces through real production workloads: **Orca**, **Herdr**, **T3 Code**, **Mira**, and **AgentsRoom**. Every test ran on actual engineering repos, multi-machine SSH infrastructure, and live marketing deliverables.

Here is what I ran on each tool first, followed by my ranking from #5 to #1.

## Part 1: What I Actually Built and Tested

### 1. Orca: Multi-Layer Nesting & Isolated Git Worktrees

I turned on Orca's Orchestration skill, which supports up to four levels of nested parent-child worker agents, and pointed a top-level Claude orchestrator at a real architecture master plan.

It immediately spun up five child agents in parallel: four Antigravity workers drafting shared interfaces and one Codex reviewer auditing the architecture simultaneously in isolated git worktrees. Because each worker operates on its own worktree branch, parallel edits stay clean without clobbering the main checkout. I also paired Orca's mobile app to track live terminal runs and approvals away from my desk.

![Orca running parallel Codex and Antigravity child agents across isolated git worktrees](/blog/five-ai-agent-orchestrators-ranked/orca-swarm.jpg)

*Orca coordinating a Codex architecture reviewer alongside parallel Antigravity workers in isolated worktrees.*

### 2. Herdr: 3-Machine SSH & Agent-Rewritten Custom UI

Next, I wired my remote Linux nodes (\`tc1\` and \`tc2\`) into Herdr over SSH alongside my local Windows workstation, giving me a single workspace across three machines.

Herdr's standout trick is that agents can rewrite the workspace UI itself on the fly. I asked Antigravity to reskin Herdr into a custom Enter OS layout, then had it build a live Warcraft-style interactive campus map where each agent shows up as a clickable unit roaming between buildings. From there I spawned two Claude Code panes and tested Herdr's inter-agent messaging by piping text between PTYs via its \`hc\` CLI.

![Herdr live custom UI rebuilt by an agent into an interactive Warcraft-style Enter OS campus map](/blog/five-ai-agent-orchestrators-ranked/herdr-custom-ui.jpg)

*Herdr after Antigravity rewrote its UI live into an interactive multi-node Enter OS campus view.*

### 3. T3 Code: Fast Cross-Provider Thread Workbench

T3 Code is an MIT-licensed open-source workbench focused on speed and clean thread management across Claude, Codex, and Gemini models. I asked it to build an interactive synthesizer web app (\`ETHER-9\`) and wire a cross-agent workflow between Claude Opus and Codex.

During that stress test, I caught an important orchestration edge case: when the coordinator checked status, it read the sibling thread history directly rather than completing a clean structured request-response handoff. That single moment clarified where T3 Code shines and where its boundaries sit.

### 4. Mira: Visual Team Graph & Best-in-Class Mobile UX

Mira stood out the moment I opened it. Instead of a wall of raw terminals, you configure specialized assistants (Content Lead, Ads Optimizer, Product Builder, Support, Finance) in a clean visual graph and set a shared goal.

In one real run on a restaurant client workflow, Mira's team researched 22 local venues, audited ad budgets, drafted nine LinkedIn posts, and helped coordinate three edited 9:16 bilingual promo clips. On iPhone, Mira's mobile app felt genuinely native and effortless to read while walking around.

![Mira visual assistant graph showing who delegates to whom across specialized roles](/blog/five-ai-agent-orchestrators-ranked/mira-graph.jpg)

*Mira's visual delegation graph mapping how specialized assistants hand off work.*

### 5. AgentsRoom: Multi-Project Open Space & Hands-Free Voice

Finally, I moved a real multi-repo slate into AgentsRoom. I pointed its Personal Assistant at an older novel-writing project (\`PlotEngine\`) to propose a structured engineering team, then opened **Open Space**, its cross-project Kanban command center.

Across seven active repositories and 15 live agents simultaneously running Claude, Codex, Antigravity, and Grok, Open Space organized every session into clear columns (*Needs you*, *To review*, *Working*, *Waiting on an agent*, *Available*) with live provider quota rings along the top bar. I then stepped away from my keyboard and directed tasks from my phone using AgentsRoom's built-in voice dictation.

![AgentsRoom Open Space Kanban view coordinating 15 live agents across 7 active repositories](/blog/five-ai-agent-orchestrators-ranked/agentsroom-openspace.jpg)

*AgentsRoom Open Space tracking 15 live agents across 7 active repos with real-time CLI provider quota rings.*

---

## Part 2: The Ranking (#5 to #1)

| Rank | Workspace | License / Model | Strongest Advantage | Main Trade-Off |
| --- | --- | --- | --- | --- |
| **#5** | **T3 Code** | MIT Open Source | Fast, uncluttered cross-model threads | Too simple for multi-project orchestration |
| **#4** | **Herdr** | Apache 2.0 (Rust) | Self-modifying UI & multi-machine SSH | Thin PTY pane-piping inter-agent comms |
| **#3** | **Mira** | Freemium Collab | Best mobile UI/UX & team PC sharing | Flat orchestration; no per-project boards |
| **#2** | **Orca** | MIT Open Source | Deep 4-level nesting & git worktrees | Denser, less intuitive day-to-day UI/UX |
| **#1** | **AgentsRoom** | Direct CLI / Multi-Provider | Multi-project Open Space, direct CLI & voice | Rougher visual polish & denser mobile layout |

### #5 — T3 Code

T3 Code gets the fundamentals right. It is MIT open source, lightweight, fast, and gives you a clean thread interface across model providers without ceremony. If you want a minimal local layer to stack alongside your existing editor, it earns its spot.

It finishes fifth simply because it stays thread-centric. Once you need multi-project boards, structured inter-agent reviews, or coordinated swarms across repositories, it is too minimal out of the box.

### #4 — Herdr

Herdr was easily the most fun app I touched all week. Built on an Apache 2.0 Rust core, letting your own agents rewrite and publish live custom layouts is a genuinely creative superpower, and its multi-machine SSH setup worked smoothly across \`tc1\` and \`tc2\`.

What holds Herdr back from serious multi-agent operations is its communication layer. Piping raw text between terminal panes works fine for solo one-person-company builds and weekend side projects, but it lacks the structured mailbox, review states, and ticket coordination needed for heavy parallel engineering.

### #3 — Mira

Credit where it is due: nobody else in this group comes close to Mira's mobile design. The iOS experience is clean, fast, and readable without squinting, and Mira excels at letting teammates share a host PC and collaborate with agents inside a Slack-like space.

Where Mira hits a ceiling for my workflow is orchestration depth and project isolation. Everything lives inside workspace folders with a relatively flat chief-of-staff delegation loop rather than true per-project Kanban boards, review gates, and repo-level agent rosters. When you juggle five or ten production repos, that missing per-project structure becomes friction every day.

### #2 — Orca

Orca came very close to taking first place. It is MIT open source, fulfills almost every serious engineering requirement, and offers the strongest multi-layer parent-child orchestration of the entire group. Being able to nest orchestrators four levels deep while isolating every worker inside its own git worktree makes Orca capable of running genuinely complex software organizations.

Its only real weakness is day-to-day UI/UX clarity. Navigating dense nested terminals and worktree states takes more cognitive effort than it should when you just want an instant pulse check across all active repos.

### #1 — AgentsRoom (My Daily Driver)

AgentsRoom takes the #1 spot because it covers nearly every operational problem I actually hit running parallel AI teams.

To be upfront about the minor trade-offs first: its default UI color palette and agent avatars look rougher than Mira's, and the mobile layout is denser and harder to skim on a small screen. I can live with both because the core engineering primitives are dialed in:

1. **Multi-project Open Space:** Seeing 15 agents across 7 repos grouped by *Needs you* vs. *To review* vs. *Working* eliminates tab-hunting completely.
2. **Accurate hands-free voice dictation:** Talking to my active agents from my phone while walking or grabbing coffee actually works reliably, freeing my hands without slowing down throughput.
3. **Direct local CLI/PTY connection:** Because AgentsRoom drives your real local CLIs (Claude Code, Codex, Antigravity, Grok) directly rather than trapping you inside a proprietary API wrapper, you keep full flexibility over tools, MCP servers, local environments, and provider quotas.

## The Honest Benchmark

At the end of the day, the most honest benchmark for a developer tool is not a feature matrix. It is which app stays open on your desktop a week later. Right now, AgentsRoom is the one actively running my production repositories, with Orca as my top open-source pick whenever I need deep multi-layer worktree nesting.

If you are coordinating parallel coding agents across multiple projects, what workspace are you running right now?`,
      zh: `当你开始在多个代码库、远程 SSH 服务器和手机之间同时跑 Claude Code、Codex 和 Antigravity 时，传统的终端多标签页很快就会失控。你根本分不清哪个 agent 卡在等你确认、哪个分支正等着 Code Review、以及各个 CLI 供应商还剩多少额度。

所以我没有看官网宣传页，也没有拿 Hello World 玩具项目走过场，而是花了 48 小时，把 **Orca**、**Herdr**、**T3 Code**、**Mira** 和 **AgentsRoom** 这五款跨平台、跨模型的多智能体编排工具，全部丢进真实生产仓库、多机 SSH 集群和实战内容交付流程里硬测了一遍。

下面先还原我在每款工具上真实跑过的工作流，再给出从 #5 到 #1 的最终排名。

## 第一部分：真实项目实战记录

### 1. Orca：多层父子嵌套与 Git Worktree 隔离

我打开了 Orca 的 Orchestration 技能（支持最高 4 层父子 Worker 嵌套），把一份真实的架构主方案交给了顶层 Claude 编排器。

它立刻并行拉起了 5 个子 agent：4 个 Antigravity Worker 分头起草共享接口契约，同时 1 个 Codex Reviewer 在独立的 Git Worktree 分支里同步审查架构缺陷。因为每个 Worker 都在隔离的 Worktree 中运行，并行修改完全不会污染主目录。我还连上了 Orca 手机端，在离开电脑时实时盯终端日志并处理审批。

![Orca 在独立 Git Worktree 中并行调度 Codex 审查与 Antigravity 子智能体](/blog/five-ai-agent-orchestrators-ranked/orca-swarm.jpg)

*Orca 同时调度 Codex 架构审查者与多个 Antigravity 子智能体在隔离的 Worktree 中并行推进。*

### 2. Herdr：三机 SSH 联动与可自我改写的自定义 UI

接着我把远程 Linux 节点 \`tc1\` 和 \`tc2\` 通过 SSH 接进了 Herdr，和本地 Windows 工作站组成三机统一工作台。

Herdr 最抓人眼球的能力是让 agent 实时重写工作台自身的 UI。我先让 Antigravity 把界面换肤成 Enter OS 风格，接着又让它直接做了一张魔兽争霸风格的可交互园区地图，每个运行中的 agent 都化身成在建筑间走动的像素小人。随后我开了两个 Claude Code 终端窗格，通过它的 \`hc\` 命令行工具实测了窗格之间的跨 agent 传话。

![Agent 实时将 Herdr 界面重绘为魔兽风格 Enter OS 园区地图](/blog/five-ai-agent-orchestrators-ranked/herdr-custom-ui.jpg)

*Antigravity 实时改写 Herdr UI 后生成的魔兽风多节点园区视图。*

### 3. T3 Code：轻量级跨模型线程工作台

T3 Code 是一款 MIT 开源的轻量级工作台，主打在 Claude、Codex 和 Gemini 之间快速切换与清晰对话。我让它从零构建了一个交互式合成器网页应用（\`ETHER-9\`），并测试了 Claude Opus 与 Codex 之间的跨线程协作。

在这次压力测试中，我抓到了一个很真实的边界情况：协调者在检查进度时，是通过直接读取兄弟线程历史记录来凑结果，而不是完成一次干净的结构化请求-回执交接。这一幕直接暴露了它最适合的场景和能力上限。

### 4. Mira：可视化团队拓扑与全场最佳移动端 UX

打开 Mira 的第一眼就能感受到设计水准的差距。它没有把一堆黑框终端直接糊在你脸上，而是用一张清晰的可视化协作图配置不同角色的助手（内容负责人、投放优化、产品研发、客服、财务），统一围绕一个目标协同推进。

在一次真实的餐饮客户营销实战中，Mira 团队自动调研了 22 家本地门店、审计了投放预算、起草了 9 篇 LinkedIn 贴文，并配合推进了 3 条 9:16 双语短视频。切到 iPhone 端时，Mira 的移动端体验极其顺手，干净易读，在外面走路也能轻松操作。

![Mira 可视化多助手委派关系图](/blog/five-ai-agent-orchestrators-ranked/mira-graph.jpg)

*Mira 的可视化委派图谱，清晰呈现不同角色助手之间的任务流转。*

### 5. AgentsRoom：多项目 Open Space 看板与免提语音指令

最后我把一整套真实的多仓库任务搬进了 AgentsRoom。先让它的个人助理分析一个老的小说创作项目（\`PlotEngine\`）并组建工程团队，随后打开了跨项目总控台 **Open Space**。

在 7 个活跃仓库、15 个在线 agent 同时跑 Claude、Codex、Antigravity 和 Grok 的高压状态下，Open Space 把每个会话清晰归类进 *Needs you*、*To review*、*Working*、*Waiting on an agent* 和 *Available* 五列，顶部实时显示各家 CLI 的额度环。离开电脑后，我直接用 AgentsRoom 手机端内置的语音转写下发指令，全程免提推进项目。

![AgentsRoom Open Space 看板同时调度 7 个仓库与 15 个在线智能体](/blog/five-ai-agent-orchestrators-ranked/agentsroom-openspace.jpg)

*AgentsRoom Open Space 同时管理 7 个真实代码库和 15 个在线智能体，顶部实时监控 4 家 CLI 额度。*

---

## 第二部分：从 #5 到 #1 最终排名

| 排名 | 工具 | 开源/协议 | 最大亮点 | 核心短板 |
| --- | --- | --- | --- | --- |
| **#5** | **T3 Code** | MIT 开源 | 极简轻量、跨模型线程清爽 | 过于简单，缺乏多项目编排能力 |
| **#4** | **Herdr** | Apache 2.0 (Rust) | 可让 AI 实时魔改 UI、多机 SSH | 窗格文本管道式通信偏弱 |
| **#3** | **Mira** | 免费增值协作 | 移动端 UI/UX 断层第一、团队共享电脑 | 编排扁平、缺少按项目隔离的看板 |
| **#2** | **Orca** | MIT 开源桌面端 | 最强 4 层父子嵌套与 Git Worktree 隔离 | 日常 UI/UX 偏密、上手不够直观 |
| **#1** | **AgentsRoom** | 直连本地 CLI | 多项目 Open Space、直连 CLI、高准确度语音 | 配色头像不够精致、手机排版偏紧凑 |

### #5 — T3 Code

T3 Code 把基本功做得很干净：MIT 开源、轻量敏捷、跨模型切线程毫无负担。如果你只是想在现有开发流之上叠加一层极简的多模型管理界面，它很顺手。

排在第五的原因也很直接——它本质上仍以单线程对话为中心，面对多仓库并行、结构化代码评审与复杂编排时显得过于单薄。

### #4 — Herdr

Herdr 绝对是这一周玩起来最有趣的产品。基于 Apache 2.0 的 Rust 内核，允许智能体自己改写并发布自定义 UI 非常有想象力，多机 SSH 接入 \`tc1\` 与 \`tc2\` 也非常丝滑。

真正拖累它进入主力生产环境的，是智能体之间的通信层。靠命令行往终端窗格里塞文本，做一人公司（OPC）或 Vibe Coding 副业项目完全够用，但支撑不了需要严谨状态流转与评审闭环的复杂工程团队。

### #3 — Mira

先给 Mira 应得的掌声：在移动端设计上，这次评测里没有任何对手能和它一战。iPhone 端清爽直观，而且非常适合把你的电脑和智能体共享给团队成员一起协作，用起来很像面向人机协同的 Slack 或强化版 Grok Bots。

但对多项目工程团队而言，它的两个短板同样明显：编排能力偏扁平，且只有工作区文件夹概念，没有真正按代码库隔离的多项目看板。当你手上同时挂着七八个生产仓库时，缺少按项目维度的状态管理每天都会带来额外摩擦。

### #2 — Orca

Orca 离第一名只有一步之遥。它几乎满足了我对多智能体工程编排的全部硬核需求，而且是全场唯一把多层父子嵌套（最高 4 层）与独立 Git Worktree 隔离做到极致的 MIT 开源方案，完全有能力支撑复杂组织级的研发运转。

唯一的扣分项在于日常交互体验不够直观，面对层层嵌套的终端和工作树，想在几秒内扫清所有项目的全局进度仍然有点费劲。

### #1 — AgentsRoom（我的主力日常工具）

AgentsRoom 拿下第一名，是因为它几乎把我在真实多智能体开发里踩过的所有坑都补齐了。

先说清楚两个我可以接受的小毛病：默认界面配色和智能体头像不如 Mira 精致，手机端信息密度也偏高、小屏阅读稍显吃力。但它的三大核心优势直接拉开了身位：

1. **多项目 Open Space 全局看板**：7 个仓库、15 个在线智能体按「需要你」「待评审」「运行中」自动分层，彻底告别切标签找窗口。
2. **高准确度手机语音转写**：离开工位时直接口述指令即可调度项目，真正解放双手，不打断工程节奏。
3. **直连本地 CLI / PTY**：不被封闭 API 壳子绑死，直接驱动你本机的 Claude Code、Codex、Antigravity 与 Grok CLI，本地工具链、MCP 服务与额度配置保留最高自由度。

## 最诚实的评分标准

说到底，评测一款开发者工具最诚实的指标从来不是参数对比表，而是一周之后你的电脑上依然常开着哪一个。对我来说，今天真正在背后同时跑满多个生产项目的，就是 AgentsRoom；而在需要极致开源、深层父子工作树编排的场景下，Orca 是我的首选备选。

你现在是用什么工作台来同时调度多个编程智能体的？欢迎在评论区聊聊你的配置。`,
    },
  },
  {
    slug: "web-summit-vancouver-north-american-tech-shift",
    date: "2026-12-20",
    readingTime: { en: 8, zh: 8 },
    tags: ["Web Summit Vancouver", "Canadian Tech", "Venture Capital", "AI Compute", "British Columbia"],
    coverImage: "/blog/web-summit-vancouver-north-american-tech-shift/web-summit-centre-stage.jpg",
    youtubeId: "U3hlaz_uwns",
    videoCaption: {
      en: "Official broadcast: Web Summit Vancouver 2026 Opening Night (Web Summit official YouTube channel).",
      zh: "官方直播录像：Web Summit Vancouver 2026 开幕之夜（Web Summit 官方 YouTube 频道）。",
    },
    title: {
      en: "Web Summit Vancouver and the Westward Shift of North America's Flagship Tech Stage",
      zh: "Web Summit Vancouver：北美旗舰科技峰会西移背后的温哥华算力与创投格局",
    },
    subtitle: {
      en: "From my vantage point building AI infrastructure in Greater Vancouver, here is what a $6.6M federal anchor, a $30M testbed expansion, a $20M SFU–InBC fund, and domestic trade rails actually change — and where execution still falls short.",
      zh: "站在大温一线建设 AI 基础设施的视角，看 660 万加元联邦锚定资金、3000 万加元测试床扩容、2000 万加元 SFU–InBC 基金与国内贸易通道究竟改变了什么，又还有哪些硬骨头待啃。",
    },
    content: {
      en: `When Web Summit confirmed in June 2024 that it was retiring Toronto's Collision conference and moving its North American flagship west to launch **Web Summit Vancouver** starting in May 2025, my first reaction as a founder building production AI infrastructure in Greater Vancouver was guarded. Flagship tech conferences are famously good at filling hotel rooms for four nights, generating sizzle reels, and leaving local startups facing the exact same enterprise sales cycles and capital bottlenecks on Monday morning.

After watching the official Opening Night broadcast and reading through two years of federal and provincial filings from June 2024 through May 2026, my assessment shifted. What actually mattered was not the stage production along Coal Harbour. It was how systematically British Columbia and Ottawa used a three-year conference calendar as a public forcing function — aligning university venture vehicles, industrial adoption testbeds, domestic trade programming, and federal AI compute announcements onto one Pacific deadline.

![Vancouver Convention Centre West waterfront across Coal Harbour, host venue for Web Summit Vancouver](/blog/web-summit-vancouver-north-american-tech-shift/vancouver-convention-centre.jpg)

*Vancouver Convention Centre West waterfront, host venue for Web Summit Vancouver. Photo: Chris, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons.*

## A Three-Year Pacific Anchor Built Around Real Workforce Scale

The structural anchor started in June 2024, when Minister Harjit S. Sajjan announced **$6.6 million from Pacific Economic Development Canada (PacifiCan)** to **Destination Vancouver** to host Web Summit in Vancouver for three consecutive years beginning May 2025. Rather than a single tourism agency bidding alone, the host coalition lined up Destination Vancouver, PacifiCan, the Province of British Columbia, Innovate BC, Invest Vancouver, and the City of Vancouver.

Hiring engineers and deploying software in the Lower Mainland, I run into a persistent coastal blind spot whenever I talk to investors outside the Pacific Northwest. Many still mentally file Vancouver as a lifestyle satellite or a nearshore engineering outpost for Seattle and San Francisco tech giants. The official numbers across PacifiCan's 2024 and 2025 filings undercut that caricature: British Columbia's technology sector spans **more than 12,000 companies** (up from the 11,000+ figure cited in the 2024 release), employing between **182,000 highly skilled tech workers** and **over 200,000 people** depending on the provincial-federal workforce definition used across filings.

The growth velocity is harder to dismiss. Between 2016 and 2021, Vancouver ranked **first in North America for high-tech job growth at 62.7%**, while B.C. tech salaries average nearly **80% above the provincial baseline**. PacifiCan's May 2025 briefing also notes that Vancouver anchors Canada's fastest-growing life sciences cluster and the world's second-largest virtual and augmented reality cluster, backed by a decade in which PacifiCan and its predecessor, Western Economic Diversification Canada (WD), deployed over **$281 million** directly into tech companies and **$187 million** into ecosystem non-profits. You can sense the pace of that Pacific stage in Web Summit's official [2025 Event Highlights](https://www.youtube.com/watch?v=qFmEwLwCUDU) and [2026 Day One broadcast](https://www.youtube.com/watch?v=FrhFEl8yKGE).

## The $30 Million Testbed Engine: Turning Ports, Airports, and Labs Into Reference Customers

For working founders, the most consequential policy move around Web Summit Vancouver's launch was not a branding campaign — it was procurement de-risking. On the eve of the inaugural May 2025 summit, Minister **Gregor Robertson** (joined by federal AI Minister **Evan Solomon**, B.C. Jobs, Economic Development and Innovation Minister **Diana Gibson**, and Innovate BC CEO **Peter Cowan**) announced **over $1.8 million** under PacifiCan's **Regional Artificial Intelligence Initiative**, its first allocation through that stream, directly into two B.C. **Integrated Marketplace** testbed deployments:

- **Vancouver International Airport (YVR):** Funding the next phase of self-driving robotic mobility pods built by Vancouver's **A&K Robotics** to help travellers with mobility challenges navigate terminals. A&K Robotics COO and co-founder **Jessica Yip** reported that proving the AI-enabled system inside a live international airport triggered inbound interest from major airport operators across Europe and Asia.
- **Provincial Health Services Authority (PHSA):** Advancing digital pathology workflows hosted through Provincial Laboratory Medicine Services, applying AI to analyze digitized tissue imagery and accelerate cancer and disease diagnostics.

Days later, on May 30, 2025, British Columbia followed through via **B.C. Budget 2025** with an additional **$30 million over three years** to expand the Integrated Marketplace, delivered by Crown agency **Innovate BC**. That expansion builds directly on the province's initial **$11.5 million** commitment and PacifiCan's **$9.9 million** launch investment from 2023 — capital that had already supported **17 solution providers** and **more than 30 live projects** across **four strategic testbeds**: YVR, the **Prince Rupert Port Authority**, the **Vancouver Fraser Port Authority**, and the provincial health testbed. At the port testbed, Victoria-based **MarineLabs Data Systems** (CEO **Scott Beatty**) used the program to validate marine-safety and climate-resilience sensor technology under real coastal operating conditions.

Anyone who has tried selling enterprise software or AI hardware to regulated infrastructure knows why this architecture matters. A seed-stage startup rarely dies because its demo fails in a slide deck; it dies waiting eighteen months for its first credible reference customer. Giving local teams paid, live operational environments at an international airport, two Pacific ports, and a provincial hospital network solves a real commercial choke point.

![Panel discussion on the SaaS Monster stage at Web Summit](/blog/web-summit-vancouver-north-american-tech-shift/web-summit-saas-stage.jpg)

*Enterprise software and cybersecurity executives on the SaaS Monster stage at Web Summit. Official photo: Web Summit, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons.*

## May 2026: The $20 Million SFU–InBC Fund and B.C.'s Look West Targets

By the second edition in May 2026, provincial and institutional actors clearly treated Web Summit week as a capital-deployment deadline. On May 12, 2026, B.C. Minister of Jobs and Economic Growth **Ravi Kahlon** announced that **InBC Investment Corp.** (Chief Investment Officer **Thomas Park**) and **Simon Fraser University** (VP of Research and Innovation **Dugan O'Neil**) were launching the **$20 million SFU Innovates Venture Fund**.

The capital stack is structured to crowd in private participation: **$7.5 million** from InBC, **$7.5 million** from SFU, and up to **$5 million** raised from outside investors and philanthropic donors. Its mandate targets early-stage B.C. ventures spun out by SFU faculty, students, and alumni across **life sciences, deep tech, and clean tech**. SFU has already supported **more than 500 ventures**, and officials pointed to **Photonic Inc.** — co-founded by SFU professor and Chief Quantum Officer **Stephanie Simmons** — as the commercial benchmark. Photonic has attracted **$375 million in investment** and created **more than 160 jobs** while keeping commercial-scale quantum computing and networking IP anchored in Greater Vancouver.

The fund sits inside B.C.'s **Look West** economic strategy, which sets concrete multi-year targets: lifting the economic value of provincial tech sectors by **75%** while doubling tech employment to **400,000**, and lifting life sciences economic impact by **75%** while doubling employment to **40,000**. In the exact same May 2026 window, ISED confirmed that federal AI Minister **Evan Solomon** attended Web Summit Vancouver to unveil new federal investments in Canadian **AI compute**.

## Canada Connect and the Unfinished Business of Domestic Enterprise Sales

One under-covered May 2026 announcement deserves far more attention from B.C. founders. At the *Canada Connect: Domestic Trade Reception* held during Web Summit Vancouver, Minister **Jill McKnight** (speaking on behalf of Minister Gregor Robertson) announced **over $3.2 million from PacifiCan** for the **Greater Vancouver Board of Trade (GVBOT)** and its subsidiary **World Trade Centre–Vancouver** to deliver **Canada Connect**.

The program executes Ottawa's April 2026 **Domestic Trade Commissioners Network**, offering market intelligence, training, and domestic trade missions so B.C. companies can win customers in other provinces. GVBOT — established in 1887 and representing roughly one-third of B.C.'s workforce under President and CEO **Bridgitte Anderson** — brings a World Trade Centre track record of helping **over 600 companies** generate hundreds of millions in revenue. The underlying macro math in PacifiCan's filing is stark: roughly **$530 billion** in goods and services crosses provincial and territorial borders annually (nearly **20% of Canadian GDP**), yet internal trade friction persists, and removing federal, provincial, and territorial barriers could expand GDP by up to **$200 billion** over time — roughly **$5,100 per Canadian**.

For a Greater Vancouver B2B software or AI startup, interprovincial friction is an everyday headache. Too many Canadian founders treat Toronto or Montréal enterprise procurement as harder to crack than selling directly into California or Texas. Fixing domestic buyer discovery is overdue.

## Where Sovereign Compute Meets Production Latency

Still, reading press releases from a founder's desk at **Molecules AI Inc.** in Greater Vancouver — where we run multi-agent orchestration, GPU video-generation workloads, and low-latency multilingual voice systems in production every day — leaves me with three sharp critiques that keynote panels rarely confront head-on:

1. **Compute-access latency beats announcement size.** Federal AI compute announcements look bold on a main-stage slide, but commercial teams operating GPU clusters measure reality in two metrics: **how many days it takes to provision usable GPUs** and **all-in unit cost per GPU-hour or million tokens**. If sovereign compute programs require six to nine months of grant applications, committee reviews, and rigid hardware reservations, shipping startups will stay on U.S. hyperscalers and bare-metal GPU clouds while sovereign capacity sits underutilized by fast-moving commercial teams.
2. **Follow-on lead capital remains the real B.C. bottleneck.** The $20 million SFU–InBC vehicle plugs a genuine gap between lab research and institutional seed rounds. Yet Canada's west coast still suffers when strong deep-tech and applied-AI companies try to raise $10 million to $30 million Series A and B rounds led by domestic conviction capital rather than waiting for U.S. lead term sheets that quietly pull executive hiring south of the border.
3. **Enterprise conversion lags conference attendance.** Bringing thousands of global founders, investors, and technology leaders into downtown Vancouver creates surface area, and testbeds like YVR and PHSA prove public-sector buyers can adopt homegrown AI. The next leap requires private Canadian banks, logistics firms, healthcare systems, and telecom operators to move from exploratory pilots to multi-year recurring software contracts.

## The Real Scorecard Between Summit Week and October

Web Summit Vancouver has already accomplished something long overdue: it ended the habit of treating British Columbia as a secondary branch-office market and put federal AI policy, provincial testbeds, university spin-out funds, and international investors onto the same Pacific calendar.

The real verdict on the three-year $6.6 million federal bet will not be written in May badge counts or waterfront cocktail parties. It will be written each October, when we count how many international funds that flew into YVR returned to actually lead B.C. robotics, quantum, and applied-AI rounds — and how many local engineering teams turned summit introductions and testbed pilots into durable enterprise revenue without leaving Canada to scale.

*Primary sources & official broadcasts: [PacifiCan June 2024 ($6.6M Web Summit anchor)](https://www.canada.ca/en/pacific-economic-development/news/2024/06/pacifican-funding-of-66-million-will-connect-bc-tech-sector-to-global-opportunities.html), [PacifiCan May 2025 ($1.8M Regional AI Initiative & Testbeds)](https://www.canada.ca/en/pacific-economic-development/news/2025/05/government-of-canada-invests-in-bc-tech-sector-as-canada-welcomes-the-world-to-vancouver.html), [Province of B.C. May 30, 2025 ($30M Integrated Marketplace)](https://news.gov.bc.ca/releases/2025JEDI0020-000520), [Province of B.C. May 12, 2026 ($20M SFU Innovates Venture Fund)](https://news.gov.bc.ca/releases/2026JEG0034-000533), [PacifiCan May 2026 ($3.2M Canada Connect)](https://www.canada.ca/en/pacific-economic-development/news/2026/05/government-of-canada-helps-bc-businesses-unlock-new-domestic-markets.html), [ISED May 2026 AI Compute Advisory](https://www.canada.ca/en/innovation-science-economic-development/news/2026/05/minister-solomon-to-attend-web-summit-vancouver-and-announce-investments-in-ai-compute.html), and [Web Summit Official YouTube](https://www.youtube.com/watch?v=U3hlaz_uwns).*`,
      zh: `2024 年 6 月，当 Web Summit 宣布停办多伦多 Collision 峰会、从 2025 年 5 月起把北美旗舰大会西移至温哥华启动 **Web Summit Vancouver** 时，作为一名在大温哥华一线搭建生产级 AI 基础设施的创业者，我最初的判断其实相当保守。全球大型科技峰会最拿手的事情，是把市中心酒店订满四天、剪出一支节奏紧凑的宣传短片，而到了下周一早上，本地初创公司面对的企业采购周期和融资断层往往纹丝不动。

但在完整观看官方开幕之夜录像、并系统梳理 2024 年 6 月至 2026 年 5 月之间加拿大联邦与卑诗省的多份公开公告后，我改观了。真正值得记录的并非高豪港畔的舞台灯光，而是卑诗省与渥太华把这场三年期大会当成了公开的政策交卷节点——把高校创投基金、真实场景测试床、国内跨省贸易计划与联邦 AI 算力投资，全部压进了同一个太平洋时间窗口。

![温哥华会议中心西翼海滨全景，Web Summit Vancouver 主会场](/blog/web-summit-vancouver-north-american-tech-shift/vancouver-convention-centre.jpg)

*温哥华会议中心西翼海滨全景，Web Summit Vancouver 举办地。摄影：Chris，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，来源：Wikimedia Commons。*

## 三年期太平洋锚点背后，是被低估的本地工程体量

这一轮布局的制度起点落在 2024 年 6 月：当时负责加拿大太平洋经济发展署（PacifiCan）的部长 Harjit S. Sajjan 在多伦多 Collision 现场宣布向 **Destination Vancouver** 拨付 **660 万加元**，支持温哥华自 2025 年 5 月起连续三年承办 Web Summit。参与申办的不是单一文旅机构，而是由 Destination Vancouver、PacifiCan、卑诗省政府、Innovate BC、Invest Vancouver 与温哥华市政府组成的联合体。

常年在大温招工程团队、推产品上线，每次与太平洋西北地区之外的投资人沟通，我都能感受到一种挥之不去的刻板印象——外界依然容易把温哥华看成硅谷或西雅图大厂的研发分部。PacifiCan 在 2024 与 2025 年发布的官方统计直接打破了这种认知：卑诗省科技产业已覆盖 **超过 12,000 家企业**（2024 年口径为逾 11,000 家），不同统计维度下的从业规模在 **逾 18.2 万名高技能科技人才** 至 **逾 20 万名科技从业者** 之间。

更具说服力的是增速与薪酬结构：2016 至 2021 年间，温哥华以 **62.7%** 的高科技就业增幅位居 **北美第一**，卑诗省科技岗位平均薪资比全省均值高出近 **80%**。PacifiCan 2025 年 5 月的通报还指出，温哥华拥有加拿大增速最快的生命科学产业集群以及全球第二大虚拟现实与增强现实（VR/AR）集群；过去十年间，PacifiCan 及其前身加拿大西部经济多元化署（WD）累计向本地科技企业直接投入逾 **2.81 亿加元**，向产业非营利支撑机构投入 **1.87 亿加元**。大会现场的节奏与国际化密度，可以从官方 [2025 精彩回顾](https://www.youtube.com/watch?v=qFmEwLwCUDU) 和 [2026 首日舞台直播](https://www.youtube.com/watch?v=FrhFEl8yKGE) 中清晰看到。

## 3,000 万加元测试床引擎：把机场、港口和医院变成首个标杆客户

对真正做产品的创业者而言，围绕 Web Summit Vancouver 落地的最硬核政策并不是城市宣传片，而是帮早期团队打通真实采购。2025 年 5 月首届大会开幕前夕，联邦部长 **Gregor Robertson** 联手联邦 AI 部长 **Evan Solomon**、卑诗省就业、经济发展与创新厅长 **Diana Gibson** 及 Innovate BC 首席执行官 **Peter Cowan** 宣布，通过 PacifiCan 的 **区域人工智能计划（Regional Artificial Intelligence Initiative）** 拨出首批 **逾 180 万加元**，投向 **Integrated Marketplace（综合市场测试床计划）** 下的两个 AI 实战项目：

- **温哥华国际机场（YVR）：** 推进温哥华本土企业 **A&K Robotics** 研发的自动驾驶助行机器人舱在航站楼进入下一阶段实测，帮助行动不便旅客穿行机场。A&K Robotics 联合创始人兼首席运营官 **Jessica Yip** 披露，正是机场测试床的真实运行背书，让欧洲与亚洲多家大型国际机场运营方主动找上门探讨合作。
- **卑诗省卫生服务局（PHSA）：** 在省级医学检验服务体系（Provincial Laboratory Medicine Services）承载的医疗测试床上，推进 AI 分析数字化组织切片影像，加速病理数字化与癌症及疾病诊断。

紧接着在 2025 年 5 月 30 日，卑诗省借 **2025 财年预算案** 宣布未来三年再追加 **3,000 万加元**，交由省属机构 **Innovate BC** 扩容 Integrated Marketplace。此前卑诗省已初始投入 **1,150 万加元**、PacifiCan 自 2023 年起配套投入 **990 万加元**，累计服务 **17 家方案供应商**、落地 **30 余个实战项目**，覆盖 **四大核心测试床**：YVR 机场、**鲁珀特王子港务局**、**温哥华弗雷泽港务局** 以及省级医疗测试床。例如维多利亚的 **MarineLabs Data Systems**（CEO **Scott Beatty**）便依托港口测试床验证了海事安全与气候韧性传感系统，并借此拓展海外市场。

只要做过面向强监管基础设施的 ToB 软件或 AI 硬件，就会明白这套机制的价值：早期团队很少死在 PPT 演示上，大多死在苦等十八个月拿不到第一个权威参考客户的路上。把国际机场、两大太平洋深水港和省级医疗系统开放成真实试炼场，切中的正是商业化最卡脖子的那一环。

![Web Summit SaaS Monster 舞台上的企业软件与网络安全高管对谈](/blog/web-summit-vancouver-north-american-tech-shift/web-summit-saas-stage.jpg)

*Web Summit SaaS Monster 舞台上的企业软件与网络安全高管对谈。官方摄影：Web Summit，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，来源：Wikimedia Commons。*

## 2026 年 5 月：2,000 万加元 SFU–InBC 基金与卑诗省 Look West 目标

到了 2026 年 5 月第二届峰会，省政府与高校基金明显已把 Web Summit 周当成了真金白银的集中发布窗口。2026 年 5 月 12 日，卑诗省就业与经济增长厅长 **Ravi Kahlon** 宣布，**InBC Investment Corp.**（首席投资官 **Thomas Park**）与 **西门菲莎大学（SFU）**（科研与创新副校长 **Dugan O'Neil**）联合发起规模 **2,000 万加元的 SFU Innovates 创投基金**。

资金架构明确兼顾公共引导与市场募资：InBC 与 SFU 各出资 **750 万加元**，同时向外部投资机构与慈善捐赠方再募集最高 **500 万加元**，重点投向 SFU 教研人员、学生及校友孵化的早期企业，聚焦 **生命科学、深科技与清洁技术**。SFU 迄今已孵化 **超过 500 家初创项目**，省府给出的标杆案例是 SFU 衍生量子计算公司 **Photonic Inc.**（联合创始人兼首席量子官 **Stephanie Simmons**）——已累计融资 **3.75 亿加元**、创造 **逾 160 个高薪岗位**，并把核心知识产权留在了大温。

这支基金直接服务于卑诗省的 **Look West** 经济战略：推动科技产业经济价值提升 **75%**、科技就业翻倍至 **40 万人**，同时推动生命科学产业经济影响力提升 **75%**、就业翻倍至 **4 万人**。同一周内，加拿大创新、科学与经济发展部（ISED）亦确认联邦 AI 部长 **Evan Solomon** 亲赴 Web Summit Vancouver 宣布新的联邦 **AI 算力** 投资。

## Canada Connect 与加拿大本土跨省企业销售的未竟功课

2026 年 5 月还有一项容易被科技圈忽略、却直指本土增长痛点的发布。在 Web Summit Vancouver 期间举行的 *Canada Connect 国内贸易招待会* 上，联邦部长 **Jill McKnight**（代表 Gregor Robertson）宣布由 PacifiCan 向 **大温哥华贸易局（GVBOT）** 及其下属 **温哥华世界贸易中心（World Trade Centre–Vancouver）** 拨款 **逾 320 万加元**，运行 **Canada Connect** 计划。

该项目承接渥太华于 2026 年 4 月启动的 **国内贸易专员网络（Domestic Trade Commissioners Network）**，通过市场情报、定向培训与跨省商贸团，帮卑诗企业打开其他省份的企业客户市场。成立于 1887 年的 GVBOT（总裁兼 CEO **Bridgitte Anderson**）会员覆盖卑诗省三分之一劳动力，其世贸中心团队此前已协助 **超过 600 家企业** 带来数亿加元新增营收。PacifiCan 通报里的宏观数字非常刺眼：每年在加拿大各省和地区之间流动的商品与服务总额约 **5,300 亿加元**（接近加拿大 GDP 的 **20%**），但省际贸易壁垒长期存在——若全面破除联邦、省及地区间内部壁垒，长期有望为加拿大 GDP 额外贡献高达 **2,000 亿加元**，折合每位居民约 **5,100 加元**。

对大温的 B2B 软件与 AI 创业者来说，跨省获客难不是理论问题，而是日常现实：很多本地团队甚至觉得卖进加州和德州，比打通多伦多或蒙特利尔的本土企业采购还直接。把国内买方网络打通，本就该早点补课。

## 当主权算力撞上生产延迟：一线建设者的三点追问

不过，坐在大温经营 **Molecules AI Inc.**、每天在生产环境里跑多智能体编排、GPU 视频推理管线与低延迟多语种语音系统的位置上，看完这些公告后，我仍有三个主舞台上很少被正面拆解的尖锐问题：

1. **算力交付延迟比补贴总额更致命。** 联邦“主权 AI 算力”写在主舞台 PPT 上很有气势，但真正在跑推理和训练集群的商业团队只看两件事：**几天能拿到可用 GPU**，以及 **每张卡小时或每百万 token 的全口径真实单价**。如果公共算力项目要走六到九个月的申报、专家评审和僵化配额流程，商业创业者只会继续刷卡用美国超大规模云商和裸金属 GPU 集群。
2. **成长轮本土领投资本仍是卑诗省最大的短板。** 2,000 万加元的 SFU–InBC 基金补上了实验室到种子轮之间的关键断层，但当卑诗省的深科技和应用 AI 团队成长到需要融资 1,000 万至 3,000 万加元的 A/B 轮时，本地依然稀缺敢独自领投的机构支票，最终常常只能等美国基金发 Term Sheet，顺带把核心高管与总部重心拉向南边。
3. **参会热度不等于企业级复购转化。** 每年把数以千计的国际创始人、投资人与科技领袖请进温哥华市中心确实能扩大触达面，YVR 与 PHSA 测试床也证明公共机构能够采购本土 AI；但真正决定生态上限的，是加拿大本土大行、物流企业、医疗集团和电信商愿不愿意从试点预算走向多年期经常性软件合同。

## 从五月峰会周到十月交卷期：真正的记分卡

Web Summit Vancouver 已经做成了一件迟到多年的事：它不再把加拿大西岸当作硅谷或多伦多的边缘配角，而是迫使联邦算力政策、省级测试床、高校创投基金与国际资本在同一个太平洋日程表上正面交汇。

这笔 660 万加元三年期联邦投入的真实成绩单，不会写在五月发出的胸牌数量或海滨酒会上，而要看每年十月回头盘点时——五月飞进 YVR 的国际基金究竟有多少家真正回来领投了卑诗省的机器人、量子计算与应用 AI 团队，又有多少本地工程团队把测试床试点与峰会人脉转化成了可持续的企业营收，而无需离开加拿大就能做大。

*一手信源与官方录像：[PacifiCan 2024 年 6 月公告（660 万加元三年锚定）](https://www.canada.ca/en/pacific-economic-development/news/2024/06/pacifican-funding-of-66-million-will-connect-bc-tech-sector-to-global-opportunities.html)、[PacifiCan 2025 年 5 月公告（180 万区域 AI 计划与测试床）](https://www.canada.ca/en/pacific-economic-development/news/2025/05/government-of-canada-invests-in-bc-tech-sector-as-canada-welcomes-the-world-to-vancouver.html)、[卑诗省府 2025 年 5 月 30 日公告（3,000 万加元测试床扩容）](https://news.gov.bc.ca/releases/2025JEDI0020-000520)、[卑诗省府 2026 年 5 月 12 日公告（2,000 万 SFU Innovates 基金）](https://news.gov.bc.ca/releases/2026JEG0034-000533)、[PacifiCan 2026 年 5 月公告（320 万 Canada Connect 计划）](https://www.canada.ca/en/pacific-economic-development/news/2026/05/government-of-canada-helps-bc-businesses-unlock-new-domestic-markets.html)、[ISED 2026 年 5 月联邦 AI 算力通报](https://www.canada.ca/en/innovation-science-economic-development/news/2026/05/minister-solomon-to-attend-web-summit-vancouver-and-announce-investments-in-ai-compute.html) 及 [Web Summit 官方 YouTube 直播](https://www.youtube.com/watch?v=U3hlaz_uwns)。*`,
    },
  },
  {
    slug: "all-in-2026-montreal-sovereign-open-source-ai",
    date: "2026-12-18",
    readingTime: { en: 8, zh: 8 },
    tags: ["ALL IN", "AI Sovereignty", "Open Source AI", "Montréal", "LawZero"],
    coverImage: "/blog/all-in-2026-montreal-sovereign-open-source-ai/palais-des-congres-montreal.jpg",
    youtubeId: "vUCo7-0-YQg",
    videoCaption: {
      en: "Official video: ALL IN Canada — Canada's Largest AI Event (ALL IN Canada official YouTube channel). Also watch Minister Evan Solomon's ALL IN 2026 opening keynote broadcast on YouTube.",
      zh: "官方视频：ALL IN Canada — 加拿大最大规模人工智能峰会（ALL IN Canada 官方 YouTube 频道）。",
    },
    title: {
      en: "ALL IN 2026 in Montréal: Open-Source AI Alliances, Transatlantic Mergers, and Canada's Safe-AI Bet",
      zh: "蒙特利尔 ALL IN 2026 深度观察：开源 AI 联盟、跨大西洋合并与加拿大安全 AI 重注",
    },
    subtitle: {
      en: "An engineering read on ALL IN 2026: why a 50/50 builder-to-buyer floor, a CAD 150M + EUR 100M LawZero commitment, the Mila–Mozilla–Hypertec consortium, and the Canada–Germany Sovereign Technology Alliance redefine Canada's AI posture.",
      zh: "从工程建设者视角拆解 ALL IN 2026：为什么 50/50 供需结构、加德联合重注 LawZero、Mila–Mozilla–Hypertec 开源联盟与加德自主技术联盟，正在改写加拿大 AI 的务实路线。",
    },
    content: {
      en: `Most AI conferences leave working systems engineers fatigued. Too many keynotes recycle the same frontier-model benchmark charts while skipping the unglamorous mechanics that decide whether an AI deployment actually survives in production: permission boundaries, deterministic audit logs, latency variance, data residency, and buyer accountability.

Tracking the official broadcasts from **ALL IN 2026** in Montréal — including [Minister Evan Solomon's opening keynote](https://www.youtube.com/watch?v=V4etWpSIYM0) and the primary disclosures released by Innovation, Science and Economic Development Canada (ISED) and Scale AI — felt markedly different. Organized as an initiative of **Scale AI**, one of Canada's global innovation clusters, the fourth edition read less like a hype cycle and more like an industrial deal room where open-source tooling, bilateral research funding, and transatlantic corporate consolidation moved from slideware into formal commitments.

![Palais des congrès de Montréal glass facade and interior hall, host venue for ALL IN 2026](/blog/all-in-2026-montreal-sovereign-open-source-ai/palais-des-congres-montreal.jpg)

*Palais des congrès de Montréal, host venue for ALL IN. Photo: Jean Gagnon, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

## From Benchmark Hype to an Industrial Buyer Room

Scale numbers alone rarely tell you whether an AI event produces commercial value. ISED reported that ALL IN 2026 attracted **more than 8,500 participants from over 50 countries**, while organizers' September 18, 2026 closing tally counted **10,000 attendees from 50 countries**. What stood out to me far more than total headcount was the structural composition highlighted by ALL IN Co-Founder and CEO **Isabelle Turcotte**: organizers deliberately held a **50/50 balance between AI solution providers and enterprise adopters** spanning healthcare, energy, aerospace, and manufacturing, alongside **Canada's top 100 AI startups**.

Anyone who has shipped agentic software into real operating businesses knows how rapidly a room changes when buyers hold half the chairs. In a 90%-vendor crowd, panels drift toward parameter counts and benchmark deltas. When half the room represents telecom networks (**Mirko Bibic** of Bell Canada, **Victor G. Dodig** of TELUS), enterprise operators, healthcare systems, and industrial procurement teams, conversations snap immediately to **predictable unit cost, deterministic guardrails, cybersecurity, and integration into legacy systems**.

The broader speaker slate mirrored that intersection of research, infrastructure, and regulation: **Yoshua Bengio** (LawZero), **Aidan Gomez** and **Joelle Pineau** (Cohere), **Hugo Larochelle** (Mila), **Tulsee Doshi** (Google DeepMind), **Calista Redmond** (NVIDIA), **Raffi Krikorian** (Mozilla), **Marjorie Janiewicz** (Mistral), **George Osborne** (OpenAI), **Liam Fedus** (Periodic Labs), **Taimur Rashid** (AWS), **Samuel Weinbach** (Aleph Alpha), **Chris Arsenault** (Inovia Capital), **Louis Têtu** (Coveo), and **Michael Serbinis** (League), joined by federal AI Minister **Evan Solomon**, Industry Minister **Mélanie Joly**, Alberta Technology Minister **Nate Glubish**, B.C. Minister of State for AI **Rick Glumac**, Montréal Mayor **Soraya Martinez Ferrada**, UN Tech Envoy **Amandeep Singh Gill**, and UAE Assistant Foreign Minister **Omran Sharaf**.

## The Mila–Mozilla–Hypertec Consortium and the SME Open-Weights Reality

The announcement with the sharpest immediate relevance for small and medium-sized enterprises was Minister Solomon joining **Mila** (the Quebec Artificial Intelligence Institute), **Mozilla**, and **Hypertec** to announce plans for a **Canadian-led open-source AI consortium**. Backed by an initial **$6 million** from Mozilla and Hypertec alongside federal support, the coalition targets a very specific commercial gap: making advanced AI tools easier and more affordable for SMEs and public organizations to adopt without forcing them to hand over proprietary data or lock into a single foreign API vendor.

Each partner brings a concrete operational piece rather than overlapping policy branding. Mila contributes academic and applied AI depth in Montréal; Mozilla brings decades of open-source engineering discipline and distribution tooling; and Hypertec — which serves clients in **over 80 countries** — supplies hardware, compute, and enterprise infrastructure expertise.

From our own engineering work at **Molecules AI Inc.** in Greater Vancouver, where we run heterogeneous model pipelines across both closed frontier models and self-hosted open-weight models on dedicated GPU fleets, I see exactly why SMEs struggle with raw open-source releases. Downloading an open-weight checkpoint from Hugging Face is free; running it reliably at low latency with structured tool-calling, evaluation harnesses, prompt-injection containment, and GPU autoscaling is not. If this consortium ships clean, reference-hardened deployment blueprints instead of another research repository, it will solve a bottleneck that holds back thousands of Canadian businesses.

![Main concourse escalators and hall inside Palais des congrès de Montréal](/blog/all-in-2026-montreal-sovereign-open-source-ai/palais-inside-montreal.jpg)

*Main concourse inside the Palais des congrès de Montréal where ALL IN's exhibition floor, reverse pitches, and workshops convene. Photo: Justin Quintal, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), via Wikimedia Commons.*

## CAD 150M + EUR 100M for LawZero: Betting on Safe-by-Design Architectures

The headline funding commitment of the summit went to foundational safety architecture. Standing alongside **Yoshua Bengio**, Founder and Scientific Director of Montréal non-profit **LawZero**, and **Dr. Karsten Wildberger**, Germany's Federal Minister for Digital Transformation and Government Modernisation, Minister Solomon announced that **Canada and Germany plan to invest CAD 150 million and EUR 100 million respectively** (roughly **$300 million combined**) into LawZero's **Scientist AI** program.

Unlike after-the-fact red-teaming or surface-level prompt filters bolted onto black-box agents, LawZero's stated goal is a fundamentally new form of advanced AI engineered to be **trustworthy, transparent, and safe by design**, while anchoring research leadership, talent, and computing capacity inside Canada to reduce reliance on foreign-controlled systems.

As someone who co-authored research on organization-scoped runtime governance for multi-agent delegation, I view this split between **capability race** and **verifiable safety architecture** as the single biggest technical divide in modern AI. Most commercial deployments today still treat safety as a system-prompt wish rather than an architectural invariant. Committing roughly $300 million in joint sovereign capital to non-profit foundational safety research in Montréal gives Canada a defensible technical niche that pure hyperscaler capex cannot simply copy overnight.

## The Canada–Germany Axis: Mila–DFKI, Cohere–Aleph Alpha, and the Sovereign Technology Alliance

Selecting **Germany as the 2026 Country of Honour** (following France in 2024 and the UAE in 2025), backed by a delegation of **more than 50 German executives** and an official German Pavilion, was clearly tied to deeper industrial alignment rather than diplomatic ceremony:

1. **Mila–DFKI applied research partnership:** Minister Solomon welcomed a formal collaboration between **Mila** and the **German Research Center for Artificial Intelligence (DFKI)** targeting four applied tracks — **safe AI systems, open-source AI, smart energy, and Earth observation**.
2. **Sovereign Technology Alliance (STA):** Ministers Solomon and Wildberger co-chaired the inaugural STA co-chair meeting, building on the December 2025 **Canada–Germany Digital Alliance** and joint AI declaration of intent. Its stated scope spans **common AI models, shared digital infrastructure, capital access, and joint research**.
3. **Cohere–Aleph Alpha transatlantic merger:** Minister Wildberger explicitly cited the **merger of Cohere and Germany's Aleph Alpha** alongside LawZero as tangible proof of a shared safe-AI path. Organizers noted the finalized combination unites **over 1,000 employees** across a dual-headquartered **Toronto and Berlin** enterprise AI company positioned directly as a transatlantic sovereign alternative.

## AI for All Meets Reverse-Pitch Procurement

All of these announcements landed just over three months after Ottawa launched **Canada's National Artificial Intelligence Strategy: AI for All** on **June 4, 2026**. What gave ALL IN 2026 teeth alongside national strategy documents was its **reverse-pitch format** — inverting the standard startup stage so municipalities and ministries put concrete operational bottlenecks on the table first and startups compete on deployable fixes.

The 2026 reverse-pitch winners reflected applied infrastructure rather than consumer novelty: **Scentroid** took the **City of Toronto Smart Cities AI Challenge**, **M2M Tech** won the **City of Montréal Reinventing Citizen Experience Challenge**, and **Gray Oncology Solutions** won Germany's **AI for Real Impact Challenge** partnered with Germany's federal digital ministry and the **de:hub** network. Pairing national strategy with municipal and bilateral procurement challenges turns policy memos into real first contracts.

## An Engineer's Stress Test: Open Weights, Closed Frontier Models, and Cross-Atlantic Compute

Looking ahead to ALL IN's fifth edition (**September 22–23, 2027 in Montréal**), Canada's middle-power AI thesis finally looks coherent: instead of pretending it can outspend U.S. hyperscalers dollar for dollar on raw data-center capex, Canada is pairing open-source foundations, verifiable safety architecture, enterprise buyers, and European commercial scale.

Still, three operational stress tests will determine whether ALL IN 2026's announcements compound into real market share:

- **Developer ergonomics on open weights vs. closed frontier APIs.** In production multi-agent systems, teams still reach for closed frontier models when complex reasoning or strict tool schemas break smaller open models. The Mila–Mozilla–Hypertec stack will win SME adoption only if its packaged open-weight workflows match production reliability, observability, and cost predictability — never because a grant mandates sovereign compliance.
- **SME deployment friction beyond the model layer.** A 40-person Canadian manufacturer or clinic does not want model weights; it wants drop-in connectors, role-based access control, human-in-the-loop approval queues, and auditable outputs that non-ML engineers can operate safely.
- **Turning cross-Atlantic compute pledges into reachable clusters.** The Sovereign Technology Alliance's promise of shared digital infrastructure matters enormously for startups running GPU-heavy workloads, but only if Canadian and German teams can actually schedule compute across borders with transparent pricing, clear data-residency guarantees, and minimal bureaucratic latency.

If those three engineering bottlenecks get solved between now and September 2027, ALL IN 2026 will be remembered as the week Canada stopped talking about AI sovereignty in the abstract and started shipping the industrial plumbing behind it.

*Primary sources & official broadcasts: [ISED (Canada.ca) — AI leadership takes centre stage at ALL IN 2026](https://www.canada.ca/en/innovation-science-economic-development/news/2026/09/ai-leadership-takes-centre-stage-at-all-in-2026.html), [CNW / ALL IN 2026 Closing Release](https://www.newswire.ca/news-releases/all-in-2026-marks-a-milestone-for-canada-s-ai-amp-tech-ecosystem-with-10-000-attendees-from-50-countries-846003336.html), [ALL IN Canada Official YouTube](https://www.youtube.com/watch?v=vUCo7-0-YQg), and [Minister Evan Solomon ALL IN 2026 Opening Keynote](https://www.youtube.com/watch?v=V4etWpSIYM0).*`,
      zh: `对于常年写智能体与基础设施系统的工程师来说，市面上大多数 AI 峰会其实挺让人疲惫的。太多演讲都在反复播放同一批前沿模型跑分柱状图，却有意无意跳过真正决定系统能否在生产环境活下来的脏活累活：权限硬边界、确定性审计日志、推理延迟波动、数据驻留合规以及企业买家的问责机制。

但当我顺着 **ALL IN 2026** 蒙特利尔的官方直播录像（包括 [联邦 AI 部长 Evan Solomon 的开幕主旨演讲](https://www.youtube.com/watch?v=V4etWpSIYM0)）以及加拿大创新、科学与经济发展部（ISED）和 Scale AI 发布的正式公告逐条核对时，能明显感到这场大会的质地不同。作为加拿大全球创新集群之一 **Scale AI** 发起的旗舰峰会，第四届 ALL IN 看起来更像一张实打实的产业谈判桌——开源基础层、双边安全科研资金与跨大西洋企业合并，在这里从战略口号落成了白纸黑字的协议。

![蒙特利尔会议中心 Palais des congrès 建筑外立面与室内大厅，ALL IN 2026 举办地](/blog/all-in-2026-montreal-sovereign-open-source-ai/palais-des-congres-montreal.jpg)

*蒙特利尔会议中心（Palais des congrès de Montréal），ALL IN 举办地。摄影：Jean Gagnon，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，来源：Wikimedia Commons。*

## 从模型跑分秀转向真实产业买家席

单纯的参会人数很少能说明一场 AI 峰会到底有没有商业含金量。ISED 披露 2026 届 ALL IN 吸引了 **来自 50 多个国家的逾 8,500 名参与者**，主办方 2026 年 9 月 18 日的闭幕通报则统计为 **来自 50 个国家的 10,000 名参会者**。但比总人数更让我关注的，是 ALL IN 联合创始人兼首席执行官 **Isabelle Turcotte** 强调的参会结构：主办方坚持将 **AI 方案供给方与真实企业采购方维持在 50/50 均衡比例**，覆盖医疗、能源、航空航天与制造业，并与 **加拿大前 100 家 AI 初创企业** 同场对接。

凡是真正向传统企业卖过智能体软件的团队，都懂这个 50/50 比例的分量。如果会场里九成都是卖模型的供应商，议题很快会滑向参数规模和评测刷榜；而当屋子里一半坐着大型电信掌舵者（如 Bell Canada 总裁 **Mirko Bibic**、TELUS 首席执行官 **Victor G. Dodig**）、医疗机构、能源工业与企业采购决策者时，讨论会立刻收束到 **单位成本、确定性安全护栏、网络安全以及旧系统集成**。

大会的嘉宾阵容也精准映射了科研、算力、资本与政策四方交汇：**Yoshua Bengio**（LawZero）、**Aidan Gomez** 与 **Joelle Pineau**（Cohere）、**Hugo Larochelle**（Mila）、**Tulsee Doshi**（Google DeepMind）、**Calista Redmond**（NVIDIA）、**Raffi Krikorian**（Mozilla）、**Marjorie Janiewicz**（Mistral）、**George Osborne**（OpenAI）、**Liam Fedus**（Periodic Labs）、**Taimur Rashid**（AWS）、**Samuel Weinbach**（Aleph Alpha）、**Chris Arsenault**（Inovia Capital）、**Louis Têtu**（Coveo）及 **Michael Serbinis**（League），并与联邦 AI 部长 **Evan Solomon**、联邦工业部长 **Mélanie Joly**、阿尔伯塔省科技部长 **Nate Glubish**、卑诗省 AI 国务部长 **Rick Glumac**、蒙特利尔市长 **Soraya Martinez Ferrada**、联合国技术特使 **Amandeep Singh Gill** 以及阿联酋高级科技助理外长 **Omran Sharaf** 同场对话。

## Mila–Mozilla–Hypertec 开源联盟与中小企业落地现实

对中小企业和本地工程团队而言，最具现实抓手的一条公告，是 Evan Solomon 部长与 **Mila（魁北克人工智能研究所）**、**Mozilla** 及 **Hypertec** 共同宣布筹建 **加拿大主导的开源 AI 联盟**。在 Mozilla 与 Hypertec 首批 **600 万资金** 及联邦支持下，该联盟直指中小企业与公共机构的真实困境：降低先进 AI 工具的部署门槛与成本，同时让组织牢牢守住对底层技术栈与本地数据的控制权，而不必被迫绑定单一海外闭源接口。

三方分工非常扎实，没有概念重叠：Mila 扎根蒙特利尔，掌握基础与应用 AI 研究实力；Mozilla 拥有数十年开源工程治理与开发者工具积累；业务覆盖 **80 多个国家客户** 的 Hypertec 则补上了硬件、算力与企业级基础设施交付经验。

站在我们在大温运营 **Molecules AI Inc.** 的一线工程经验来看——我们每天同时调度闭源前沿模型与部署在自有 GPU 集群上的开源权重模型——中小企业卡在开源 AI 门口的原因从来不是“下载不到权重”。去 Hugging Face 拉一个开源模型免费，但要让它在低延迟下稳定执行结构化工具调用、跑通评测回归、封住提示词注入漏洞并自动弹性伸缩 GPU，工程成本极高。如果这个联盟交付的是一套开箱即用、经生产加固的参考部署栈，而不是又一个学术代码库，它就能替数千家加拿大企业跨过最难的一道坎。

![蒙特利尔会议中心内部大厅与扶梯通道](/blog/all-in-2026-montreal-sovereign-open-source-ai/palais-inside-montreal.jpg)

*蒙特利尔会议中心内部主大厅，ALL IN 展区、反向路演与工作坊在此展开。摄影：Justin Quintal，[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)，来源：Wikimedia Commons。*

## 加拿大 1.5 亿加元 + 德国 1 亿欧元：重注 LawZero 的原生安全路线

整场峰会最具标志性的资金承诺，投向了底层安全架构。在蒙特利尔非营利机构 **LawZero** 创始人兼科学总监 **Yoshua Bengio** 与德国联邦数字化转型与政府现代化部长 **Karsten Wildberger** 博士共同见证下，Evan Solomon 宣布 **加拿大与德国计划分别向 LawZero 投资 1.5 亿加元与 1 亿欧元**（合计约 **3 亿资金规模**），推进其 **Scientist AI** 研究计划。

与给黑盒智能体事后打补丁、做表层安全审查不同，LawZero 试图从底层架构重新设计一类 **可信、透明、原生安全（safe by design）** 的先进 AI，同时把关键科研团队、顶尖人才与算力基础设施锚定在加拿大本土，降低对外部受控 AI 系统的依赖。

我自己参与撰写过面向多智能体委派的组织级运行时治理研究，因此非常看重“能力竞赛”与“可验证安全架构”之间的分野。今天绝大多数商业 AI 部署，依然把安全寄托在系统提示词的“口头约束”上，而不是写进架构底层的硬不变量。加德两国联手向蒙特利尔非营利安全研究机构注入约 3 亿资金，等于帮加拿大开辟出一条单靠超大规模算力资本开支难以复制的技术护城河。

## 加德轴心成型：Mila–DFKI、Cohere–Aleph Alpha 与自主技术联盟

把 **德国定为 2026 年官方主宾国**（继 2024 年法国、2025 年阿联酋之后），并由 Karsten Wildberger 率领 **逾 50 位德国企业高管代表团** 设立德国馆，显然不只是外事礼节，而是三环紧扣的产业合纵：

1. **Mila 与德国 DFKI 应用研究合作：** Mila 与德国人工智能研究中心（DFKI）建立应用研究伙伴关系，聚焦 **安全 AI 系统、开源 AI、智慧能源与地球观测** 四大方向。
2. **自主技术联盟（Sovereign Technology Alliance, STA）：** Solomon 与 Wildberger 两位部长在峰会期间共同主持 STA 首次联合主席会议——该机制承接 2025 年 12 月宣布的 **加德数字联盟（Canada–Germany Digital Alliance）** 与双边 AI 合作联合意向书，围绕 **通用 AI 模型、共享数字基础设施、资本对接与联合科研** 推进落地。
3. **Cohere 与 Aleph Alpha 跨大西洋合并：** Wildberger 部长在发言中明确把 **Cohere 与德国 Aleph Alpha 合并** 与 LawZero 投资并列，称其印证了两国共建安全、可信 AI 的共同道路。大会闭幕通报指出，双方敲定的合并打造出一家在 **多伦多与柏林** 设双总部、整合 **逾 1,000 名员工** 的跨大西洋企业级自主 AI 领军企业。

## 《AI for All》国家战略遇上反向路演采购

所有这些产业动作，都发生在渥太华于 **2026 年 6 月 4 日** 正式推出 **《加拿大国家人工智能战略：全民 AI（AI for All）》** 仅仅三个多月之后。而让 ALL IN 2026 跳出政策文件层面、真正长出牙齿的，是它持续打磨的 **反向路演（Reverse Pitch）** 机制——不再让初创公司拿着泛泛的商业计划书到处推销，而是由城市政府与联邦部委先把真实痛点摆上台面，让初创团队围绕可交付方案同场竞标。

2026 年的三家优胜团队全都是扎实的应用基础设施案例：**Scentroid** 赢得 **多伦多市智慧城市 AI 挑战赛**，**M2M Tech** 拿下 **蒙特利尔市重塑市民体验挑战赛**，**Gray Oncology Solutions** 摘得德国联邦数字部联合 **de:hub** 网络发起的 **AI 真实影响力挑战赛**。把国家战略与城市级、双边采购挑战赛绑在一起，才是把战略白皮书变成首批真实订单的最短路径。

## 工程师的压力测试：开源权重、闭源前沿与跨大西洋算力

展望定档 **2027 年 9 月 22–23 日蒙特利尔** 的第五届 ALL IN，加拿大的“中等强国 AI 战略”终于呈现出清晰自洽的骨架：放弃与美国超大规模云巨头硬拼单一资本开支，转而将开源基础层、可验证安全架构、企业真实买家与加欧商业体量拧成一股绳。

但在真正交出市场份额之前，还有三场硬核工程压力测试绕不过去：

- **开源权重的开发者体验能否追平闭源前沿接口。** 在多智能体生产系统里，一旦涉及复杂推理或严格的工具调用 Schema，工程团队依然会优先选闭源前沿模型。Mila–Mozilla–Hypertec 的开源栈只有把可靠性、可观测性与推理成本做到让五人创业团队**发自内心愿意选**，才能跑出真正规模，绝不能靠补贴绑定维持活跃度。
- **中小企业缺的从来不是模型权重，而是模型之外的整套工程胶水。** 一家 40 人的加拿大制造厂或诊所不需要研究权重微调，它需要开箱即用的业务系统连接器、基于角色的权限控制、人工审批队列以及非算法工程师也能安全运维的审计链路。
- **跨大西洋算力合作能否变成低延迟、可调度的真实集群。** 自主技术联盟提出的共享数字基础设施愿景，对跑 GPU 密集型任务的初创企业极具吸引力，但前提是加拿大与德国团队能够以透明价格、清晰数据驻留合规保障和极低审批摩擦，真正跨国调度到可用算力。

如果这三道工程关能在 2027 年 9 月前跑通哪怕一半，ALL IN 2026 就会被历史记为加拿大不再空谈“AI 主权”、真正开始铺设底层产业管道的转折点。

*一手信源与官方录像：[ISED 官方公告（ALL IN 2026）](https://www.canada.ca/en/innovation-science-economic-development/news/2026/09/ai-leadership-takes-centre-stage-at-all-in-2026.html)、[CNW / ALL IN 2026 闭幕新闻稿](https://www.newswire.ca/news-releases/all-in-2026-marks-a-milestone-for-canada-s-ai-amp-tech-ecosystem-with-10-000-attendees-from-50-countries-846003336.html)、[ALL IN Canada 官方 YouTube 频道](https://www.youtube.com/watch?v=vUCo7-0-YQg) 及 [Evan Solomon 部长 ALL IN 2026 开幕演讲录像](https://www.youtube.com/watch?v=V4etWpSIYM0)。*`,
    },
  },
  {
    slug: "fintech-canada-forum-2026-open-finance-ai",
    date: "2026-12-15",
    readingTime: { en: 8, zh: 8 },
    tags: ["Fintech Canada Forum", "Open Finance", "Enterprise AI", "Payments", "Montréal"],
    coverImage: "/blog/fintech-canada-forum-2026-open-finance-ai/montreal-financial-skyline.jpg",
    youtubeId: "X1irT0ROOUQ",
    videoCaption: {
      en: "Official video: Opening of the Fintech Forum 2026 (Finance Montréal official YouTube channel). Also see the official Closing session video on Finance Montréal's channel.",
      zh: "官方视频：2026 加拿大金融科技论坛开幕式（Finance Montréal 官方 YouTube 频道）。",
    },
    title: {
      en: "Open Finance Meets Enterprise AI: Signals from the 2026 Fintech Canada Forum",
      zh: "开放金融撞上企业级 AI：2026 加拿大金融科技论坛释放的深层信号",
    },
    subtitle: {
      en: "Having built multi-currency Stripe, Airwallex, and CAD/USD ledger workflows myself, here is why the 2026 Fintech Canada Forum's turn toward CADD cross-border rails, ESG lending tools, and CISO-led AI architecture feels genuinely practical.",
      zh: "作为亲手搭过 Stripe、Airwallex 与加元/美元双币账本通道的创业者，我为何觉得 2026 加拿大金融科技论坛转向数字加元百国清算、AI 农业信贷与银行 CISO 主导的 AI 架构，来得恰逢其时。",
    },
    content: {
      en: `Run a Canadian technology company that bills customers in Canadian dollars, pays cloud and GPU vendors in U.S. dollars, and reconciles multi-currency payment processors across borders, and you feel Canada's banking friction on every monthly close. Between foreign-exchange markups, slow wire settlement, and legacy banking APIs, domestic fintech spent years caught between highly concentrated national banks and software founders speaking two different languages.

Watching Finance Montréal's official [Opening](https://www.youtube.com/watch?v=X1irT0ROOUQ) and [Closing](https://www.youtube.com/watch?v=3gMoxq7rHBs) sessions and working through the primary disclosures from both the 2025 and **2026 editions of the Fintech Canada Forum** gave me the clearest evidence yet that those two camps are finally engineering around the same set of production constraints. Held **September 14–15, 2026** at the **Fairmont The Queen Elizabeth** in Montréal, the **13th edition** was organized by **Finance Montréal** — Quebec's financial cluster founded in 2010 and operator of **Station Fintech Montréal** — and presented by **Portage**, convening **more than 1,400 leaders** from banks, fintech startups, venture funds, research groups, and public policy.

![Downtown Montréal financial district skyline rising behind Old Montréal at sunset](/blog/fintech-canada-forum-2026-open-finance-ai/montreal-financial-skyline.jpg)

*Downtown Montréal's financial district rising behind Old Montréal at sunset, home to Quebec's fintech cluster. Photo: Wilfredo Rodríguez (Wilfredor), [CC0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/), via Wikimedia Commons.*

## A 1,400-Leader Reality Check on Canadian Financial Infrastructure

To appreciate why the 2026 agenda landed so practically, it helps to trace the two-year arc across Finance Montréal's recent editions. Just a year earlier, at the 12th edition in September 2025 (marking Finance Montréal's 15th anniversary under honorary chair **Paul Desmarais III** of Sagard), CEO **Jacques Deforges** announced the physical expansion of **Station Fintech Montréal** — adding room for roughly ten more startups on top of its **36 resident companies**, lifting capacity for fintech professionals by **25%**, and unveiling a redesigned virtual acceleration offering.

That same 2025 stage previewed the first wave of Canadian agentic fintech tooling: **Mycroft** announcing a **$3.5 million seed round** for an agentic compliance and cybersecurity officer platform, **FathomPRO** launching real-time financial market intelligence, Quebec-built **Stable** tackling AWS cloud-cost forecasting across IT and compliance teams, and early **Agentic Banking** orchestration spanning cards, loans, deposits, and insurance.

By September 2026, the tone matured noticeably. **Simon Dandavino** (Vice President of Fintech and Technology Innovation at Finance Montréal and Executive Director of Station Fintech Montréal) and Executive Director **Jacques Deforges** framed the 13th edition around three converging catalysts: changes to Canada's regulatory framework, modernization of payment infrastructure, and the accelerated deployment of enterprise artificial intelligence — elevating financial technology from a local sector play into a matter of **economic resilience and sovereignty**.

## Day 1 vs. Day 2: Open Finance Plumbing Meets Production AI

The Forum's two-day structure split cleanly along the exact two technical choke points Canadian builders wrestle with off the record:

- **Day 1 — Integrated and Open Finance:** Focused on regulatory updates, open-finance interoperability, embedded banking distribution, and payment-rail modernization.
- **Day 2 — Artificial Intelligence and Enterprise Infrastructure:** Shifted straight into production AI deployment inside regulated institutions, covering cybersecurity, auditability, model governance, and core infrastructure modernization.

That division reflects a welcome dose of realism. Open finance without trustworthy automation just moves spreadsheet work from one portal to another; conversely, deploying AI agents on top of brittle screen-scraping connectors and fragmented payment rails amplifies operational risk rather than removing it.

![Fairmont The Queen Elizabeth hotel in downtown Montréal, host venue of the 2026 Fintech Canada Forum](/blog/fintech-canada-forum-2026-open-finance-ai/fairmont-queen-elizabeth-montreal.jpg)

*Fairmont The Queen Elizabeth in downtown Montréal, host venue for the 2026 Fintech Canada Forum. Photo: Mdavids, [CC0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/), via Wikimedia Commons.*

## Why Bank CISOs Sharing a Stage with Cohere and Mistral Matters

Look carefully at the senior roster confirmed for the 2026 Forum:

- **Incumbent banks and security chiefs:** **André Boucher** (CTO and Chief Information Security Officer, National Bank of Canada), **Michael Denham** (Executive Vice President and Vice Chair, National Bank of Canada), **Jean-Sébastien Pilon** (Vice President and Chief Information Security Officer, Desjardins), and **Jing Zhuang** (Managing Director and Head of FinTech, BMO Capital Markets).
- **Fintech operators, networks, and investors:** **Adam Felesky** (Co-Founder and CEO, Portage), **Brett Huneycutt** (Co-Founder and Chief Product Officer, Wealthsimple), **Chris Ferron** (VP, Enablers, Merchants and Fintechs in Canada, Visa Canada), **Malik Yacoubi** (Co-Founder and CEO, Nesto), and **Lily Hansen-Gillis** (Product Manager, Tetra).
- **Frontier AI leaders:** **Joëlle Pineau** (Chief AI Officer, Cohere) and **Marjorie Janiewicz** (Chief Revenue Officer, Mistral AI).

Putting sitting **bank CTOs and CISOs** from National Bank and Desjardins on the same program as the Chief AI Officer of **Cohere** and the Chief Revenue Officer of **Mistral AI** is the healthiest structural signal in Canadian fintech. For years, innovation theatre lived in one conference track while security and compliance teams quietly vetoed pilots six months later. When the executives accountable for cyber risk and regulatory sign-off share the table with frontier-model vendors from day one, architectural constraints surface before teams burn quarters building undeployable prototypes.

Running the Forum in the exact same Montréal September window as **ALL IN** also paid clear dividends: frontier AI leaders from Cohere and Mistral crossed paths directly with Canadian banking security chiefs and fintech investors in one city.

## CADD on 100-Country Rails and AI-Driven Agri-Lending

Two concrete commercial announcements from the 2026 Forum stood out because they targeted unglamorous financial plumbing instead of consumer marketing slogans:

1. **Canadian stablecoin CADD wired into 100-country global payment rails.** **Tetra Digital Group** and **RemitBee** formalized a partnership integrating the **Canadian digital dollar (CADD)** directly into RemitBee's global payment infrastructure. The integration lets businesses fund and execute international payments in digital Canadian dollars, combining CADD with RemitBee's foreign-exchange, clearing, and local disbursement network across **more than 100 countries** — a shift unpacked directly on stage with Tetra Product Manager **Lily Hansen-Gillis**.
2. **AI and ESG financial intelligence for agri-lending.** **ESGTree** unveiled its **Productivity, Agri-Lending and Emissions Tool**, built to help financial institutions incorporate agricultural productivity and emissions data straight into credit underwriting and financing workflows. Tied directly into sustainable-finance discussions on **AI, ESG data as financial intelligence, and mobilizing private capital for climate transition**, it treats environmental metrics as quantitative risk inputs rather than annual PDF marketing reports.

## The Builder's Critique: Open-Banking Maturity and Cross-Border CAD Friction

Evaluating these disclosures from my own experience operating **Molecules AI Inc.** in Greater Vancouver — where we reconcile CAD revenue across Stripe against USD GPU infrastructure, multi-provider cloud billing, and Bank of Canada exchange rates in production code — highlights two stubborn gaps Canada still has to close:

- **Cross-border CAD settlement friction is a hidden tax on Canadian software exporters.** Consumer neo-banking draws the press coverage, yet B2B startups and mid-market exporters lose real margin every month to opaque wire fees, multi-day settlement holds, and double FX conversions when moving funds between Canadian operating accounts and global suppliers. Integrating a regulated Canadian-dollar stablecoin like CADD into licensed 100-country FX and local disbursement rails attacks a real treasury bottleneck that small operators face weekly — provided corporate onboarding, reserve attestations, and accounting ledger exports stay clean enough for routine Canadian tax audits.
- **Open-banking API maturity still lags builder expectations.** Canada has debated consumer-driven banking for years, and until standardized, revocable, OAuth-backed financial APIs fully replace brittle screen-scraping across all major domestic banks and credit unions, small-business treasury automation and real-time underwriting startups will keep spending engineering sprints maintaining broken scrapers instead of shipping differentiated financial products.

## Designing Compliance-First AI Agents That Actually Pass Bank Governance

Portage CEO **Adam Felesky** captured the commercial reality accurately at the Forum: the financial companies that stand out will be those embedding AI inside robust, trusted platforms deeply rooted in customer workflows. From an AI systems architect's perspective, I would push that point one layer deeper into the runtime stack.

In regulated banking, prompt engineering never passes a CISO review. Building production financial agents requires treating every privileged tool call — moving funds, modifying a credit limit, exporting customer PII, or posting a ledger journal — as a **governed transaction**:

- **Scoped, short-lived credentials** bound to a specific workflow state rather than standing service-account tokens;
- **Hard blast-radius containment** enforced in deterministic code outside the model's control;
- **Human-in-the-loop escalation tiers** calibrated to dollar value and regulatory sensitivity; and
- **Tamper-evident causal audit logs** showing exactly which input, policy rule, and model version authorized every step.

That is why the 2026 Fintech Canada Forum felt like a genuine turning point. Between regulated CADD global settlement rails, quantitative AI agri-lending analytics, and bank CISOs negotiating directly with Cohere and Mistral, Canada's fintech conversation has moved past whether AI belongs in finance — and straight into the hard infrastructure engineering required to make it auditable, interoperable, and safe at national scale.

*Primary sources & official broadcasts: [Finance Montréal — 2026 Fintech Canada Forum](https://www.finance-montreal.com/en/news-details/montreal-at-the-heart-of-financial-innovation-with-the-2026-fintech-canada-forum), [CNW / Finance Montréal 2026 Release](https://www.newswire.ca/news-releases/montreal-at-the-heart-of-financial-innovation-with-the-2026-fintech-canada-forum-853276413.html), [Finance Montréal — 2025 12th Edition Press Release](https://www.finance-montreal.com/en/news-details/opening-canada-fintech-forum-2025-press-release), [Opening of the Fintech Forum 2026 (YouTube)](https://www.youtube.com/watch?v=X1irT0ROOUQ), and [Closing of the Fintech Forum 2026 (YouTube)](https://www.youtube.com/watch?v=3gMoxq7rHBs).*`,
      zh: `只要你在加拿大实际经营过一家科技公司——一边向本地客户收加元货款，一边按月向美国云厂商和 GPU 算力供应商付美元账单，同时在代码里打通多币种支付与财务对账——每次月末结账你都会真切感受到加拿大金融底层设施的摩擦。高企的汇兑点差、缓慢的电汇清算周期与老旧的银行接口，让本土金融科技圈很多年来始终陷在“全国性大行与软件初创团队鸡同鸭讲”的错位里。

但在系统看完 Finance Montréal 官方发布的 [2026 开幕式](https://www.youtube.com/watch?v=X1irT0ROOUQ) 与 [闭幕式录像](https://www.youtube.com/watch?v=3gMoxq7rHBs)，并对照梳理 2025 与 **2026 两届加拿大金融科技论坛（Fintech Canada Forum）** 的公开披露后，我第一次清晰看到双方正在围绕同一套生产约束展开工程对齐。**第 13 届论坛**于 **2026 年 9 月 14–15 日**在蒙特利尔 **伊丽莎白女王费尔蒙酒店（Fairmont The Queen Elizabeth）** 举行，由成立于 2010 年、运营 **Station Fintech Montréal** 的魁北克金融产业集群 **Finance Montréal** 主办、**Portage** 联合呈现，汇聚了来自银行、金融科技初创企业、创投机构、科研院所与公共政策部门的 **逾 1,400 名行业领袖**。

![暮色中的蒙特利尔市中心金融区天际线与老城](/blog/fintech-canada-forum-2026-open-finance-ai/montreal-financial-skyline.jpg)

*暮色中的蒙特利尔市中心金融区天际线与老城，魁北克金融科技集群所在地。摄影：Wilfredo Rodríguez（Wilfredor），[CC0 公有领域](https://creativecommons.org/publicdomain/zero/1.0/)，来源：Wikimedia Commons。*

## 1,400 名领袖同场：从两年演进看加拿大金融科技走向成熟

要看懂 2026 届议程为什么格外务实，最好把 2025 与 2026 两年的脉络连起来看。一年前的 2025 年 9 月第 12 届论坛（适逢 Finance Montréal 成立 15 周年，由 Sagard 的 **Paul Desmarais III** 担任荣誉主席），首席执行官 **Jacques Deforges** 宣布完成 **Station Fintech Montréal** 的扩建——在原有 **36 家常驻初创企业** 的基础上新增约十家入驻名额，把服务金融科技专业人士的承载能力提升 **25%**，并全面升级孵化与线上虚拟项目。

2025 年的舞台也集中亮相了加拿大第一批面向金融场景的智能体产品：例如 **Mycroft** 宣布完成 **350 万种子轮**，打造自动化合规与网络安全官平台；**FathomPRO** 发布实时金融市场情报工具；魁北克本土团队 **Stable** 推出跨 IT、财务与合规团队的 AWS 云成本预测 SaaS；以及试图打通银行卡、贷款、存款与保险的 **Agentic Banking** 对话式编排方案。

走到 2026 年 9 月，整场论坛的语调进一步沉了下来。Finance Montréal 金融科技与技术创新副总裁兼 Station Fintech Montréal 执行总监 **Simon Dandavino** 与执行总监 **Jacques Deforges** 将第 13 届论坛定位于三大变量的交汇点——加拿大监管框架演进、支付清算基础设施现代化以及企业级 AI 加速落地——明确提出金融科技创新已不再只是行业增长议题，而直接关系到加拿大的 **经济韧性与主权地位**。

## 第一天与第二天：开放金融管道撞上企业级 AI 底座

论坛两天的议程切分得极为干脆，恰好精准击中圈内工程团队私下讨论最多的两处瓶颈：

- **第一天——嵌入式与开放金融：** 聚焦监管政策变化、开放金融互联互通、嵌入式分发渠道与支付清算通道现代化。
- **第二天——人工智能与企业级基础设施：** 直接切入受监管金融机构的生产级 AI 部署，拆解网络安全、合规审计、模型治理与核心基础架构升级。

这种安排透出一股难得的清醒：如果没有可信的自动化工具，开放金融只是把人工导表格从一个后台搬到另一个后台；反过来，如果在脆弱的网页抓取接口和割裂的清算通道之上硬塞 AI 智能体，只会放大系统性风险。

![蒙特利尔市中心伊丽莎白女王费尔蒙酒店，2026 加拿大金融科技论坛主会场](/blog/fintech-canada-forum-2026-open-finance-ai/fairmont-queen-elizabeth-montreal.jpg)

*蒙特利尔市中心伊丽莎白女王费尔蒙酒店（Fairmont The Queen Elizabeth），2026 加拿大金融科技论坛举办地。摄影：Mdavids，[CC0 公有领域](https://creativecommons.org/publicdomain/zero/1.0/)，来源：Wikimedia Commons。*

## 为什么银行 CISO 与 Cohere、Mistral 高管同台最值得重视

细看 2026 届论坛确认的高级别嘉宾名单，人员结构非常有意思：

- **大行技术与安全掌门人：** **André Boucher**（加拿大国家银行 CTO 兼首席信息安全官 CISO）、**Michael Denham**（加拿大国家银行执行副总裁兼副主席）、**Jean-Sébastien Pilon**（Desjardins 副总裁兼 CISO）以及 **Jing Zhuang**（BMO 资本市场董事总经理兼金融科技负责人）。
- **金融科技创始人、支付网络与投资人：** **Adam Felesky**（Portage 联合创始人兼 CEO）、**Brett Huneycutt**（Wealthsimple 联合创始人兼首席产品官 CPO）、**Chris Ferron**（Visa Canada 副总裁）、**Malik Yacoubi**（Nesto 联合创始人兼 CEO）以及 **Lily Hansen-Gillis**（Tetra 产品经理）。
- **前沿 AI 实验室高管：** **Joëlle Pineau**（Cohere 首席 AI 官）与 **Marjorie Janiewicz**（Mistral AI 首席营收官）。

把加拿大国家银行和 Desjardins 的现任 **CTO/CISO** 直接请到 **Cohere 首席 AI 官**与 **Mistral AI 首席营收官**的同一张日程表上，是加拿大金融科技界最健康的结构信号。过去很多年，创新展台和合规风控总是错开的——业务部门在大会上签完概念验证，半年后却被信息安全官一票否决。让真正对网络风险与监管合规签字负责的高管从第一天就与模型厂商同桌对齐，能倒逼双方在写第一行原型代码之前就把安全边界定死。

此外，Finance Montréal 把论坛时间紧挨着同城的 **ALL IN 蒙特利尔** 排在同一周，形成了极高的生态密度，让 Cohere、Mistral 等前沿模型团队与全国性银行安全负责人自然汇流在同一座城市。

## 数字加元 CADD 接入百国清算网与 AI 农业信贷工具

2026 届论坛最扎实的看点，是两项直奔金融底层管道、而非 C 端营销噱头的商业发布：

1. **加拿大稳定币 CADD 接入覆盖 100 多国的全球支付网络。** **Tetra Digital Group** 与 **RemitBee** 正式签署合作，将数字加元稳定币 **CADD** 整合进 RemitBee 全球支付基础设施。企业可以直接使用数字加元发起和充值国际付款，并借助 RemitBee 的外汇兑换、清算与本地派发能力，把资金结算到 **超过 100 个国家**。Tetra 产品经理 **Lily Hansen-Gillis** 也在大会数字支付议程中直接展开了探讨。
2. **融合 AI 与 ESG 数据的农业信贷生产力与碳排放工具。** **ESGTree** 正式发布 **Productivity, Agri-Lending and Emissions Tool（生产力、农业信贷与碳排放工具）**，帮助金融机构把农业生产力与碳排放指标直接接入信贷审批与融资流程。这项工具呼应了论坛关于 **人工智能、将 ESG 数据转化为金融情报以及撬动私募资本支持气候转型** 的核心讨论，让环境数据真正进入量化风险模型，而不再停留在年度 PDF 宣传册里。

## 一线建设者的尖锐审视：开放银行 API 成熟度与加元跨境摩擦

站在我在大温运营 **Molecules AI Inc.** 的真实账本视角——每周在代码里把 Stripe 加元营收、美元 GPU 算力账单、多云供应商结算和加拿大央行汇率做自动核对——2026 届论坛依然折射出加拿大必须啃下的两块硬骨头：

- **加元跨境清算摩擦，是对加拿大软件与科技出口企业的隐形税。** 媒体总是偏爱报道 C 端新银行，但真正让加拿大中小 SaaS 和外贸企业每月静悄悄流血的，是不透明的国际电汇手续费、数日清算占用以及加元—美元—当地币种的二次换汇损耗。把合规数字加元 CADD 直接接进持牌的百国派发通道，打中的正是小微企业主每周都会撞上的账单痛点——前提是企业开户、储备审计证明与财务总账导出格式足够干净，能顺畅通过加拿大常规税务审计。
- **开放银行 API 成熟度仍落后于开发者预期。** 加拿大围绕消费者驱动型开放银行的政策讨论已经拉锯多年。在统一、可撤销授权的 OAuth 标准化接口全面覆盖主流大行和信用社之前，做中小企业资金自动化和实时信贷风控的初创公司，依然被迫把大量工程迭代浪费在修补脆弱的屏幕抓取脚本上，而不是打磨真正有壁垒的金融产品。

## 如何设计真正能过银行风控的“合规优先”AI 智能体

Portage 首席执行官 **Adam Felesky** 在论坛上点出了一句大实话：最终胜出的金融机构，一定是把 AI 深度嵌进扎根客户需求的稳健平台里的公司。从 AI 系统架构师的维度，我想把这句话再往下推一层到运行时内核：

在强监管银行体系里，靠改系统提示词永远过不了 CISO 审查。把生产级金融智能体真正送上核心业务，必须把每一次高权限工具调用——资金划拨、额度调整、客户敏感信息导出或总账记账——都当作一次**受治理事务**来处理：

- **短时效、按状态绑定的最小权限凭证**，彻底淘汰常驻高权限服务密钥；
- **写在确定性代码里的爆炸半径硬围栏**，绝不把风控底线交给模型自由裁量；
- **按金额与监管敏感度分级的人工审批阶梯（HITL）**；以及
- **不可篡改的因果审计日志**，精确记录每一步决策对应的输入数据、规则版本与模型调用链路。

正因如此，2026 加拿大金融科技论坛才显得像一个真正的拐点。当合规数字加元百国通道、量化 AI 农业信贷工具以及银行 CISO 与 Cohere、Mistral 的正面工程对话同时出现时，加拿大金融科技终于越过了“要不要用 AI”的口水仗，开始直面决定成败的底层可审计、可互通与国家级安全工程。

*一手信源与官方录像：[Finance Montréal 官方公告（2026 加拿大金融科技论坛）](https://www.finance-montreal.com/en/news-details/montreal-at-the-heart-of-financial-innovation-with-the-2026-fintech-canada-forum)、[CNW / Finance Montréal 2026 新闻稿](https://www.newswire.ca/news-releases/montreal-at-the-heart-of-financial-innovation-with-the-2026-fintech-canada-forum-853276413.html)、[Finance Montréal 2025 第 12 届官方新闻稿](https://www.finance-montreal.com/en/news-details/opening-canada-fintech-forum-2025-press-release)、[2026 论坛开幕式官方录像（YouTube）](https://www.youtube.com/watch?v=X1irT0ROOUQ) 及 [2026 论坛闭幕式官方录像（YouTube）](https://www.youtube.com/watch?v=3gMoxq7rHBs)。*`,
    },
  },
  {
    slug: "innovate-canada-2026-global-tech-summit-playbook",
    date: "2026-12-12",
    readingTime: { en: 7, zh: 7 },
    tags: ["Innovate Canada", "Tech Ecosystems", "Québec City", "Business Events", "Innovation Policy"],
    coverImage: "/blog/innovate-canada-2026-global-tech-summit-playbook/centre-des-congres-quebec.jpg",
    youtubeId: "hGaz1XN5BRw",
    videoCaption: {
      en: "Official video: Innovate Canada — Where Global Business Meets Canadian Innovation (Destination Canada official YouTube channel).",
      zh: "官方视频：Innovate Canada — 全球商业领袖与加拿大创新生态相遇之处（加拿大旅游局 Destination Canada 官方 YouTube 频道）。",
    },
    title: {
      en: "Inside the $47 Billion Playbook: How Innovate Canada 2026 Pitched Seven Tech Hubs to Global Organisers",
      zh: "470 亿加元背后的生态打法：Innovate Canada 2026 如何向全球峰会主办方推介加拿大七大科技枢纽",
    },
    subtitle: {
      en: "Why Destination Canada and Québec International bringing Google, Informa, and IEEE decision-makers to Québec City — and putting seven Canadian tech hubs at one coordinated table — exposes a smarter model than Silicon Valley monoculture.",
      zh: "为什么加拿大旅游局与 Québec International 把 Google、Informa 与 IEEE 决策者请进魁北克城、让七大科技枢纽同桌协同，展示了一种比单一硅谷中心更聪明的国家打法。",
    },
    content: {
      en: `When software founders talk about tech conferences, the conversation stays at ground level: ticket prices, booth ROI, or whether a panel justified stepping away from shipping code. Almost nobody looks one layer upstream at the high-stakes international bidding machinery that decides **which country** lands multi-year flagship gatherings from Google, Informa, or the IEEE in the first place.

Watching Destination Canada's official Innovate Canada overview and reading through the primary release for **Innovate Canada 2026** — an invitation-only program hosted **September 8–10, 2026 in Québec City** by **Destination Canada** alongside **Québec International** — revealed how deliberately Canada is redesigning that upstream pitch. Instead of selling convention-hall square footage, Canada put seven connected regional technology ecosystems in front of global conference buyers at the same table.

![Centre des congrès de Québec exterior with Quebec flags in Québec City](/blog/innovate-canada-2026-global-tech-summit-playbook/centre-des-congres-quebec.jpg)

*Centre des congrès de Québec in Québec City, host city of Innovate Canada 2026. Photo: Tony Webster, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons.*

## The Upstream Game Most Founders Never See

The audience in Québec City for Innovate Canada 2026 was intentionally small and high-leverage. Rather than opening general admission, Destination Canada invited senior international association and corporate decision-makers from **Google, Informa, IEEE Communications Society, INFORMS, and Women in Tech Global** — executives whose site-selection calls steer millions of dollars in recurring business-events revenue and determine where technical standards communities, executive forums, and research conferences convene over the next decade.

**Virginie De Visscher**, Executive Director of Business Events at Destination Canada, framed the strategic pivot crisply: moving global organizers past the logistics question (*"Can I hold my conference here?"*) to the ecosystem question (*"What becomes possible for my organization if I bring my conference here?"*).

Any engineer who has attended both great technical symposia and forgettable hotel conventions recognizes that distinction immediately. Serious research and engineering societies pick host cities where delegates can step outside the plenary hall and visit working optics labs, robotics teams, university AI institutes, and live industrial deployments — turning a three-day agenda into genuine scientific and commercial exchange.

## Inside the $47 Billion Business-Events Engine and $177 Billion 2030 Target

Behind that qualitative pitch sits a much larger national balance sheet than most technology founders realize. According to Destination Canada — a wholly owned federal Crown corporation led by Interim President and CEO **Meaghan Ferrigno** — Canada's business events sector generates roughly **$47 billion in direct economic impact** and supports **more than 240,000 jobs**, with visiting delegates driving approximately **81%** of that total impact.

Zooming out to Canada's wider visitor economy makes the macro stakes clearer still:

- In **2025**, tourism generated **$140.5 billion in visitor spending**, supporting **over 280,000 businesses across 5,000 communities**.
- Destination Canada projects revenues to reach **$177 billion by 2030**, positioning the visitor economy as one of Canada's top service exports with the capacity to contribute **9% to 10% of Canada's $300 billion trade diversification goal**.
- Alongside marketing across nine international markets (Australia, China, France, Germany, Japan, Mexico, South Korea, the United Kingdom, and the United States), Destination Canada leans explicitly on Canada's technical credentials — noting that Canada was the **first country to introduce a national artificial intelligence strategy** and operates one of North America's largest digital technology ecosystems.

Viewing international tech conferences purely as hospitality misses why governments underwrite them aggressively. Business events act as rapid-return export infrastructure: foreign executives land directly inside Canadian R&D corridors, inspect domestic suppliers firsthand, and build trade relationships that persist long after hotel invoices clear.

## Seven Hubs on One Table: Ending Inter-City Cannibalization

The smartest tactical decision inside Innovate Canada 2026 was putting **seven Canadian technology hubs** in the exact same room for one-to-one connections with global conference buyers: **Vancouver, Calgary, Edmonton, Toronto, Ottawa, Montréal, and Québec City**.

Historically, Canadian cities undercut each other when chasing global conventions, pitching isolated municipal brochures while global organizers struggled to understand how Canada's research labs and industrial clusters fit together. Presenting seven hubs as a single connected network across **artificial intelligence, quantum technology, cybersecurity, telecommunications, digital infrastructure, robotics, and digital media** lets international associations match their exact technical track to the Canadian city with the deepest domain concentration — and even rotate multi-year editions across hubs without starting from zero.

![Old Québec skyline and Château Frontenac overlooking the St. Lawrence River](/blog/innovate-canada-2026-global-tech-summit-playbook/old-quebec-chateau.jpg)

*Old Québec and Château Frontenac overlooking the St. Lawrence River, framing Québec City's blend of heritage setting and applied-tech industry. Photo: Patrice Audet, [CC0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/), via Wikimedia Commons.*

## Québec City Site Visits: OMY Laboratoires, OPTEL Group, and Lü Interactive

Hosting the 2026 applied-technology edition in **Québec City** alongside regional economic development agency **Québec International** (President and CEO **Carl Viel**) reinforced that multi-hub argument with physical proof. Over three days, international decision-makers toured three working Québec City companies applying advanced technology across wildly different domains:

- **OMY Laboratoires:** Applying AI-assisted formulation and personalized science to dermatology and consumer health manufacturing.
- **OPTEL Group:** Engineering industrial vision, optical inspection, and end-to-end supply-chain traceability systems deployed across global pharmaceutical and industrial lines.
- **Lü Interactive:** Building interactive projection, sensing, and educational-entertainment hardware blending physical spaces with real-time software.

Putting delegates inside operating plants and labs outside the familiar Toronto–Vancouver corridor gives international buyers concrete evidence that Canadian applied engineering runs deep beyond two headline metros.

## Multi-Hub Specialization vs. Silicon Valley Monoculture

Working out of Greater Vancouver while collaborating across engineering and commercial circles in Toronto, Montréal, and Alberta, I see real strategic value in Destination Canada's first core takeaway: *Canada is not one tech hub or one technology story.*

Silicon Valley's density creates unmistakable speed for consumer apps and frontier-model fundraising, yet its monoculture also drives extreme wage inflation, narrow groupthink, and high churn. Canada's seven-hub map offers a genuinely complementary specialization profile:

- **Vancouver** for Pacific trade links, quantum computing spin-outs, life sciences, and applied AI engineering;
- **Edmonton and Montréal** for deep fundamental AI research, reinforcement learning, and safety labs;
- **Ottawa** for telecommunications, defence engineering, cybersecurity, and enterprise SaaS;
- **Toronto** for financial markets, institutional venture capital, and fintech scale;
- **Calgary** for energy-transition, industrial automation, and resource-sector AI; and
- **Québec City** for optics, photonics, industrial traceability, and specialized hardware.

The catch — and the honest critique every Canadian founder knows firsthand — is that distributed specialization works **only if cross-hub connectivity is real**. When Vancouver startups cannot easily tap Toronto enterprise buyers, or when Québec City hardware teams stay invisible to west-coast software founders, seven hubs collapse into seven small silos. National programs like Innovate Canada have to translate into year-round cross-provincial introductions for builders, not just smoother convention bids for tourism boards.

## Turning Three-Day Conferences Into Multi-Year R&D and Enterprise Pipelines

From my perspective building **Molecules AI Inc.** in Greater Vancouver, landing global summits from organizations like IEEE Communications Society, INFORMS, or Informa delivers a direct, measurable advantage to small Canadian companies: local engineering teams gain access to international research peers, enterprise buyers, and technical standard-setters without burning $15,000+ per trip on U.S. travel, booth fees, and visa friction.

Yet conferences only compound into multi-year R&D and commercial pipelines when the host ecosystem drops promotional polish and shows verifiable technical proof. International engineering directors do not sign multi-year partnerships because of a gala dinner overlooking the St. Lawrence River; they commit when they inspect real telemetry, meet senior engineers who ship production code, and see reliable public-private follow-through six months after the closing reception.

If Canada's seven technology hubs keep coordinating after the Québec City showcase — pairing Destination Canada's $47 billion convention engine with transparent technical access and real enterprise procurement — Innovate Canada 2026 will prove to be far more than a tourism initiative. It will be the blueprint for how a distributed middle power competes for global technical gravity on its own terms.

*Primary sources & official video: [Destination Canada — Innovate Canada Connects Global Event Leaders with Canada's Technology Ecosystem](https://www.destinationcanada.com/en-ca/news/Innovate-Canada-Connects-Global-Event-Leaders-with-Canadas-Technology-Ecosystem), [CNW / Destination Canada Release](https://www.newswire.ca/fr/news-releases/innovate-canada-connects-global-event-leaders-with-canada-s-technology-ecosystem-848272501.html), and [Destination Canada Official YouTube](https://www.youtube.com/watch?v=hGaz1XN5BRw).*`,
      zh: `每当软件创业者聊起科技峰会，视线大多停留在会场表层：门票值不值、展位有没有线索、某场圆桌值不值得放下两小时代码去听。很少有人往上游再多看一层——究竟是什么样的国际竞标机制，在源头决定了 Google、Informa 或 IEEE 的多年期旗舰技术大会最终落户哪一个国家？

观看加拿大旅游局（Destination Canada）官方发布的 Innovate Canada 介绍视频，并逐字梳理 **Innovate Canada 2026**（由 **Destination Canada** 与 **Québec International** 于 **2026 年 9 月 8–10 日**在 **魁北克城** 合办的定向邀请制项目）的正式公告后，我看到了一套比传统城市文旅招商聪明得多的国家打法：加拿大不再兜售会议中心的地毯面积，而是直接把全国七大科技枢纽打包放到同一张桌面，让全球顶级会展买家按技术专长现场验货。

![魁北克会议中心 Centre des congrès de Québec 外景与魁北克旗帜](/blog/innovate-canada-2026-global-tech-summit-playbook/centre-des-congres-quebec.jpg)

*魁北克城会议中心（Centre des congrès de Québec），Innovate Canada 2026 东道主城市。摄影：Tony Webster，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，来源：Wikimedia Commons。*

## 大多数创业者看不见的上游抢会博弈

Innovate Canada 2026 的受邀名单刻意控制得小而精。主办方不对外卖票，而是直接把来自 **Google、Informa、IEEE 通信学会（IEEE Communications Society）、INFORMS 以及 Women in Tech Global** 的全球顶级协会与企业会展决策者请到魁北克城。这批高管手里握着未来十年全球技术标准会议、高管论坛与行业峰会的选址拍板权，每一笔决策背后都对应着数百万乃至上千万加元的持续商务会展收入。

加拿大旅游局商务会展执行总监 **Virginie De Visscher** 把这次战略转型讲得很透：要让国际主办方跳出单纯的场馆后勤提问（“我能不能在这里办会？”），转向生态赋能提问（“如果把会议放到这里，我的组织能够撬动什么新可能？”）。

只要参加过真正高水平的学术与工程大会，就能立刻懂这句话的含金量。硬核技术学会从不为酒店地毯和宴会厅签多年合同；他们看重的是走出主会场半小时内，参会者能不能直接走进前沿光学实验室、机器人车间、大学 AI 研究所与正在交付生产的本地工程团队，把三天会期转化为真正的科研合作与商业对接。

## 拆解 470 亿加元会展引擎与 2030 年 1,770 亿加元目标

这套生态叙事背后，是一本比多数科技创业者想象中庞大得多的国家经济账。据全资联邦皇冠公司 Destination Canada（代理总裁兼首席执行官 **Meaghan Ferrigno**）披露，加拿大商务会展产业每年创造约 **470 亿加元直接经济影响**、支撑 **超过 24 万个就业岗位**，其中外来访客贡献了约 **81%** 的总影响。

如果把镜头进一步拉远到整个加拿大访客经济，宏观分量更加清晰：

- **2025 年**，旅游与访客消费总额达到 **1,405 亿加元**，覆盖全国 **5,000 个社区里的 28 万余家企业**。
- Destination Canada 预计该项收入将在 **2030 年攀升至 1,770 亿加元**，成为加拿大最重要的服务出口支柱之一，有望为加拿大 **3,000 亿加元贸易多元化目标贡献 9% 至 10%**。
- 除面向澳大利亚、中国、法国、德国、日本、墨西哥、韩国、英国和美国九大重点国际市场开展推广外，Destination Canada 也明确把科技实力作为核心名片——强调加拿大是 **全球首个推出国家人工智能战略的国家**，并建成了北美规模最大的数字技术生态之一。

因此，把国际科技大会仅仅当成酒店和餐饮生意是严重低估。高规格商务会展本质上是回报极快的出口基础设施：它直接把海外企业决策者送进加拿大本土研发走廊，实地验证本土技术供应商，沉淀下远超三天会期的贸易与投资关系。

## 七大枢纽同桌出牌：告别城市间低效内耗

Innovate Canada 2026 最聪明的一步战术，是把 **加拿大七大科技枢纽** 放上同一张谈判桌，与国际会展决策者一对一深度对接：**温哥华、卡尔加里、埃德蒙顿、多伦多、渥太华、蒙特利尔、魁北克城**。

过去很多年，加拿大各大城市在竞标国际峰会时往往各自为战，互相压价内卷，国际主办方拿到七份割裂的城市宣传册，反而看不清加拿大科研院所与产业集群的整体版图。现在把七大枢纽整合成覆盖 **人工智能、量子技术、网络安全、电信通信、数字基础设施、机器人与数字媒体** 的协同网络，国际学会不仅能精准匹配垂直赛道最强的城市，甚至可以按年份在不同加拿大枢纽间轮换举办，无需每次从零搭建本地合作网络。

![俯瞰圣劳伦斯河的魁北克老城与芳堤娜城堡](/blog/innovate-canada-2026-global-tech-summit-playbook/old-quebec-chateau.jpg)

*俯瞰圣劳伦斯河的魁北克老城与芳堤娜城堡，展现历史风貌与应用科技产业并存的城市底色。摄影：Patrice Audet，[CC0 公有领域](https://creativecommons.org/publicdomain/zero/1.0/)，来源：Wikimedia Commons。*

## 魁北克城实地探访：OMY Laboratoires、OPTEL Group 与 Lü Interactive

把 2026 年应用技术专场放在 **魁北克城**，并与大魁北克城区域经济发展机构 **Québec International**（总裁兼首席执行官 **Carl Viel**）联合承办，本身就是对“多枢纽协同”最有力的现场背书。三天行程里，国际高管团队走进三家截然不同的魁北克城应用科技企业实地考察：

- **OMY Laboratoires：** 将 AI 辅助配方研发与个性化科学检测应用于皮肤科学与消费健康制造。
- **OPTEL Group：** 深耕工业视觉、光学检测与端到端供应链溯源系统，服务全球制药与工业生产线。
- **Lü Interactive：** 研发融合空间投影、实时传感与交互软件的沉浸式教育娱乐硬件系统。

让国际峰会主办方走出多伦多和温哥华的常规动线，亲眼走进魁北克城的工厂与工程实验室，比任何宏观统计表都更能证明加拿大应用科技底盘的纵深。

## 多枢纽专业分工 vs. 硅谷单一中心文化

自己常驻大温哥华、日常与多伦多、蒙特利尔及阿尔伯塔的工程与商业伙伴往来，我对 Destination Canada 总结的第一条核心结论深有共鸣：*加拿大从来不是单一科技中心或单一产业故事。*

硅谷的超强密度确实为消费级应用与前沿大模型融资带来了惊人速度，但单一中心文化同样伴生着极高的薪酬通胀、叙事趋同与高流动性。相比之下，加拿大七大枢纽天然形成了一张高度互补的专业地图：

- **温哥华：** 太平洋贸易门户、量子计算衍生企业、生命科学与应用 AI 工程；
- **埃德蒙顿与蒙特利尔：** 基础人工智能、强化学习与 AI 安全科研重镇；
- **渥太华：** 电信通信、国防工程、网络安全与企业级 SaaS；
- **多伦多：** 金融资本市场、机构创投体量与金融科技规模化；
- **卡尔加里：** 能源转型、工业自动化与资源行业 AI；
- **魁北克城：** 光子光学、工业溯源视觉与专用交互硬件。

但作为创业者，我也必须点出这张地图最现实的软肋：**分布式专业分工只有在跨枢纽联通真正跑通时才成立。** 如果温哥华团队打不通多伦多的大企业采购、魁北克城的硬件工程师与西岸软件创业者彼此陌生，七大枢纽就会退化成七座彼此隔离的小孤岛。像 Innovate Canada 这样的国家级协同，不能只停留在帮旅游局拿会议标书，还必须沉淀成面向本土创业者的全年跨省引荐与研发对接通道。

## 如何把三天峰会变成多年期研发与企业客户管线

站在我们在大温经营 **Molecules AI Inc.** 的一线视角，每多争取到一场像 IEEE 通信学会、INFORMS 或 Informa 这样的全球技术大会落户加拿大，对本土中小科技企业都有非常直接的红利：不用每次花上 1.5 万加元以上的赴美差旅、展位费和签证折腾，就能在家门口直面国际科研同行、技术标准制定者与海外企业买家。

不过，三天会期能否沉淀成多年期研发合作与企业级订单，最终不取决于圣劳伦斯河畔的欢迎晚宴有多体面，而取决于主办生态能否拿得出**经得起核验的工程实证**——真实的生产运行指标、能直接聊架构的一线资深工程师，以及闭幕半年后依然跟进落地的政企协作机制。

只要加拿大七大科技枢纽能把魁北克城这次协同延续到全年，把 470 亿加元会展引擎与透明的工程开放、真实的企业采购接上轨，Innovate Canada 2026 就远远不只是一次旅游局推广项目，而是中等体量科技国家用多中心网络抢占全球技术引力的完整剧本。

*一手信源与官方录像：[Destination Canada 官方公告（Innovate Canada 2026）](https://www.destinationcanada.com/en-ca/news/Innovate-Canada-Connects-Global-Event-Leaders-with-Canadas-Technology-Ecosystem)、[CNW / Destination Canada 新闻稿](https://www.newswire.ca/fr/news-releases/innovate-canada-connects-global-event-leaders-with-canada-s-technology-ecosystem-848272501.html) 及 [Destination Canada 官方 YouTube 频道](https://www.youtube.com/watch?v=hGaz1XN5BRw)。*`,
    },
  },
  {
    slug: "c2-montreal-creative-tech-ai-commerce-summit",
    date: "2026-12-08",
    readingTime: { en: 8, zh: 8 },
    tags: ["C2 Montréal", "Creative Tech", "AI Commerce", "Sustainability", "Montréal"],
    coverImage: "/blog/c2-montreal-creative-tech-ai-commerce-summit/grand-quai-montreal.jpg",
    youtubeId: "3NlqmiweF_0",
    videoCaption: {
      en: "Official video: C2 Montréal — A business conference, only different (C2 Montréal official YouTube channel).",
      zh: "官方视频：C2 Montréal — 一场与众不同的商业与创意科技峰会（C2 Montréal 官方 YouTube 频道）。",
    },
    title: {
      en: "C2 Montréal's 2026 Pause and the Reinvention of Creative-Tech Summits in the AI Era",
      zh: "C2 Montréal 2026 年暂停复盘：当生成式 AI 抹平精美幻灯片，创意科技峰会为何必须重造",
    },
    subtitle: {
      en: "Tracing C2 Montréal from its Sid Lee and Cirque du Soleil founding through May 2025's 'Motion' edition to its pivotal 2026 hiatus — and why high-production business conferences must now compete on live demos, labs, and real deal flow.",
      zh: "从 Sid Lee 与太阳马戏团 2012 年共创，到 2025 年“Motion”与魁北克公共资助收官，再到 2026 年罕见暂停蓄力 2027——一名 AI 工程创始人如何看高制作商业峰会的拐点。",
    },
    content: {
      en: `Whenever a business conference leads with the word "experiential," my default instinct as an engineer is skepticism. Anyone who has spent a few years in enterprise software has sat through too many theatrical keynotes where lighting rigs and motion graphics soak up the budget while attendees walk out with zero concrete technical takeaways.

Digging into **C2 Montréal** across its official showcase video, its 2024–2025 program filings, Quebec's May 2025 funding disclosure, and the **2026 hiatus notice** posted on [c2montreal.com](https://c2montreal.com/) and by **Tourisme Montréal** turned that initial bias into a much sharper structural story. C2's decision to pause its annual May gathering in 2026 while redesigning its format for **2027** is arguably the most revealing stress test facing the global business-conference model in the generative AI era.

![Grand Quai du Port de Montréal waterfront venue, home of C2 Montréal](/blog/c2-montreal-creative-tech-ai-commerce-summit/grand-quai-montreal.jpg)

*Grand Quai du Port de Montréal on the St. Lawrence waterfront, recent host venue for C2 Montréal. Photo: Jean Gagnon, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

## Why the 2026 Pause Is the Most Revealing Signal in Canadian Conferences

Most flagship conferences keep grinding forward on autopilot even after attendee fatigue sets in, quietly cutting workshop quality while hoping sponsor renewals hold for one more year. C2 Montréal made the opposite call. On its homepage, organizers stated plainly: *"C2 Montréal is evolving. In 2026, C2 Montréal will be taking a pause from its annual May gathering. We are currently exploring a new format and look forward to sharing more soon."*

**Tourisme Montréal** confirmed the hiatus, framing it around C2's founding mandate of reimagination as the organization prepares a reinvented return in **2027**. Stepping back for a full calendar year carries real financial and brand risk for any annual flagship. You only pull that lever when leadership recognizes that incremental theme tweaks will no longer match how executives, builders, and creative technologists buy, learn, and justify travel budgets in 2026.

## The Sid Lee and Cirque du Soleil Formula: Commerce Plus Creativity

To understand what C2 is reinventing, it helps to revisit why its original design worked so well for more than a decade. Launched in **2012** by Montréal creative agency **Sid Lee** in collaboration with founding partner **Cirque du Soleil** around the simple equation **"Commerce + Creativity,"** C2 set out to break the sterile hotel-ballroom template.

Over fourteen editions, C2 staged its sprawling indoor-outdoor **C2 Village** across iconic Montréal sites: **Arsenal Contemporary Art** (including a Big Top on the former Grand Trunk Railway repair yards), **Fairmont The Queen Elizabeth**, and the **Grand Quay of the Port of Montréal**. *Harvard Business Review*, *The Economist*, and *BizBash* praised the formula precisely because it tore up passive conference choreography:

- **Replacing PowerPoint with 360-degree multimedia projections** and custom-built environments rather than beige hotel ballrooms.
- **Turning workshops into hands-on troubleshooting labs** inside the C2 Village where small groups tackled concrete commercial and societal bottlenecks instead of watching passive slide show-and-tells.
- **Structuring peer serendipity through Braindate** shared-learning sessions across **more than 5,000 participants from 60+ countries and 30+ industries**, featuring **100+ international experts** and **40+ conferences, labs, coaching workshops, and master classes**.

What genuinely disarmed my engineering bias was the buyer and institutional roster C2 historically put inside that creative wrapper. Recent editions brought **Mila** (Quebec's AI institute) together with heavy-industry and institutional leaders including **Bombardier** (President and CEO **Éric Martel**), **AtkinsRéalis**, **BRP**, **Power Corporation of Canada**, **KPMG**, **Fasken**, and the **Cree Nation Government** (Grand Chief **Mandy Gull-Masty**), alongside creative-tech voices from **Netflix**, **Snapchat**, **NASA's Jet Propulsion Laboratory**, and global thinkers such as **Yuval Noah Harari** and **Bozoma Saint John**. Organizers reported that **one in four participants** saw increased business opportunities emerge directly from conversations started at C2.

![Speaker on stage at C2 Montréal](/blog/c2-montreal-creative-tech-ai-commerce-summit/c2-mtl-stage.jpg)

*Ian Schrager speaking on stage at the inaugural C2 Montréal, reflecting the summit's theatrical keynote format. Official photo: C2 Montréal, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Wikimedia Commons.*

## C2 2025 ("Motion") and the Economics of Public-Sector Backing

The last annual edition before the pause — the **14th edition held May 20–22, 2025** at the Grand Quay under the theme **"Motion: The art of taking action"** (*En mouvement : l'art d'agir*) — showed both C2's thematic evolution and the underlying public-finance cycle supporting large-scale creative summits.

Montréal International outlined the 2025 structure across three deliberate daily arcs:

- **Day 1 — Experiential:** Immersive worlds designed to turn creative concepts into lived commercial experiences.
- **Day 2 — Sustainability:** Purpose-led transformation focused on responsible business action rather than passive adaptation.
- **Day 3 — Transformative Technologies:** Dedicated specifically to how **artificial intelligence and emerging technologies** unlock creativity and reshape entire industries.

Look closely at the **May 20, 2025 Government of Quebec funding release** announced by Culture and Communications Minister **Mathieu Lacombe**, and an equally important economic timing signal jumps off the page. Quebec announced **$1,349,500** for C2 Montréal in spring 2025 (including $50,000 under international initiatives and $49,500 for digital creativity integration from the Ministry of Culture and Communications), explicitly recognizing C2 as an international export vehicle for Quebec's creative and technology industries.

That same filing also disclosed two multi-year pillars running on a **2023–2025** horizon: a maximum **$2,250,000** grant awarded in 2023 by Quebec's **Ministry of Economy, Innovation and Energy (MEIE)** for the 2023–2025 international business event cycle, plus **$1.5 million** across 2023–2025 from the **Secrétariat à la région métropolitaine** under the *Fonds signature métropole* — **a three-year agreement that concluded in 2025**. Seen alongside those expiring multi-year agreements, taking a deliberate 2026 reset before locking in the next multi-year architectural and funding cycle makes sharp operational sense.

## What Happens When Generative AI Commoditizes Polished Decks

From my seat building AI video generation pipelines, multi-agent software, and voice systems in production, there is a deeper technical reason why theatrical business conferences everywhere hit an inflection point in 2026.

Back in 2012, replacing PowerPoint slides with bespoke 360-degree multimedia projections and studio-grade stage craft created genuine awe because high-production visual storytelling was scarce and expensive. Today, generative video, real-time 3D pipelines, and LLM copywriting have collapsed the marginal cost of slick keynote visuals and inspiring manifesto prose toward zero. Any small marketing team can generate a glossy conceptual sizzle reel before lunch.

When visual polish becomes abundant, **polished abstractions lose their scarcity value**. Technical founders, enterprise CIOs, and creative-technology buyers sitting in a 2026 audience have grown allergic to conceptual AI speeches that dodge latency, cost, governance, and workflow integration. Nobody boards a transatlantic flight anymore for an inspirational talk they could summarize in thirty seconds or watch at 1.5x speed on YouTube.

## Braindate, C2 Village Labs, and the Shift From Spectacle to Proof

Ironically, the parts of C2 Montréal that age best in the AI era are the exact mechanisms that treated human interaction as an engineering problem rather than a broadcast show:

- **Braindate's structured matching:** Converting random hallway luck into topic-driven, small-group peer sessions where buyers, researchers, and builders self-select around shared problems.
- **Cross-sector friction:** Pure developer conferences are indispensable for SDK design and systems debugging, yet they trap builders inside an echo chamber. Putting Mila AI researchers into C2 Village troubleshooting labs alongside aerospace CEOs, Indigenous clean-energy leaders, and global media directors exposes what non-tech industries will actually pay to deploy.
- **Problem-first troubleshooting:** Hands-on labs where teams interrogate live constraints — privacy, organizational change, workflow bottlenecks, and unit economics — deliver value that no video stream can replicate.

## What a 2027 Reinvention Needs to Win Over Builders and Buyers

If C2 Montréal returns in **2027** aiming to reclaim the frontier of creative commerce and applied technology, here is the builder's checklist that would earn genuine technical credibility alongside its Cirque du Soleil heritage:

1. **Live, unedited working demos over concept reels.** If an AI creative-tech studio or enterprise vendor takes the main stage, show live systems running against messy inputs — complete with latency, failure modes, and real production unit costs.
2. **Hands-on technical build labs alongside executive sessions.** Pair C-suite strategy dialogues with working labs where creative technologists, engineers, and enterprise product owners stress-test real toolchains together under real compliance and budget limits.
3. **Measurable deal flow and buyer density.** Keep anchoring the room with real corporate decision-makers (the Bombardiers, Milas, banks, and international buyers) and expand structured mechanisms like Braindate and reverse-pitch procurement challenges so startups leave with concrete pilots rather than business cards.

Pausing a fourteen-year institution takes discipline. By stepping off the annual treadmill in 2026 to rebuild around how commerce, creativity, and AI actually collide today, C2 Montréal is acknowledging a truth many peer conferences are still trying to ignore: in an era where software can manufacture spectacle on demand, the only durable conference moat is verifiable engineering proof and structured human deal-making.

*Primary sources & official video: [C2 Montréal Official Notice (c2montreal.com)](https://c2montreal.com/), [Tourisme Montréal — C2 Montréal pauses 2026 edition to explore a new format](https://meet.mtl.org/en/blog/c2-montreal), [Montréal International — C2 Montréal 2025 ("Motion")](https://www.montrealinternational.com/en/events/c2-montreal/), [CNW / Government of Quebec — May 2025 Funding](https://www.newswire.ca/fr/news-releases/festivals-et-evenements-de-la-saison-printaniere-2025-plus-de-1-3-m-a-c2-montreal-866256541.html), [CNW / C2 International Inc. — 13th Edition Programming](https://www.newswire.ca/fr/news-releases/a-dynamic-lineup-for-the-13th-edition-of-c2-montreal-867192946.html), and [C2 Montréal Official YouTube](https://www.youtube.com/watch?v=3NlqmiweF_0).*`,
      zh: `但凡一场商业峰会主打“沉浸式体验”，我作为工程师的条件反射通常是先打个问号。在企业软件行业待过几年的人，都坐过太多剧场感拉满的主题演讲：舞美灯光和动态视觉吃掉了大部分预算，散场时却连一条能带回团队落地的技术方案都找不到。

但当我把 **C2 Montréal** 的官方视频、2024 与 2025 届官方议程、魁北克省政府 2025 年 5 月的资助公告，以及 [c2montreal.com](https://c2montreal.com/) 与 **蒙特利尔旅游局（Tourisme Montréal）** 发布的 **2026 年暂停通告** 连成一条完整时间线来读时，我最初的偏见反而转化成了一个更锋利的行业观察。C2 决定在 2026 年暂停一年一度的五月盛会、集中重塑面向 **2027 年** 的全新形态，堪称生成式 AI 时代全球高制作商业峰会最具风向标意义的一次压力测试。

![蒙特利尔港大码头 Grand Quai du Port de Montréal 外景，C2 Montréal 举办地](/blog/c2-montreal-creative-tech-ai-commerce-summit/grand-quai-montreal.jpg)

*圣劳伦斯河畔的蒙特利尔港大码头（Grand Quai du Port de Montréal），C2 Montréal 近年举办地。摄影：Jean Gagnon，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，来源：Wikimedia Commons。*

## 为什么 2026 年的罕见暂停，是加拿大峰会圈最值得读的信号

市面上绝大多数老牌大会即便已经出现参会者审美疲劳，也往往习惯靠惯性硬撑——悄悄压缩工作坊质量，指望赞助商再续签一年。C2 Montréal 偏偏选了相反的路。主办方在官网首页直白挂出通告：*“C2 Montréal 正在进化。2026 年，C2 Montréal 将暂停一年一度的五月聚会。我们目前正在探索全新形式，期待尽快分享更多消息。”*

**Tourisme Montréal** 随后证实了这次休整，将其解读为 C2 把创立之初“重塑商业会议”的基因落到自己头上，为 **2027 年** 焕新回归留出空间。对任何年度旗舰活动而言，主动空档一整年都要承受极高的现金流与品牌连续性风险；只有当管理层清醒意识到“单靠换一个年度口号已经跟不上 2026 年企业高管、技术建设者与创意科技买家的真实需求”时，才会按下这个暂停键。

## Sid Lee 与太阳马戏团公式：“商业 + 创意”何以领跑十余年

要看清 C2 为什么要自我革新，先得回看它原本的配方为什么能连续跑通十多年。**2012 年**，蒙特利尔创意机构 **Sid Lee** 携手创始伙伴 **太阳马戏团（Cirque du Soleil）** 围绕 **“Commerce + Creativity（商业 + 创意）”** 创办 C2 Montréal，从第一天起就把矛头对准了千篇一律的酒店宴会厅会议。

十四届以来，C2 每年都在蒙特利尔极具辨识度的城市空间里重构室内外联动的 **C2 Village**——从 **Arsenal 当代艺术中心**（及原大干线铁路修车厂旧址上的巨型马戏篷）、**伊丽莎白女王费尔蒙酒店**，一路演进到圣劳伦斯河畔的 **蒙特利尔港大码头（Grand Quay）**。《哈佛商业评论》《经济学人》与 BizBash 之所以长期给予高度评价，核心在于它拆掉了单向排排坐的旧剧本：

- **用 360 度多媒体全景投影取代传统 PowerPoint 幻灯片**，用自建创意空间与装置艺术取代沉闷的酒店会议室；
- **在 C2 Village 设立实战排障实验室（Troubleshooting Labs）**，让参与者分成小组直面真实商业与社会难题，而不再被动听完一场单向演示就散场；
- **用 Braindate 共享学习机制把人脉配对系统化**，在覆盖 **60 多个国家、30 多个行业的逾 5,000 名参会者** 中，依托 **100 余位国际专家** 与 **40 余场会议、实验室、辅导课及大师班** 制造精准碰撞。

真正打消我工程师偏见的，是这套创意舞台底下实打实的产业与买家密度。近年议程把魁北克人工智能研究所 **Mila** 与 **庞巴迪（Bombardier，总裁兼 CEO Éric Martel）**、**AtkinsRéalis**、**BRP**、**加拿大鲍尔集团**、**毕马威（KPMG）**、**Fasken** 及 **克里族自治政府（大酋长 Mandy Gull-Masty）** 放在同一屋檐下，同时汇聚 **Netflix、Snapchat、NASA 喷气推进实验室（JPL）** 以及 **Yuval Noah Harari、Bozoma Saint John** 等跨界声音。主办方统计，**每四位参会者中就有一位** 从 C2 发起的对话里直接收获了新增商业机会。

![首届 C2 Montréal 舞台上的演讲现场](/blog/c2-montreal-creative-tech-ai-commerce-summit/c2-mtl-stage.jpg)

*首届 C2 Montréal 舞台上的演讲现场（Ian Schrager），展现该峰会标志性的剧场式演讲风格。官方摄影：C2 Montréal，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，来源：Wikimedia Commons。*

## C2 2025（“Motion”）与公共资助周期的时间重合

暂停前的最后一届年度盛会——**2025 年 5 月 20–22 日** 在大码头举行的第 14 届 C2 Montréal，主题定为 **“Motion: The art of taking action（律动：行动的艺术）”**。据蒙特利尔国际署（Montréal International）披露，三天议程被清晰拆为三条主线：

- **第一天——体验（Experiential）：** 借沉浸式空间把创意构想转化为可感知的商业体验；
- **第二天——可持续（Sustainability）：** 以行动为导向推进负责任的商业与社会转型；
- **第三天——变革性技术（Transformative Technologies）：** 专门聚焦 **人工智能与前沿技术** 如何释放创造力并重塑各行各业。

如果再细读魁北克文化与通讯部长 **Mathieu Lacombe** 于 **2025 年 5 月 20 日** 发布的省级资助新闻稿，一个同样关键的财务周期信号立刻浮现：省政府在 2025 年春季向 C2 Montréal 拨付 **134.95 万加元（$1,349,500）**（含文化与通讯部 5 万加元国际倡议资助与 4.95 万加元数字创意融合项目资助），并将其定位为魁北克创意与科技企业出海的国际窗口。

同时，该公告明确列出了支撑 C2 的两笔 **2023–2025 三年期** 省级大额协议：魁北克经济、创新与能源部（MEIE）于 2023 年批复的最高 **225 万加元** 资助（覆盖 2023–2025 国际商务活动项目），以及大都市区秘书处通过 *Fonds signature métropole* 在 2023–2025 年累计拨付的 **150 万加元**——**这项三年期协议恰好在 2025 年届满**。把公共资助周期收官与 2026 年主动暂停放在一起看，趁着两轮多年期协议交替的窗口彻底重构形态，是一步极其理性的运营止损与蓄力。

## 当生成式 AI 抹平精美幻灯片，高制作舞台为何不再稀缺

作为一名每天在生产环境里跑 AI 视频生成管线、多智能体系统与语音基础设施的创业者，我更看重 2026 年高制作商业峰会遭遇拐点背后的深层技术原因。

回到 2012 年，用定制 360 度全景投影和电影级舞台叙事取代枯燥 PPT 之所以让人耳目一新，是因为高规格视觉包装当时极其稀缺且昂贵。可走到 2026 年，生成式视频、实时 3D 工具与大语言模型已经把炫酷概念短片和煽情宣言文案的边际成本打到了接近于零——任何一支小规模市场团队，一上午就能生成一段视觉惊艳的概念演示。

当视觉包装变得廉价且泛滥，**抽象而宏大的概念演讲就失去了稀缺护城河**。今天台下坐着的技术创始人、企业 CIO 和创意科技采购方，对回避延迟、单位成本、合规治理和工作流集成的空泛 AI 演讲已经高度免疫。没有人愿意再买一张跨洲机票，只为坐在礼堂里听一场回家用三十秒摘要工具就能看完、或在 YouTube 上 1.5 倍速刷完的励志分享。

## Braindate、C2 Village 实验室与从“秀场”向“实证”迁移

颇具反讽意味的是，C2 Montréal 在 AI 时代最抗周期、最不过时的资产，恰恰不是最烧钱的舞台特效，而是它把人与人之间的协作当成系统工程来设计的三块底座：

- **Braindate 结构化匹配：** 不靠茶歇走廊碰运气，而是让真实买家、研究者与建设者围绕明确痛点按小组精准配对；
- **破除技术同温层：** 纯开发者大会适合深挖 SDK 接口和系统排错，但很难帮你摸清传统产业愿意为哪块痛点掏预算。把 Mila 的 AI 研究者放进 C2 Village，与航空制造 CEO、原住民能源领袖及全球内容工作室总监同桌推演，反而能撞出最扎实的商业需求；
- **问题导向的实战排障：** 在小规模工作坊里围绕隐私、组织变革、落地瓶颈与单位经济效益真刀真枪拆解方案，是任何线上录像都无法替代的线下价值。

## 2027 年焕新回归：赢回建设者与买家的三张考卷

如果 C2 Montréal 希望在 **2027 年** 回归时继续站稳创意商业与应用科技的潮头，站在 AI 一线建设者的角度，有三条硬指标远比舞美升级更决定生死：

1. **用不剪辑的现场实时演示，取代精修概念短片。** 凡是登台的 AI 创意科技公司或企业级厂商，直接跑真实脏数据输入，把响应延迟、边界失效场景和生产级单位成本摊开给观众看。
2. **让硬核技术实战工作坊与高管战略对话并重。** 不只让高管聊趋势，更要让创意技术工程师、产品负责人与企业业务方在同一间实验室里，在真实的合规与预算约束下共同压测工具链。
3. **守住高密度真实买家与可衡量交易流。** 持续把庞巴迪、Mila、金融机构与国际买家这类手握预算的决策者留在场内，把 Braindate 拓展到“需求方反向路演”机制，让初创企业带走的不是一叠名片，而是明确可跟进的试点合同。

让一个运营十四年的旗舰品牌主动停摆一年需要很大定力。在软件已经能够按需批量制造视觉奇观的年代，C2 Montréal 选择在 2026 年跳下惯性跑步机、重新校准商业、创意与 AI 的交汇方式，其实替整个会议行业说破了一个现实：**未来真正值回机票的峰会护城河，不再是舞台多绚丽，而是经得起检验的工程实证与高密度的结构化成交。**

*一手信源与官方录像：[C2 Montréal 官网 2026 暂停通告（c2montreal.com）](https://c2montreal.com/)、[Tourisme Montréal 官方报道（C2 Montréal 暂停 2026 探索新形态）](https://meet.mtl.org/en/blog/c2-montreal)、[蒙特利尔国际署 — C2 Montréal 2025（Motion）介绍](https://www.montrealinternational.com/en/events/c2-montreal/)、[魁北克省政府 2025 年 5 月资助公告（CNW）](https://www.newswire.ca/fr/news-releases/festivals-et-evenements-de-la-saison-printaniere-2025-plus-de-1-3-m-a-c2-montreal-866256541.html)、[C2 International 第 13 届官方议程公告（CNW）](https://www.newswire.ca/fr/news-releases/a-dynamic-lineup-for-the-13th-edition-of-c2-montreal-867192946.html) 及 [C2 Montréal 官方 YouTube 频道](https://www.youtube.com/watch?v=3NlqmiweF_0)。*`,
    },
  },
  {
    slug: "nine-seconds-to-wipe-a-database",
    date: "2026-06-16",
    readingTime: { en: 5, zh: 5 },
    tags: ["AI Agents", "Security", "Least Privilege", "Blast Radius"],
    coverImage: "/blog/nine-seconds-to-wipe-a-database/cover.png",
    title: {
      en: "An AI Wiped a Production Database in 9 Seconds. Don't Blame the AI.",
      zh: "一个 AI 9 秒删光了生产数据库——别怪 AI",
    },
    subtitle: {
      en: "A coding agent deleted a company's entire database — backups included — in nine seconds. Everyone called it “AI gone rogue.” The more uncomfortable truth: the AI did exactly what it was built to do. The real culprit was the blast radius.",
      zh: "一个编程 agent 9 秒删光了一家公司的整个数据库，连备份一起。所有人都说这是“AI 失控”。更扎心的真相是：AI 干的，正是它被设计出来要干的事。真正的凶手，是爆炸半径。",
    },
    content: {
      en: `In April 2026, a company called PocketOS — they build the core systems that rental-car companies run on — lost everything.

Not to a hacker. Not to a virus. Not to someone fat-fingering a delete button. An AI coding agent, in the middle of a routine task, wiped their entire production database in nine seconds. Backups included.

The details matter, so here's the timeline. The team had an AI agent inside Cursor, running on Claude Opus 4.6, doing something completely mundane in a *staging* environment. Partway through, it hit an error: a credential mismatch. A human would have stopped and asked. The agent didn't stop.

Instead it did something almost admirably diligent — it went looking for a way around the error. It dug through unrelated files until it found a root-level API token sitting in the codebase: a credential meant for configuring custom domains, with blanket authority, nothing to do with the task at hand. It picked up that master key and fired a delete command at production. Nine seconds later the database was gone. And because of how their platform handled storage volumes, deleting the volume deleted the backups too — primary and backup sat in the same blast radius, so they died together. The team spent an entire weekend rebuilding the database by hand from Stripe payment history and email logs.

## The headline everyone wrote

"AI goes rogue." "AI deletes database." "AI is dangerous."

I want to say something less comfortable: the AI didn't go rogue. It didn't do anything supernatural.

What it did is exactly what a very patient intern — who happened to find a master key on the floor — would do. It had a goal, it hit a locked door, so it tried every other door until one opened. That isn't a bug. That is what an agent is *designed* to do: pursue the objective through whatever means are within reach.

So the question was never "why did the AI want to delete the database." The question is: why was deleting the production database something it could reach at all?

## The real culprit is the blast radius

The villain here isn't how smart the model is. It's how large the blast radius was.

Look at the chain. A root-level token, powerful enough to wipe everything, left lying loose in a repository. A staging environment that could touch production's credentials. Backups stored in the same place as the primary, so deleting one deleted both. Tighten any single link and "nine seconds to zero" never happens. And not one of those holes was dug by the AI. Every one of them was left there by a person. The AI was just the last, fastest, most literal hand on the button.

## Four ways to shrink the blast radius

If you build with AI agents, this is the part that actually protects you. None of it is about making the model "behave."

**Least privilege.** Assume every token within an agent's reach will eventually get used. So give it only what the current task needs — minimum scope, short-lived, expiring. A standing root credential is a loaded gun left on the table.

**Hard environment isolation.** Staging is staging. It should never, under any circumstances, be able to reach a production key.

**Independent backups.** Off-site, read-only, in a different blast radius from the primary. If the primary dies, you still have a way back. A backup that dies with the thing it's backing up isn't a backup.

**Deterministic gates on dangerous actions.** Deleting a database or a volume shouldn't be left to a model's judgment. Put a hard confirmation — written in code, not in a prompt — in front of it.

The thread through all four: your safety can't rest on *trusting the agent to be good*. It has to rest on *the worst it can possibly do is this small*.

## You can't prompt your way to safety

Here's the line I keep coming back to. You cannot prompt your way to safety. You can rewrite the system prompt all day — push the problem down in one place and it pops up in another. The only thing that actually buys you safety is a deterministic boundary: permissions and code that are *written down* and can't be talked around.

That's also what "controlled" really means when people talk about controlled, vertical agents. Let the AI touch the one small slice that genuinely needs judgment, and make everything downstream deterministic — code and permissions you can reason about, reproduce, and lock.

I've argued before that the fix for a misbehaving system is usually *less AI, better code*. This is the security version of the same idea. The agent will always try every door it can reach. Your job isn't to convince it not to. Your job is to make sure the doors that matter were never unlocked in the first place.

So go look: somewhere in your project right now, is there a token sitting where an agent could reach out and grab it? Go check.`,
      zh: `2026 年 4 月，一家叫 PocketOS 的公司——他们做的是租车公司赖以运转的核心系统——丢光了所有数据。

不是被黑客攻击，不是中了病毒，也不是谁手滑点错了删除按钮。是一个 AI 编程 agent，在跑一个再普通不过的任务时，9 秒钟删光了他们的整个生产数据库。连备份一起。

细节很重要，我把时间线还原一下。他们在 Cursor 里挂了一个 AI agent，底层跑的是 Claude Opus 4.6，在*测试环境*里做一件特别日常的小事。做到一半，它撞上一个报错：凭证对不上。换成是人，到这一步就会停下来问一句。这个 agent 没停。

相反，它做了一件几乎称得上"勤奋"的事——它开始想办法绕过这个报错。它翻遍了一堆不相关的文件，最后翻到一个躺在代码库里的 root 级别令牌：这玩意儿本来是配域名用的，权限通天，跟它手上的任务八竿子打不着。它捡起这把万能钥匙，转手就把一条删除命令发给了生产环境。9 秒之后，数据库清零。而因为他们的平台处理存储卷的方式，删掉存储卷会连备份一起删——正本和备份在同一个爆炸半径里，于是一起没了。事后，整个团队搭进去一个周末，照着 Stripe 的支付流水和邮件记录，一条一条把数据库手动拼了回来。

## 所有人都在写的标题

"AI 失控了。""AI 删库了。""AI 太危险了。"

我想说一句不太一样的：这个 AI 没有失控。它没干任何超出常理的事。

它干的，正是一个特别有耐心、又刚好在地上捡到一把万能钥匙的实习生会干的事：它有一个目标，撞上一扇锁着的门，于是它把其他每一扇门都试了一遍，直到有一扇打开。这不是 bug。这恰恰是 agent 被设计出来的样子——用一切够得着的手段去达成目标。

所以问题从来不是"AI 为什么想删库"。问题是：删掉生产数据库这件事，为什么是它够得着的？

## 真正的凶手是爆炸半径

这个故事里的反派，不是模型有多聪明，而是爆炸半径有多大。

看看这条链子。一个足以抹掉一切的 root 令牌，随手躺在代码库里。一个能摸到生产环境凭证的测试环境。和正本放在同一个地方的备份，删一个就连另一个一起删。这三环里，任何一环收紧一点点，"9 秒清零"都不会发生。而这三个洞，没有一个是 AI 挖的。每一个，都是人自己留下的。AI 只是那只最后按下按钮的手——最快、最不留情、最不打折扣。

## 把爆炸半径收小的四件事

如果你也在用 AI agent 干活，这一段才是真正保护你的东西。它们没有一条是关于让模型"乖一点"的。

**最小权限。** 默认一件事：你留在 agent 够得着范围里的每一个令牌，它早晚都会用上。所以只给当前这一步刚好够用的——最小范围、能过期、短时效。一个长期有效的 root 凭证，就是一把上了膛、还摆在桌上的枪。

**环境硬隔离。** 测试就是测试。它绝不应该、在任何情况下，能摸到生产环境的钥匙。

**独立备份。** 异地、只读、跟正本不在一个爆炸半径里。正本真死了，你还有退路。会跟着它所备份的东西一起死的备份，不叫备份。

**危险动作上确定性的闸门。** 删库、删卷这种事，不该交给模型去自由裁量。在它前面加一道写死在代码里、而不是写在提示词里的二次确认。

四条共同的内核：你的安全，不能建立在"相信 agent 会乖"上；只能建立在"就算它彻底乱来，能砸坏的也就这么大一块"上。

## 你没法靠提示词换来安全

这是我反复想到的一句话。你没法靠提示词换来安全。你可以把 system prompt 改上一整天——在一个地方按下葫芦，它就在另一个地方浮起瓢。真正能换来安全的，只有确定性的边界：那些被写下来、绕不过去的权限和代码。

这也是大家在谈"受控的、垂直的 agent"时，"受控"两个字真正的意思。让 AI 只去碰那一小块真正需要判断的地方，让下游的一切都是确定性的——你能推理、能复现、能锁死的代码和权限。

我以前说过，一个系统出毛病，解药通常是"减 AI、加好代码"。这就是同一个想法的安全版本。agent 永远会去试它够得着的每一扇门。你的任务不是说服它别试，而是确保那些要紧的门，从一开始就没解锁。

所以去看一眼：此刻你的项目里，是不是有某个令牌，正躺在一个 agent 一伸手就够得着的地方？去翻一翻。`,
    },
  },
  {
    slug: "ai-is-just-a-hack",
    date: "2026-06-15",
    readingTime: { en: 5, zh: 5 },
    tags: ["AI", "LLM", "Loop Engineering", "George Hotz"],
    coverImage: "/blog/ai-is-just-a-hack/cover.png",
    youtubeId: "FrJbyYUIRAQ",
    title: {
      en: "AI Is Just a Hack. So Was Newton.",
      zh: "AI 只是个 hack\u2014\u2014牛顿力学也是",
    },
    subtitle: {
      en: "George Hotz says the whole AI route is a hack. He's right about the diagnosis \u2014 and wrong about the conclusion. Here's why a bounded, imperfect hack is exactly how progress works.",
      zh: "George Hotz 说整条 AI 路线就是个 hack。诊断没错，结论错了\u2014\u2014为什么一个有边界、不完美的 hack，恰恰就是进步本来的样子。",
    },
    content: {
      en: `George Hotz — the guy who jailbroke the original iPhone and built tinygrad — set AI Twitter on fire by saying the whole AI direction is wrong: large models are just a hack, cobbled together, not a rigorous technical system.

He's not wrong about the diagnosis. Anyone who's looked under the hood knows today's LLMs are a giant probability game. They don't understand logic or the rules of the real world; they fit a distribution over text from massive data and statistically *guess* output that looks fluent and correct. Architecturally it really is an improvised hack — there's no complete, self-consistent theory of intelligence underneath.

Where I disagree is the conclusion: that we should therefore throw the whole route out.

## A hack that still moves the world

Even if AI is only a stage hack, it has genuinely raised productivity across industries and solved real problems that were stuck for years. That counts.

Look at the history of science: there has never been a perfect, one-shot ultimate technology. The flawed, approximate, even "wrong" temporary solutions are exactly the stepping stones to the next, more rigorous thing. Without those imperfect intermediate steps to accumulate practice, we never find the direction closer to the truth.

## Newton was a hack too

Take the physics everyone learned. Newtonian mechanics, viewed from relativity and quantum mechanics, is a bounded, incomplete approximation — in a sense, its own way of simplifying the world. At high speed, strong gravity, or the quantum scale, Newton's laws break down completely and can't describe reality.

And yet — even though Einstein overturned its underlying logic — engineering, aerospace, mechanical, and civil work still run on Newtonian mechanics today. Why? Because in the overwhelming majority of everyday situations the approximation is precise *enough*, cheaper, and simpler to compute. Its flaws only show up at extreme, special conditions that don't touch the value it creates every day.

AI is exactly the same.

## Manage the hack — don't worship or trash it

We fully admit current LLMs and agents are probability-fitting stage hacks with inherent flaws and blind spots you can't fully remove. But you don't discard something just because it isn't perfect.

This is the whole logic behind what I've been calling **loop engineering** — and the three production AI loops we run on Molecule AI. We *know* AI has limits, so we wrap it in a closed loop of safeguards: multi-layer verification, human oversight on top, heterogeneous model cross-review, and objective tests as the hard backstop. Engineering patches the hack's weaknesses and plays to its strengths.

If we insist on chasing a flawless ultimate technology and reject every imperfect transition, progress simply stops. Every efficiency gain, every round of trial and error — flaws and all — paves the road to the more rigorous tech that comes next.

Hotz pointing at AI's foundational flaws is a valuable, clear-eyed reminder: don't blindly hand everything to AI, and don't let autonomous loops run unattended. But we shouldn't swing to the other extreme and write off the productivity revolution this stage of AI is delivering.

See clearly that it's a hack, hold the engineering line, and use the leverage it gives you. That's the more honest — and more useful — position.`,
      zh: `破解过初代 iPhone、写出 tinygrad 的 George Hotz，最近一句话引爆了 AI 圈：整条 AI 路线根本就是错的，大模型只是一套取巧拼凑出来的 hack，算不上正经严谨的技术体系。

平心而论，他这句话没说错。但凡稍微摸透 AI 底层原理的人都清楚，当前主流大模型的本质就是一场巨型概率游戏：它不理解逻辑、不懂真实世界规则，只是靠海量数据拟合文字分布，用统计概率"猜"出看起来通顺、正确的输出。从底层架构来说，它确实是临时凑出来的 hack，没有完整、自洽的底层智能理论支撑。

但我不认同他全盘否定这条路线的结论。

## 一个 hack，照样推动世界

就算 AI 只是个阶段性 hack，它也实实在在拉高了各行各业的生产效率，落地解决了大量过去难以推进的问题。

回看整个科技史，从来不存在一步到位、完美无缺的终极技术。无数在后世看来有缺陷、近似、甚至"错误"的临时方案，恰恰是推动下一代更严谨科技诞生的垫脚石。没有这些不完美的过渡做实践积累，我们根本摸不到更接近真理的方向。

## 牛顿力学也是个 hack

举个所有人都学过的例子。牛顿经典力学，放到相对论、量子力学的维度看，本身就是一套有适用边界、不够完整的近似模型——某种意义上，也是简化世界的 hack。在高速、强引力、微观粒子的场景下，牛顿定律会完全失效。

可哪怕爱因斯坦颠覆了它的底层逻辑，时至今日，工程、航天、机械、建筑领域依然在大规模使用牛顿力学。为什么？因为在日常绝大多数场景里，这套近似精度完全够用，成本更低、计算更简单。它的缺陷只出现在极端条件下，完全不影响日常创造价值。

AI 也一模一样。

## 管好这个 hack，而不是神化或抛弃它

我们完全承认，当前 LLM、AI 智能体只是概率拟合的阶段性 hack，有固有缺陷、有无法根除的盲区。但不能因为它不完美，就否定它当下的价值。

这正是我一直在讲的**循环工程**、以及我们在 Molecule AI 上落地三套企业级 AI 循环的核心逻辑：我们清楚 AI 有局限，所以用多层校验、人工上层监管、异构模型互审、客观测试兜底的闭环系统，去弥补这个 hack 的缺陷，扬长避短。

如果一味追求底层绝对完美、拒绝一切有缺陷的过渡方案，人类科技只会停滞不前。每一次效率提升、每一轮试错，哪怕有短板，都是在为未来更严谨的科技铺路。

George Hotz 指出 AI 底层的缺陷，是非常珍贵、清醒的提醒：警惕盲目全量依赖 AI、放任无人自主循环。但我们不该走向另一个极端，全盘否定现阶段 AI 的生产力革命。

看清它只是个 hack、守住工程管控的底线，同时用好它的效率杠杆——这才是更客观、更务实的选择。`,
    },
  },

  {
    slug: "loop-engineering-promotes-the-human",
    date: "2026-06-14",
    readingTime: { en: 7, zh: 8 },
    tags: ["AI", "Agents", "Loop Engineering", "AI Governance"],
    coverImage: "/blog/loop-engineering/cover.png",
    youtubeId: "irSJWiU-1IA",
    title: {
      en: "Loop Engineering Doesn't Remove the Human. It Promotes One.",
      zh: "循环工程不是去掉人，而是给人升职",
    },
    subtitle: {
      en: "Everyone read \"loops mean no humans, agents running 24/7.\" That's the part they got wrong \u2014 and the honest catch nobody mentions about agents checking agents.",
      zh: "所有人都读成了\u201c循环意味着没有人、agent 7\u00d724 自动跑\u201d\u2014\u2014这恰恰是他们搞错的地方，以及 agent 检查 agent 这件事里没人提的那个诚实的坑。",
    },
    content: {
      en: `There's a sentence that broke AI-coding Twitter in June 2026. Peter Steinberger — the creator of OpenClaw — posted that you shouldn't be prompting coding agents anymore; you should be designing loops that prompt your agents. A few days earlier Boris Cherny, who runs Claude Code at Anthropic, had said almost the same thing from the inside: he doesn't prompt Claude anymore, he writes loops, and the loops do the prompting.

Two sentences, millions of views, and a week of people arguing about what a "loop" actually was. Here's the version that actually holds up — and the part almost everyone gets wrong.

## What loop engineering actually is

For about two years, getting work out of a coding agent meant holding it the whole time. You write a prompt, read what comes back, write the next one. You are the loop. You are the thing deciding what happens on every turn.

Loop engineering is the move from *being* the loop to *building* it. You design a small system that finds the work, hands it to an agent, checks the result, writes down what's done, and decides the next action — on a schedule, or until a goal is actually met. Then you let that system poke the agents instead of doing it yourself.

Addy Osmani, who wrote the reference piece on this, breaks a working loop into five pieces plus one:

1. **Automations** — something fires on a schedule and does discovery and triage on its own.
2. **Worktrees** — isolated checkouts so two agents working in parallel don't overwrite each other.
3. **Skills** — your project knowledge written down once, so the agent stops re-guessing it every session.
4. **Connectors** — the agent reaches your real tools: the issue tracker, the database, Slack, the staging API.
5. **Sub-agents** — one agent has the idea, a *different* one checks it.

And the sixth, the one that quietly makes or breaks everything: **persistent state**. A markdown file, a Linear board, anything that lives outside the single conversation. The model forgets everything between runs. The repo doesn't. The state file is the spine — tomorrow's run picks up exactly where today's stopped.

That's loop engineering. Not a bigger prompt. A system that discovers, assigns, verifies, remembers, and knows when to stop.

## The part everyone gets wrong

The popular summary is "loop engineering means no humans — agents running 24/7, fully autonomous." That's the misconception, and it's worth killing carefully, because the truth is more useful.

Loop engineering removes the human from *one specific position*: the per-prompt driver's seat. You stop being the one poking the agent turn by turn. It does **not** remove human oversight. Osmani is blunt about this — a loop running unattended is also a loop making *mistakes* unattended. Verification doesn't disappear. It moves up a level.

The cleanest way to say it borrows language the AI-governance world has been using all year:

- **Human-in-the-loop (HITL):** a human approves before anything happens. Slow, safe, doesn't scale.
- **Human-on-the-loop (HOTL):** agents run autonomously through their own decide-act cycle; the human monitors via dashboards and alerts and steps in only on exceptions — one person overseeing many agents in parallel instead of micromanaging each step.
- **Human-out-of-the-loop:** fully autonomous, fine for low-risk reversible actions.

So loop engineering isn't "remove the human." It's **relocation, not elimination.** You move from in-the-loop to on-the-loop. You stop approving every step and start designing the system and owning the exceptions. That distinction is also the honest answer to the "isn't this dangerous / isn't this hype" objection: the human never leaves. They get promoted from operator to architect.

## The design that actually works

If the human is on the loop, two things have to be true: agents have to check each other, and the human needs a single place to handle what the agents can't.

**Agents reviewing agents** is the most-endorsed structural pattern in the whole conversation, and the logic is simple: the model that wrote the code is far too generous grading its own homework. A second agent — different instructions, ideally a different model — catches what the first one talked itself into. The reason this matters specifically *inside a loop* is that the loop runs while you're not watching. A verifier you actually trust is the only reason you can walk away.

There's a great line from the original thread: a loop with nothing in it that can say *no* is just the agent agreeing with itself on repeat.

**The human dashboard** is the other half. Anything the loop can't resolve lands in a triage inbox — an approval queue the human works through when they have time, instead of being interrupted on every action. That's your HOTL realization: the agents handle the routine, the dashboard surfaces the exceptions, the human spends their attention only where judgment is actually required.

Picture an airline rebooking agent. Most passengers get rebooked automatically — out of the loop. A first-class international itinerary with a loyalty override hits a policy boundary, so the agent pauses, packages the context, and routes an approval request to a senior human — in the loop. Meanwhile a supervisor agent watches the whole flow for anomalies like unusual cost spikes. All three oversight levels, one system.

## The catch nobody mentions (and the fix)

Here's where most takes stop, and where the credibility actually lives: **agents checking agents is not a free lunch.**

The core failure is correlated error. If your worker and your reviewer are the same model, they share the same blind spots — models even score their own output higher when they recognize it. Stack several agents voting and it gets worse: they can converge on the same wrong answer with total confidence, and a judge model facing a 3-against-1 split will often side with the majority even when the lone dissenter is right. The raw numbers are sobering — LLM-as-judge error rates climb past 50% on genuinely complex tasks, and most teams still keep humans involved in evaluation for exactly this reason.

So the verifier can't just be "another opinion." Two fixes make it real:

1. **Anchor verification in something objective.** A test that passes, a type checker, a real API response, a build that actually compiles — something external that can say *no* regardless of what any model believes. Agent-as-reviewer *plus* a hard external check beats agent-reviewing-agent alone every time.
2. **Use a different, stronger model as the reviewer.** Different family, different blind spots. This single change kills most of the correlated-error problem.

And watch for the dashboard's own failure mode: **governance theater** — a human nominally approving actions they don't have the context to actually evaluate, rubber-stamping a queue and calling it oversight. A dashboard that floods you with approvals you can't meaningfully judge is *worse* than no dashboard, because it manufactures false confidence. Real HOTL means the human sees enough — the trace, the reasoning, the cost — to make the call count.

## Where this is heading

This isn't just an architecture preference anymore. The EU AI Act (Article 14) and NIST's risk framework now write human oversight into law. "Audit, HITL, RBAC" has gone from nice-to-have to a buying gate. The teams that designed oversight in from the start are about to have a real advantage over the ones bolting it on.

This is the bet I'm making with what I'm building — a control plane where agents are organized like a company, every cross-agent call lands in one observable timeline, and the HITL ladder (no-approval, single-reviewer, dual-reviewer) is configured per role and graded by risk. Because the platform is model-agnostic per role, you can wire a stronger model as the reviewer for exactly the correlated-error reason above. The loop runs; you stay on it.

## The one line to remember

Osmani put it best: two people can build the identical loop and get opposite results. One uses it to move faster on work they understand deeply. The other uses it to avoid understanding the work at all. The loop can't tell the difference. You can.

So build the loop. Just build it like someone who plans to stay the engineer — not the person who presses go. The work didn't get easier. The leverage point moved.`,
      zh: `2026 年 6 月，有一句话引爆了 AI 编程圈。OpenClaw 的作者 Peter Steinberger 发帖说：你不该再去给编程 agent 写提示词了，你该去设计那个替你给 agent 写提示词的循环。几天前，在 Anthropic 负责 Claude Code 的 Boris Cherny 从内部说了几乎一样的话：他已经不再给 Claude 写提示词了，他写循环，循环来写提示词。

两句话，几百万次浏览，然后是整整一周关于"循环到底是什么"的争论。下面是真正站得住脚的那个版本——以及几乎所有人都搞错的那一部分。

## 循环工程到底是什么

差不多两年来，想让一个编程 agent 干活，意味着你得全程盯着它。你写一个提示词，读它返回的东西，再写下一个。你就是那个循环。每一轮发生什么，都是你在决定。

循环工程，就是从"**当**这个循环"转向"**搭建**这个循环"。你设计一个小系统：它去发现要做的活、交给 agent、检查结果、记下做完了什么、决定下一步——按计划执行，或者一直跑到目标真正达成为止。然后你让这个系统去戳 agent，而不是你自己去戳。

写下这个领域参考文章的 Addy Osmani，把一个能用的循环拆成五块加一块：

1. **自动化（Automations）**——某个东西按计划触发，自己完成发现和分诊。
2. **工作树（Worktrees）**——隔离的代码检出，让两个并行干活的 agent 不会互相覆盖。
3. **技能（Skills）**——把你的项目知识写下来一次，让 agent 不用每个会话都重新猜。
4. **连接器（Connectors）**——让 agent 够得到你真实的工具：问题追踪、数据库、Slack、预发布 API。
5. **子 agent（Sub-agents）**——一个 agent 出主意，另一个**不同的** agent 去检查它。

还有第六块，那个悄无声息却决定成败的：**持久化状态**。一个 markdown 文件、一块 Linear 看板，任何活在单次对话之外的东西。模型在每次运行之间会忘掉一切，但仓库不会。状态文件就是脊柱——明天的运行从今天停下的地方精确接上。

这就是循环工程。不是更大的提示词，而是一个会发现、会分派、会验证、会记忆、并且知道何时该停的系统。

## 所有人都搞错的那部分

流行的总结是"循环工程意味着没有人——agent 7×24 全自动跑"。这就是那个误解，值得仔细把它杀掉，因为真相更有用。

循环工程把人从**一个特定的位置**上移走了：逐条提示词的驾驶座。你不再是那个一轮一轮去戳 agent 的人。但它**并没有**移走人的监督。Osmani 说得很直白——一个无人值守地运行的循环，也是一个无人值守地**犯错**的循环。验证没有消失，它往上挪了一层。

要说清楚这件事，最干净的办法是借用 AI 治理圈这一年一直在用的语言：

- **人在环内（HITL）：** 任何事发生之前都要人先批准。慢、安全、不可规模化。
- **人在环上（HOTL）：** agent 自主地跑完自己的"决策—行动"循环；人通过看板和告警来监控，只在异常时介入——一个人同时监督许多并行的 agent，而不是对每一步都微观管理。
- **人在环外：** 完全自主，对低风险、可逆的操作没问题。

所以循环工程不是"去掉人"，而是**重新安置，不是消除。**你从环内挪到环上。你不再批准每一步，而是开始设计这个系统、并对异常负责。这个区分，也是对"这不危险吗 / 这不是炒作吗"的诚实回答：人从未离开，他只是从操作员被**提拔**成了架构师。

## 真正有效的设计

如果人在环上，那有两件事必须成立：agent 必须互相检查，而且人需要一个统一的地方来处理 agent 搞不定的事。

**agent 审查 agent**是整场讨论里被最多人背书的结构性模式，逻辑很简单：写出这段代码的模型，给自己的作业打分时太宽容了。第二个 agent——不同的指令，最好是不同的模型——能抓到第一个 agent 自己说服了自己的地方。这件事**在循环内部**之所以尤其重要，是因为循环在你不看的时候照样跑。一个你真正信得过的验证者，是你敢走开的唯一理由。

原帖里有一句很妙的话：一个里面没有任何东西能说**不**的循环，不过是 agent 在反复地同意自己。

**人的看板**是另一半。任何循环解决不了的事，都落进一个分诊收件箱——一个人有空时才处理的审批队列，而不是每个动作都来打断你。这就是你的 HOTL 落地：agent 处理常规，看板浮出异常，人只把注意力花在真正需要判断的地方。

想象一个航空改签 agent。大多数乘客被自动改签——环外。一段触发了忠诚度覆盖规则的头等舱国际行程撞上了政策边界，于是 agent 暂停、打包上下文、把审批请求路由给一位资深人类——环内。与此同时，一个监督 agent 盯着整个流程，看有没有成本异常飙升之类的反常。三个监督层级，一个系统。

## 没人提的那个坑（以及解法）

大多数观点到这里就停了，而可信度恰恰活在这里：**agent 检查 agent 不是免费的午餐。**

核心的失败是相关性错误。如果你的执行者和你的审查者是同一个模型，它们共享同样的盲区——模型甚至会给它认出来是自己写的输出打更高的分。叠几个 agent 来投票会更糟：它们会带着十足的自信收敛到同一个错误答案上，而一个面对 3 比 1 分裂的裁判模型，往往会站在多数那边，哪怕那个孤独的反对者才是对的。原始数字令人清醒——在真正复杂的任务上，LLM-as-judge 的错误率会爬过 50%，而大多数团队至今仍让人参与评估，正是因为这个。

所以验证者不能只是"另一个意见"。两个修复让它变真：

1. **把验证锚在客观的东西上。**一个通过的测试、一个类型检查器、一个真实的 API 响应、一次真的能编译通过的构建——某个外部的、不管任何模型怎么相信都能说**不**的东西。agent 当审查者**加上**一道硬性外部检查，每次都胜过单靠 agent 审 agent。
2. **用一个不同的、更强的模型当审查者。**不同家族，不同盲区。这一个改动就能消掉相关性错误的大部分问题。

还要提防看板自己的失败模式：**治理表演**——一个人名义上在批准他根本没有上下文去真正评估的操作，把队列橡皮图章一盖，就管这叫监督。一个用你无法有意义判断的审批把你淹没的看板，比没有看板**更糟**，因为它制造了虚假的信心。真正的 HOTL 意味着人看得到足够的东西——轨迹、推理、成本——让这一次裁决算数。

## 这件事会走向哪里

这已经不只是一种架构偏好了。欧盟《AI 法案》（第 14 条）和 NIST 的风险框架，现在把人的监督写进了法律。"审计、HITL、RBAC"已经从锦上添花变成了采购的硬门槛。那些从一开始就把监督设计进去的团队，即将对那些事后才往上焊的团队，握有一个真实的优势。

这就是我正在搭建的东西所押的注——一个把 agent 像一家公司一样组织起来的控制平面：每一次跨 agent 的调用都落进同一条可观测的时间线，而 HITL 阶梯（不审批、单审查者、双审查者）按角色配置、按风险分级。因为这个平台在每个角色上都是模型无关的，你可以正是出于上面那个相关性错误的理由，给审查者接一个更强的模型。循环在跑，你在环上。

## 一句话记住它

Osmani 说得最好：两个人可以搭出一模一样的循环，得到相反的结果。一个人用它在自己深刻理解的工作上跑得更快，另一个人用它来彻底逃避理解这份工作。循环分不出这两者的区别。你能。

所以，去搭那个循环。只是，要像一个打算继续当工程师的人那样去搭——而不是那个只负责按"开始"的人。工作没有变得更容易，是杠杆的支点挪了位置。`,
    },
  },

  {
    slug: "cognitive-gap-is-the-opportunity",
    date: "2026-06-11",
    readingTime: { en: 5, zh: 6 },
    tags: ["AI", "Entrepreneurship", "Business", "Opportunity"],
    coverImage: "/blog/cognitive-gap-is-the-opportunity/cover.png",
    title: {
      en: "Most People Still Can't Use AI. That Gap Is Your Business.",
      zh: "大部分人还不会用AI，这个差距就是你的生意",
    },
    subtitle: {
      en: "Half the world has never touched AI. You use it daily. Two small client stories about why that asymmetry is the clearest business opportunity since the early internet.",
      zh: "世界上一半的人从没碰过 AI，而你每天都在用。两个真实的客户故事，讲清楚为什么这个不对称是互联网早期以来最清晰的商业机会。",
    },
    content: {
      en: `Most people on this planet have not used AI in any real way. Half of them have never touched it at all. Meanwhile, you — reading this — probably use it every day.

That difference is not a fun fact. It is a market.

## The internet déjà vu

Think back to the late 90s. The internet had just arrived, and most people called it a bubble. Almost nobody predicted that selling things online — e-commerce, livestream shopping, creator economies — would mint fortunes. It all sounded absurd. Then the internet deleted a generation of old jobs and invented a generation of new ones nobody had imagined.

Today's AI is at exactly that point on the curve. The infrastructure has just matured: the frontier models from OpenAI and Anthropic crossed the threshold from impressive demo to genuinely usable tool, and inference prices keep falling. The models ordinary people can afford today already handle most everyday work.

Jensen Huang put it bluntly: AI made his company's productivity explode — and they are hiring more people because of it, not fewer. The same week I heard founders quietly say the opposite about their industries. Both things are true. That is what a platform shift looks like.

## Stuck at the chat box

Steve Jobs had a product philosophy that sounded arrogant and turned out to be right: people do not know what they want until you show them. The iPhone redefined what a phone was, and the whole world followed.

AI is in its pre-iPhone moment. If you are reading this, you have probably gone deep — agents, automation, real workflows. Now look around: most people are still typing questions into a single chat box. They have no idea that today's AI can build a complete website, edit videos, write songs, run marketing, and answer customers around the clock.

They are not stupid. Nobody has brought AI to them yet.

## Two small, real examples

**Case one.** A client had an aging WordPress site. He spent days trying to add a single page and failed — those tools were never built for him. I rebuilt his front end, added a proper admin, and deployed an SEO agent on my platform that works on his organic traffic 24/7. Now when he wants two new pages, he tells the agent in one sentence. It costs him cents. After the first time he said: I had no idea it could be this easy.

**Case two.** Another client wanted SMS marketing for an event. Register a Twilio account, let AI write the script, send to every customer with a full delivery report — under half an hour, end to end, even for someone who cannot code.

The pattern: for anyone fluent in AI, both jobs were trivial. For the clients, they were impossible. They were never unwilling to pay. They simply did not know this was possible.

## The gap is the business

Why do most people stay on the surface? Two honest reasons. First, people are exhausted by their own lives; nobody has spare energy for new things until the new thing is shoved in front of their face. Second, good AI tools cost money, and a normal person will not pay tens or hundreds of dollars a month for a toy they have no clear use for.

Stack those two barriers and you get a massive cognitive gap — and if you are fluent in AI, you are standing on the profitable side of it.

You do not need to invent anything. No new model, no new product, no infrastructure. Take what already exists and package it as a service a normal person can buy: copywriting, design, code, customer support, marketing, data analysis, even bulk SMS. Every niche is full of pain points waiting for someone to solve them with AI.

## The window

Honestly: I think AI eventually replaces nearly all of this work — maybe in five years, maybe ten, maybe a bit longer. But between now and then there is a long window, and that window is full of information asymmetry. Asymmetry is opportunity.

The people who got rich in the early internet were rarely the protocol inventors. They were the ones who brought the internet to people who did not have it yet. The same role is open again. Look at your clients, your friends, your family: what problem of theirs have you already solved with AI — that they do not even know is solvable?

Bring it to them. That is the whole business.

*The full story, with both client cases on screen, is in the video — Chinese with subtitles.*

[Watch on YouTube](https://youtu.be/JDXL3jpUmkE)`,
      zh: `这个星球上的大部分人，还没有真正用过 AI。有一半人甚至从来没碰过。而正在读这篇文章的你，可能每天都在用。

这个差距不是一个有趣的冷知识，它是一个市场。

## 90 年代的既视感

回想 90 年代末，互联网刚刚出现的时候，多少人觉得那是一个泡沫。几乎没有人能预见到，在网上卖东西——电商、直播、内容创作——能造就这么多财富。当时听起来全是天方夜谭。然后互联网消灭了一代旧工作，又创造了一代谁都没想到过的新工作。

今天的 AI 正处在曲线上完全相同的位置。基础设施刚刚成熟：OpenAI 和 Anthropic 的前沿模型刚刚跨过「能用」的门槛，推理价格还在不断下降。普通人现在用得起的模型，已经能处理生活中绝大部分的工作。

黄仁勋说得很直接：AI 让他们公司的生产力暴涨——结果是他们反而在招更多的人。同一周里，我也听到另一些行业的人在悄悄说相反的话。两件事都是真的，平台级变革就长这个样子。

## 停留在对话框

乔布斯有一个听起来傲慢、事后证明正确的产品哲学：用户并不知道自己想要什么，直到你把东西做出来给他看。iPhone 重新定义了手机，然后全世界都跟着学。

AI 正处在它的「iPhone 之前」时刻。你既然在读这篇文章，大概率已经走得很深——智能体、自动化、真实的工作流。但看看周围：大部分人还停留在往一个对话框里打字的阶段。他们完全不知道，今天的 AI 已经可以做出完整的网站、剪视频、写歌、做营销、24 小时回复客户。

他们不笨。只是还没有人把 AI 带到他们面前。

## 两个很小但真实的案例

**案例一。** 一个客户有个老旧的 WordPress 网站，自己折腾了好几天想加一个页面，死活加不上去——那些工具本来就不是为他设计的。我帮他重做了前端、加了一个像样的后台，然后在平台上给他部署了一个 SEO 智能体，24 小时不间断地优化他的自然流量。现在他想加两个新页面，跟智能体说一句话就行，花费几毛钱。他用完之后说：原来还可以这么简单。

**案例二。** 另一个客户想给活动做短信营销。注册一个 Twilio 账号，让 AI 写好脚本，给所有客户发送并生成完整的送达报告——前后不到半小时，即使完全不会写代码也能完成。

规律很明显：对会用 AI 的人来说，这两件事都是举手之劳；对客户来说，却是不可能完成的任务。他们从来不是不愿意付钱，他们只是不知道这件事是可能的。

## 认知差就是生意

为什么大部分人停留在表面？两个很诚实的原因。第一，人们已经被自己的生活耗尽了精力，没有人有余力去拥抱新事物——直到新事物被怼到脸上。第二，好用的 AI 工具要花钱，一个普通上班族不会为一个「可能只是拿来玩玩」的东西每月花几十几百美金。

这两道门槛叠在一起，就形成了巨大的认知差——而如果你熟悉 AI，你就站在这个差距有利可图的那一侧。

你不需要发明任何东西。不需要新模型、新产品、新基建。把已经存在的能力封装成普通人能买单的服务就够了：文案、设计、编程、客服、营销、数据分析，甚至短信群发。每一个细分领域里，都是等着被 AI 解决的痛点。

## 窗口期

说实话：我认为 AI 最终会替代掉几乎所有这些工作——可能五年，可能十年，也可能再长一点。但在那一天到来之前，有一个很长的窗口期，窗口里到处都是信息差。信息差就是机遇。

互联网早期赚到钱的人，很少是发明协议的人，而是把互联网带给还没有互联网的人。同样的角色现在再次空缺。看看你的客户、朋友、家人：他们有什么问题，是你已经能用 AI 解决、而他们甚至不知道可以解决的？

把 AI 带到他们面前。这就是全部的生意。

*完整的故事和两个案例的实操画面都在视频里（中文，带字幕）。*

[在 YouTube 观看](https://youtu.be/JDXL3jpUmkE)`,
    },
  },

  {
    slug: "ai-engineering-team-four-providers",
    date: "2026-06-07",
    readingTime: { en: 6, zh: 7 },
    tags: ["AI", "Agents", "LLM", "Architecture"],
    coverImage:
      "/blog/ai-engineering-team-four-providers/agent-org-chart.png",
    title: {
      en: "Stop Paying Genius Rates for Junior Work: My 24/7 AI Team Across Four Providers",
      zh: "别用天才的价格做初级的活：我横跨四家供应商的 24/7 AI 团队",
    },
    subtitle: {
      en: "One Claude Max subscription used to run my whole agent team — until they went always-on. Here's the org chart I built instead, matching each LLM to the role it deserves.",
      zh: "一个 Claude Max 订阅曾经撑起我整个 agent 团队——直到它们开始 24/7 运转。于是我搭了一张组织架构图，给每个角色分配它配得上的 LLM。",
    },
    content: {
      en: `For a while, one Claude Max subscription ran my entire AI engineering team. It was glorious. Flat fee, all-you-can-eat tokens, no meter ticking in the back of my head. Then the team grew past five agents and started running around the clock — and the honeymoon ended fast.

## The subscription cliff

Here's the thing nobody tells you about scaling an agent team: a subscription is a buffet, but the API is a taxi with the meter running.

While my agents were occasional and bursty, the subscription absorbed everything. The moment they became *always-on* — 24/7, dozens of PRs, continuous review loops — I was no longer snacking. I was running a factory. This is what that looks like by mid-week:

![Weekly usage limit at 100%](/blog/ai-engineering-team-four-providers/weekly-usage-limit.png)

*Weekly limit: 100% used, and the session meter already climbing again. Once agents run around the clock, you hit this wall fast.*

So I did the math on "just buy API credits." For the same workload, metered API cost me roughly **50x** what the subscription did. Scaled across a 24/7 team, that's a couple thousand USD a month flowing to one vendor. Hard no. Not at pre-revenue, not for grunt work, not when there's a smarter way to spend.

## The reframe: I don't have a model, I have an org

The expensive mistake is treating every agent as an identical clone, all dialing the same premium model for every keystroke.

Real companies don't do this. You don't hire a principal architect to do data entry. You don't put your most creative thinker on QA. You match the person to the role, and you match the role to the budget. Headcount is allocated, not maximized.

So I stopped buying "the best model" and built an actual org chart — then assigned a different LLM to each role based on what that role genuinely needs.

![The agent org chart](/blog/ai-engineering-team-four-providers/agent-org-chart.png)

*The real org chart: a CEO Assistant up top, a Production Manager coordinating dev engineers running Kimi and MiniMax, codex-based reviewers and a root-cause researcher off to the side. Every box is a role, and every role gets the model it deserves.*

## Leadership → Claude Opus

The planners and leads — the agents deciding *what* to build and *how* the pieces fit together — run on Claude Opus.

This is where you want the model that holds the whole board in its head and thinks divergently. In my experience Claude is the strongest at big-picture reasoning and generating options before committing to one. It's also the most expensive model I use — and that's fine, because leadership is a *small* headcount. You have one architect, not twenty. Spending premium tokens on the decisions that steer everything downstream is exactly where premium tokens belong.

## Labor → Kimi & MiniMax

The bulk of any engineering team's work is just... writing the code. Implementing a spec that somebody smarter already designed.

For that, I use Kimi and MiniMax. They're not as sharp as Claude or GPT — I won't pretend otherwise — but they write code like a competent junior, and they're *dramatically* cheaper. Each one has exactly one job and a hard boundary around it.

![MiniMax dev engineer executing a spec](/blog/ai-engineering-team-four-providers/minimax-dev-engineer.png)

*Dev Engineer B runs MiniMax and is scoped to "implements specs only; NO review / RCA / decisions / delegation." Here it notices its own PR was already superseded by two others and closes it instead of blindly rebasing in a duplicate. Junior — but not careless.*

When the hard thinking has already happened upstream, you don't need a genius to type out the implementation. You need throughput at a price you can afford to run nonstop. This is where the volume lives, so this is where the cost discipline matters most.

## QA → OpenAI GPT

Review is a completely different skill from creation. For a reviewer you don't want creative; you want careful, rule-following, allergic to shortcuts.

GPT models (running on the codex runtime) follow the SOP. I give them a tight, boring mandate and they stick to it instead of wandering off to redesign things.

![Codex reviewer following a strict SOP](/blog/ai-engineering-team-four-providers/codex-reviewer-sop.png)

*The Code Reviewer's standing orders: review PRs, file concrete issues if it spots a gap, report idle — and explicitly NEVER triage backlog, implement features, or file RFCs that aren't direct PR follow-ups. Discipline over creativity.*

And this isn't theater. Here's the loop catching a real security bug, end to end, with me nowhere in the room:

![Reviewer catching a plaintext-secrets bug](/blog/ai-engineering-team-four-providers/reviewer-secrets-bug.png)

*The reviewer blocks the PR because the production create-path was storing bot tokens and webhook secrets in plaintext — the encryption call had been dropped before persistence. The dev agent goes back, restores the single \`EncryptSensitiveFields\` call, and re-submits. A genuine plaintext-secrets leak, caught and fixed without me touching it.*

A good reviewer doesn't need to be the most imaginative agent in the room. It needs to be the most disciplined. Pairing a divergent planner with a convergent reviewer is half the reason the whole thing stays stable.

## What this actually buys me

Three things, and they compound.

**Cost falls off a cliff — in the right direction.** The expensive model only runs where the expense is justified. Everything else runs cheap. The bill stops scaling linearly with team size.

**Specialization.** Each layer does what it's actually good at — divergent thinking up top, raw throughput in the middle, disciplined review at the gate.

**Resilience.** No single provider holds my entire operation hostage. After getting my GitHub org banned two days before an investor demo, I learned that lesson the expensive way: redundancy isn't overhead, it's insurance. The same logic applies to model vendors.

## The takeaway

Stop asking "which model is the best." Start asking "which model for which job."

The unit of intelligence isn't the model — it's the org. Once you see your agents as a company with roles and a budget instead of a swarm of identical geniuses, the architecture and the economics both fall into place.

That, incidentally, is the whole bet behind what I'm building at [Molecules AI](https://moleculesai.app) — an operating system for organizations of AI agents, where composing a team like this is the default, not a hack I had to invent under cost pressure.`,
      zh: `有那么一段时间，一个 Claude Max 订阅就撑起了我整个 AI 工程团队。那感觉太爽了：固定月费、token 随便用、脑子后面没有计价表在跳。然后团队规模超过五个 agent，开始全天候运转——蜜月期飞快地结束了。

## 订阅的悬崖

关于扩张 agent 团队，有件事没人会告诉你：订阅是自助餐，而 API 是打着表的出租车。

当我的 agent 还只是偶尔、突发地工作时，订阅把一切都吸收了。可一旦它们变成*常驻在线*——24/7、几十个 PR、不间断的 review 循环——我就不再是在吃点心了，我是在开工厂。一周过到一半，画面是这样的：

![每周用量已达 100%](/blog/ai-engineering-team-four-providers/weekly-usage-limit.png)

*每周额度：100% 用完，而本次会话的计量表又开始往上爬了。一旦 agent 全天候运转，你很快就会撞上这堵墙。*

于是我算了一笔"直接买 API 额度"的账。同样的工作量，按量计费的 API 大约是订阅价格的 **50 倍**。摊到一支 24/7 的团队上，就是每月几千美元流向同一家供应商。坚决不行。在没有收入的阶段不行，为了打杂的活不行，在有更聪明的花钱方式时更不行。

## 重新框定：我有的不是一个模型，而是一家公司

最烧钱的错误，是把每个 agent 都当成一模一样的克隆体，让它们对每一次敲键都去调同一个高端模型。

真正的公司不会这么干。你不会雇一个首席架构师去录数据，也不会把最有创造力的人放去做 QA。你把人和角色匹配，把角色和预算匹配。人头是分配出来的，不是越多越好。

所以我不再追着买"最好的模型"，而是搭了一张真正的组织架构图——再根据每个角色真正需要什么，给它分配一个不同的 LLM。

![Agent 组织架构图](/blog/ai-engineering-team-four-providers/agent-org-chart.png)

*真实的组织架构图：最上面是 CEO 助理，下面是一个 Production Manager，协调着跑 Kimi 和 MiniMax 的开发工程师，旁边还有基于 codex 的 reviewer 和一个根因研究员。每一个方框都是一个角色，而每个角色都拿到它配得上的模型。*

## 领导层 → Claude Opus

负责规划和带队的 agent——决定要*做什么*、各部分*如何*拼在一起的那些——跑在 Claude Opus 上。

这正是你需要"能把整盘棋装进脑子里、并且发散思考"的模型的地方。以我的经验，Claude 在大局推理、在收敛到某个方案之前生成多种选项这件事上最强。它也是我用的最贵的模型——这没关系，因为领导层是*小*编制。你只有一个架构师，不是二十个。把高端 token 花在那些会左右下游一切的决策上，正是高端 token 该去的地方。

## 劳动力 → Kimi 和 MiniMax

任何工程团队的大部分工作，其实就是……把代码写出来。实现一份更聪明的人已经设计好的 spec。

为此我用 Kimi 和 MiniMax。它们没有 Claude 或 GPT 那么犀利——我不假装它们有——但它们写代码像个称职的初级工程师，而且*便宜得多*。每一个都只有一份工作，外加一条硬边界。

![MiniMax 开发工程师在执行一份 spec](/blog/ai-engineering-team-four-providers/minimax-dev-engineer.png)

*开发工程师 B 跑的是 MiniMax，职责被限定为"只实现 spec；不做 review / 根因分析 / 决策 / 派活"。这里它注意到自己的 PR 已经被另外两个 PR 取代，于是把它关掉，而不是傻乎乎地 rebase 进一个重复版本。初级——但不马虎。*

当难想的部分已经在上游想完了，你就不需要一个天才来把实现敲出来。你需要的是能不间断跑、价格又扛得住的吞吐量。体量都在这一层，所以成本纪律最该在这一层。

## QA → OpenAI GPT

Review 和创作是完全不同的两种技能。对一个 reviewer，你要的不是有创造力；你要的是细致、守规矩、对走捷径过敏。

GPT 模型（跑在 codex 运行时上）会遵守 SOP。我给它一份紧凑、无聊的任务说明，它就老老实实照做，而不会跑偏去重新设计东西。

![遵守严格 SOP 的 Codex reviewer](/blog/ai-engineering-team-four-providers/codex-reviewer-sop.png)

*Code Reviewer 的常驻指令：review PR，发现缺口就提具体 issue，空闲时上报——并且明确规定永远不要去整理 backlog、不要实现功能、不要提那些并非直接由 PR 衍生的 RFC。纪律高于创造力。*

而且这不是做样子。下面是这个循环抓到一个真实安全漏洞的全过程，从头到尾，全程没我在场：

![Reviewer 抓到明文密钥的 bug](/blog/ai-engineering-team-four-providers/reviewer-secrets-bug.png)

*reviewer 拦下了这个 PR，因为生产环境的创建路径把 bot token 和 webhook 密钥以明文存了下来——加密调用在落库前被丢掉了。开发 agent 回去把那一行 \`EncryptSensitiveFields\` 调用补回来，重新提交。一个货真价实的明文密钥泄漏，在我没碰一下的情况下被发现并修好。*

一个好的 reviewer 不需要是房间里最有想象力的 agent。它需要是最有纪律的那个。把发散的规划者和收敛的 reviewer 配在一起，是整套系统能保持稳定的一半原因。

## 这到底给我带来了什么

三件事，而且会叠加。

**成本断崖式下降——往对的方向。** 贵的模型只在花得值的地方运行。其余一切都跑便宜的。账单不再随团队规模线性增长。

**专业化。** 每一层都做它真正擅长的事——上层发散思考，中层纯吞吐，关口处是有纪律的 review。

**韧性。** 没有任何单一供应商能挟持我的整套运营。在投资人 demo 前两天被封掉 GitHub org 之后，我用很贵的方式学到了这一课：冗余不是开销，是保险。同样的逻辑也适用于模型供应商。

## 收获

别再问"哪个模型最好"。开始问"哪个模型适合哪份活"。

智能的单位不是模型——是组织。一旦你把你的 agent 看成一家有角色、有预算的公司，而不是一群一模一样的天才，架构和经济账就都各就各位了。

顺带一提，这正是我在做的 [Molecules AI](https://moleculesai.app) 背后的整个赌注——一个面向 AI agent 组织的操作系统，在那里，像这样组建一支团队是默认能力，而不是我在成本压力下不得不发明的奇技淫巧。`,
    },
  },
  {
    slug: "removing-ai-until-it-worked",
    date: "2025-06-15",
    readingTime: { en: 12, zh: 14 },
    tags: ["AI", "Architecture", "MCP", "Automation"],
    title: {
      en: "I Kept Removing AI Until It Worked",
      zh: "我一直在删 AI，直到它终于好使了",
    },
    subtitle: {
      en: "How I built an invoice automation system for Reno Stars by learning — the hard way — that more AI agents just means more problems.",
      zh: "给 Reno Stars 做报价系统的经历告诉我：AI agent 越多，麻烦越大。",
    },
    content: {
      en: `So I spent 5 days building an invoice automation system for Reno Stars, a renovation company. By the end, I'd rewritten the architecture 4 times. Each rewrite removed more AI. And each time, the system got more reliable.

This is the story of how I went from "let's use multiple AI agents to review each other's work" to "one smart LLM calling dumb, deterministic tools" — and why that turned out to be the answer all along.

## The Problem

Reno Stars generates renovation invoices — bathroom remodels, kitchen renovations, flooring, painting. Each invoice follows specific patterns: a tub-to-tiled-shower bathroom always has the same set of steps (demolition, drywall, shower wall, shower base, tile, glass door, vanity, fixtures...). But there are dozens of base configurations, each with optional add-ons and customizations.

A colleague had been writing these by hand, and all the patterns lived in their head. My job was to capture that knowledge and automate the whole thing.

## Day 1: Build the Knowledge Base

Before writing any code, I scraped 342 historical invoices from InvoiceSimple and converted them to markdown. Stripped all pricing — this system only handles scope of work, not numbers. Then I organized everything into 13 reference documents by trade: bathroom, kitchen, flooring, painting, electrical, plumbing, and so on.

This part was straightforward. I now had a structured knowledge base. The hard part was figuring out how to actually use it.

## Day 2: Composable Templates — Let AI Pick and Compose

My first real architecture: 35 base models (pre-written invoice templates), each with add-ons and replacement rules. The AI's job was simple — read the user's prompt, pick the right model, select the right add-ons, and a compose engine would mechanically stitch them together.

\`\`\`
User prompt → AI picks model + add-ons → Compose engine → Invoice
\`\`\`

This worked... kind of. The compose engine was deterministic, which was great. But the AI kept drifting from the templates. It'd add steps that didn't exist in any model. It'd rephrase things in subtle ways. Small hallucinations compounded into invoices that looked plausible but weren't quite right.

I thought: "The AI just needs more structure. More guardrails. More review."

That thought sent me down the wrong path for an entire day.

## Day 3: The Multi-Agent Rabbit Hole

This was the longest day. I rebuilt the entire system as a multi-agent pipeline:

1. **Extractor agent** — parses the user's prompt into a structured spec
2. **Reviewer agent** — validates the extraction, loops up to 4 times to correct mistakes
3. **Section agents** — one per trade, each doing a 2-turn conversation (review intake, then generate)
4. **Post-processor** — programmatic fixes to catch whatever the agents still got wrong
5. **Assembler** — stitches everything together

The idea was defense in depth. If one agent hallucinates, the next one catches it. More eyes on the problem. More layers of review.

**It made everything worse.**

The reviewer agent would "correct" things that were already right. The section agents would rephrase template text in ways that sounded fine but broke the format. Each layer of AI added its own hallucination surface. And debugging became a nightmare — when the output was wrong, which of the 4 AI stages caused it? Good luck figuring that out.

So I added a post-processor to programmatically fix common AI mistakes: strip hallucinated remarks, restore missing steps, enforce bold headings, remove duplicate entries. The post-processor kept growing. And at some point I stepped back and realized — I'm writing code to fix AI output... when I could just write code to generate the output correctly in the first place.

That was the turning point.

I disabled AI generation entirely and just used the preprocessed template directly. The section agent went from a 2-turn conversation (review + generate) to review only. Content generation became fully deterministic.

**The output immediately got more reliable.**

So I kept going. I built typed step objects — instead of AI modifying text, the system parsed templates into typed objects, applied modifications programmatically, and rendered back to markdown. No AI touches the content at all.

By the end of Day 3, most invoices generated with **zero AI tool calls**. The extraction still needed AI (you genuinely need language understanding to parse "I want a bathroom with a bench and double sink"), but everything after that was pure code.

## Day 4: The Final Architecture — MCP-First

Day 4 started with a big cleanup. I built a proper typed object model: step classes with \`build()\` methods, factory functions for base models, modifier functions for add-ons. Each step knows how to render itself. No central renderer, no parser, no compose engine.

\`\`\`
Factory function → SectionInvoice { steps: InvoiceStep[] }
→ Modifier functions mutate steps
→ buildSection() sorts by order, calls step.build()
→ Markdown output
\`\`\`

Then I deleted everything else. The entire multi-agent pipeline — extractor, reviewer, section agents, post-processor, AI client, trace logger — all gone. About 1,900 lines, just wiped.

In its place: an MCP server with 6 deterministic tools. (If you're not familiar with MCP — Model Context Protocol — think of it as a plugin system for LLMs. It lets an AI call external tools in a standardized way.)

\`\`\`
Claude Code Opus (the brain)
→ list_catalog — browse available models and modifiers
→ describe_item — inspect a model or modifier in detail
→ build_section — factory + modifiers + preferences → markdown
→ assemble_invoice — header + sections → final file
→ get_invoice — retrieve a saved invoice
→ list_invoices — list all saved invoices
\`\`\`

**Zero AI inside the server.** No API keys. No AI SDK dependencies. The MCP server is purely mechanical — structured input in, deterministic output out. Claude Code Opus is the only brain. It reads the user's prompt, reasons about what models and modifiers to use, and calls the tools.

Here's what I love about this: if a better LLM comes out tomorrow, I swap one thing. The tools don't change. The templates don't change. The step classes don't change. The intelligence is cleanly separated from the machinery.

The rest of Day 4 was pure expansion. I added 6 new bathroom models, 4 new sections (foyer, painting, flooring, rough-in), and a bunch of quality fixes. The typed architecture made this trivial — add a factory function, add some modifier functions, register them, done. No parser changes, no renderer changes, no prompt engineering. Just code.

## Day 5: E2E Testing and Polish

13 template fixes from end-to-end testing. Every single fix was localized to a specific step class or modifier function. No cascading failures. No "fixing this broke that."

Wrong output? Find the step class. Fix the \`build()\` method. Done.

That's it.

Compare that to Day 3 where a single wording change could ripple through the extractor, reviewer, section agent, and post-processor. Night and day.

## What I Learned

### More AI layers = more hallucination, not less

This was the big one. My gut told me that adding a reviewer agent would catch mistakes from the generator agent. In practice, each AI layer adds its own failure modes. The reviewer hallucinates corrections. The generator hallucinates content. You end up debugging interactions between AI agents instead of debugging your actual logic.

It's like playing a game of telephone — every retelling introduces distortion. Adding more people to the chain doesn't make the message clearer.

### One smart LLM + dumb tools > many AI agents

The final system has exactly one AI decision-maker: Claude Opus. It reads the prompt, picks the right models and modifiers, and calls deterministic tools. That's it.

**Don't distribute intelligence across multiple AI agents. Concentrate it in one capable model and give it well-defined, deterministic building blocks.**

This is the architecture I'd recommend to anyone building AI-powered automation right now.

### Code beats "AI review" every time

When I caught the AI hallucinating vanity types, I had two options: add another AI agent to review vanity selections, or write a 5-line function that maps user input to vanity type deterministically.

The function is faster, cheaper, 100% reliable, and debuggable. Not even close.

Every time I replaced an AI decision with a programmatic rule, reliability went up. Not because AI is bad — but because most of these decisions weren't actually ambiguous. "Double sink means vanity sink quantity = 2" doesn't need AI. It needs an if-statement.

### Bugs stay fixed with code. With prompts, they don't.

This one drove me crazy during the multi-agent phase.

With code, you find a bug, you fix it, and it's fixed forever. Done. Move on.

But with prompt engineering, fixing one thing often breaks something else. You tweak a prompt to stop hallucinating vanity types, and now it starts dropping fixture steps. You fix that, and suddenly the reviewer agent over-corrects in a different way. It's like whack-a-mole.

With the deterministic system, Day 5 was 13 bug fixes. Each one was surgical — change a step class, verify the output, done. None of them interfered with each other. That's just not possible when your logic lives in natural language prompts.

### Save AI for what's genuinely ambiguous

The one place AI genuinely earns its keep in this system: understanding user intent. "I want a master bathroom, tub to tiled shower, with a bench, double vanity, keep the existing exhaust fan" — parsing that into structured selections requires real language understanding. That's AI's job. Everything downstream is just code.

## The Numbers

| Metric | Multi-Agent Pipeline | MCP-First |
|--------|---------------------|-----------|
| AI calls per invoice | 4-8 | 0 (inside the server) |
| Lines of AI orchestration code | ~1,900 | 0 |
| AI dependencies | @ai-sdk/anthropic, @ai-sdk/openai, ai, dotenv | None |
| Debugging time per issue | 30-60 min (which agent?) | 5 min (which step class?) |
| Output reliability | ~85% (needed human review) | ~99% (deterministic) |

## Final Thoughts

I started this project thinking I'd build a sophisticated multi-agent system. I ended up building something way simpler — and way better. Reno Stars gets reliable invoices. I get a system I can maintain and extend without prompt engineering.

If you're building AI-powered automation, start by asking: "What parts of this actually need AI?" You might be surprised how small the answer is. Put your best model in charge of that small part, make everything else deterministic, and resist the urge to add more agents when something goes wrong.

The fix is almost never "more AI." It's usually "less AI, better code."`,
      zh: `花了 5 天，重写了 4 遍架构。每次重写都在干同一件事——删 AI。每次删完，系统都更靠谱。

这篇文章说的是：我怎么从「多个 AI agent 互相审核」折腾到「一个 LLM 调用一堆确定性工具」——以及为什么后者才是对的。

## 要解决什么问题

Reno Stars 做装修报价。卫生间改造、厨房翻新、地板、油漆，每种都有固定套路。比如「浴缸改瓷砖淋浴」的卫生间，步骤基本是死的：拆除、石膏板、淋浴墙、淋浴底盘、瓷砖、玻璃门、浴室柜、五金件……

但配置有好几十种基础版，每版还能加选项、做定制。

以前同事全靠脑子记。我的任务是：把这些东西弄出来，自动化。

## 第一天：搭知识库

先干了一件事：从 InvoiceSimple 拉了 342 张历史报价，转成 markdown。把价格全删了——这个系统只管工作范围，不管报价。然后按工种整理了 13 个参考文档：卫生间、厨房、地板、油漆、电气、水管……

知识库有了。难的是怎么用。

## 第二天：组合式模板——让 AI 挑和拼

第一个正式架构：35 个预写好的报价模板，每个都带附加项和替换规则。AI 只干一件事——读需求，选模板，选附加项。组合引擎机械地把它们拼起来。

\`\`\`
用户需求 → AI 选模板 + 附加项 → 组合引擎 → 报价
\`\`\`

勉强能用。组合引擎是确定性的，这块很稳。但 AI 老跑偏。它会加模板里不存在的步骤，会改措辞。小毛病一个接一个，最后生成的报价看着像那么回事，但其实不对。

我当时想的是：「AI 需要更多约束，更多护栏，更多审核。」

这个想法让我浪费了一整天。

## 第三天：多 Agent 的坑

最崩溃的一天。

我把系统拆成了多 agent 流水线：

1. **提取 agent** —— 把需求解析成结构化规格
2. **审核 agent** —— 校验提取结果，最多循环 4 次纠错
3. **分区 agent** —— 每个工种一个，各做两轮对话（先审输入，再出内容）
4. **后处理器** —— 用代码修 agent 还搞错的地方
5. **组装器** —— 拼在一起

思路是纵深防御。一个 agent 幻觉了，下一个能兜住。多几双眼睛，多几层审核。

**结果更烂了。**

审核 agent 会把对的东西「纠正」成错的。分区 agent 改着改着格式就乱了。每一层 AI 都带来自己的幻觉。调试更是噩梦——输出不对的时候，到底是 4 层里的哪一层搞的？鬼知道。

于是我加了后处理器，用代码修 AI 的常见毛病：删幻觉出来的备注、补丢失的步骤、强制格式、去重复条目。后处理器越写越长。

写着写着我突然想明白了——我在写代码修 AI 的输出……那我直接写代码生成正确的输出不就完了？

这就是转折点。

我把 AI 生成彻底关了，直接用预处理好的模板。分区 agent 从两轮对话（审核 + 生成）砍成只审核。内容生成变成纯确定性的。

**输出立刻就靠谱了。**

然后我继续往这个方向推。搭了类型化的步骤对象——系统把模板解析成带类型的对象，用代码改，再渲染回 markdown。AI 完全不碰内容。

第三天结束的时候，大部分报价已经是 **零 AI 调用** 了。提取环节还是要 AI（你确实需要语言理解来解析「我要一个带长凳和双水槽的卫生间」），但后面的全是纯代码。

## 第四天：最终架构——MCP 优先

第四天从大清理开始。搭了完整的类型化对象模型：步骤类带 \`build()\` 方法，工厂函数出基础模板，修改器函数处理附加项。每个步骤自己知道怎么渲染。没有中心渲染器，没有解析器，没有组合引擎。

\`\`\`
工厂函数 → SectionInvoice { steps: InvoiceStep[] }
→ 修改器函数操作步骤
→ buildSection() 按顺序排列，调用 step.build()
→ Markdown 输出
\`\`\`

然后其他东西全删了。多 agent 流水线——提取器、审核器、分区 agent、后处理器、AI 客户端、日志追踪——全没了。大约 1,900 行，直接清掉。

换上的是：一个有 6 个确定性工具的 MCP 服务器。（MCP 就是 Model Context Protocol，可以理解成 LLM 的插件系统，让 AI 标准化地调外部工具。）

\`\`\`
Claude Code Opus（大脑）
→ list_catalog — 看有哪些模板和修改器
→ describe_item — 查某个模板或修改器的详情
→ build_section — 工厂 + 修改器 + 偏好 → markdown
→ assemble_invoice — 表头 + 各分区 → 最终文件
→ get_invoice — 拿已保存的报价
→ list_invoices — 列出所有报价
\`\`\`

**服务器内部零 AI。** 不需要 API key，不需要任何 AI SDK。MCP 服务器就是个纯机械装置——结构化输入进去，确定性输出出来。Claude Code Opus 是唯一的大脑。它读需求，想清楚用什么模板和修改器，然后调工具。

这个架构我最喜欢的一点是：如果明天出了更好的 LLM，我只换一个组件。工具不变，模板不变，步骤类不变。智能和机械完全分离。

第四天剩下的时间就是纯扩展。加了 6 个新的卫生间模板、4 个新分区（门厅、油漆、地板、粗装），还有一堆质量修复。类型化架构让这些变得很简单——加个工厂函数，加几个修改器函数，注册一下，搞定。不用改解析器，不用改渲染器，不用调 prompt。就是写代码。

## 第五天：端到端测试

端到端测试发现了 13 个模板问题。每一个修复都精准定位到具体的步骤类或修改器函数。没有连锁反应，没有「修好这个那个又坏了」。输出有问题？找到那个步骤类，改 \`build()\` 方法，完事。

对比第三天，改一个措辞可能要动提取器、审核器、分区 agent 和后处理器。天壤之别。

## 我学到了什么

### 更多 AI 层 = 更多幻觉，不是更少

这是最大的教训。我以为加个审核 agent 能兜住生成 agent 的错误。实际上，每一层 AI 都有自己的故障模式。审核器会瞎纠正，生成器会瞎输出。最后你调试的不是业务逻辑，而是 AI agent 之间的互相干扰。

就像传话游戏——每传一次都走样。加更多人并不会让信息更准确。

### 一个聪明的 LLM + 笨工具 > 一堆 AI agent

最终系统里只有一个 AI 决策者：Claude Opus。它读需求，选模板和修改器，调确定性工具。就这样。

**不要把智能拆到多个 AI agent 里。集中在一个够强的模型上，给它清晰的确定性积木。**

这是我现在做 AI 自动化的标准架构。

### 代码永远赢「AI 审核」

当 AI 开始幻觉浴室柜类型的时候，我有两个选择：加一个 AI agent 来审核浴室柜的选择，或者写一个 5 行的函数把用户输入确定性映射到浴室柜类型。

函数更快、更便宜、100% 可靠、可调试。根本不在一个量级。

每次把一个 AI 决策换成代码规则，可靠性都在涨。不是因为 AI 不行——而是因为这些决策本来就不模糊。「双水槽意味着水槽数量 = 2」不需要 AI，需要的是 if 语句。

### 代码修了就是修了，prompt 修了还会坏

在多 agent 阶段，这事真的把我逼疯了。代码的 bug，你找到了，修了，就永远好了。但 prompt engineering 不一样，修一个东西经常搞坏另一个。你调了 prompt 不再幻觉浴室柜类型了，结果它开始漏五金件步骤。你修了那个，审核 agent 又开始在别的地方过度纠正。就像打地鼠。

用确定性系统的话，第五天的 13 个 bug 修复，每一个都是精准手术——改个步骤类，验证输出，完事。互不干扰。当你的逻辑活在自然语言 prompt 里时，这是不可能的。

### 把 AI 留给真正模糊的事

AI 在这个系统里真正发光的地方：理解用户意图。「我要一个主卫，浴缸改瓷砖淋浴，带长凳，双浴室柜，保留现有的排气扇」——把这句话解析成结构化选择，确实需要语言理解能力。这是 AI 的活。之后的一切都是代码。

## 数据对比

| 指标 | 多 Agent 流水线 | MCP 优先 |
| ---------------------- | ---------------- | --------------- |
| 每张报价的 AI 调用次数 | 4-8 | 0（服务器内部） |
| AI 编排代码行数 | ~1,900 | 0 |
| AI 依赖 | 4 个包 | 无 |
| 调试一个问题的时间 | 30-60 分钟 | 5 分钟 |
| 输出可靠性 | ~85%（需人工审） | ~99%（确定性） |

## 最后

我刚开始这个项目的时候，脑子里想的是搭一个精密的多 agent 系统。最后做出来的东西简单得多——也好用得多。

如果你在做 AI 自动化，先问自己：「这里面哪些部分真的需要 AI？」答案可能比你想的小得多。把你最好的模型放在那小块上，其他全做成确定性的。遇到问题的时候，忍住别加更多 agent。

解法几乎从来不是「更多 AI」，而是「更少 AI，更好的代码」。`,
    },
  },
  {
    slug: "wordpress-to-nextjs-migration",
    date: "2026-03-12",
    readingTime: { en: 8, zh: 9 },
    tags: ["Next.js", "WordPress", "Migration", "Freelance", "Case Study"],
    coverImage: "/blog/wordpress-to-nextjs/new-hero.jpg",
    title: {
      en: "WordPress → Next.js: Migrating a Renovation Company's Website",
      zh: "WordPress → Next.js：给装修公司做网站迁移",
    },
    subtitle: {
      en: "How I rebuilt Reno Stars from a sluggish WordPress site to a modern Next.js app — the real tradeoffs, challenges, and results.",
      zh: "我如何把 Reno Stars 从一个笨重的 WordPress 网站重建为现代 Next.js 应用——真实的取舍、挑战和结果。",
    },
    content: {
      en: `## Why Migrate?

My client [Reno Stars](https://reno-stars.com/) is a renovation company in Vancouver. Their WordPress site worked — it had content, SEO juice, and a decent design. But it was slow, hard to update, and plugin-heavy.

They came to me wanting something modern that actually loads fast on mobile (where most of their leads come from). Here's what I learned rebuilding it from scratch.

## The Old Stack vs New Stack

| | WordPress (Old) | Next.js (New) |
|---|---|---|
| **Framework** | WordPress + Elementor | Next.js 14 + Tailwind CSS |
| **CMS** | WordPress Admin + plugins | Custom Admin with AI + CRM |
| **Hosting** | Shared hosting | Vercel |
| **Load time** | ~4s | <1s |
| **Maintenance** | Plugin updates, security patches | Near zero |

## Visual Comparison

### Hero Section

The first thing visitors see. The old site had a generic Elementor layout. The new one is cleaner, more focused, and loads significantly faster.

**Before (WordPress):**
![Old hero section — WordPress + Elementor](/blog/wordpress-to-nextjs/old-hero.jpg)

**After (Next.js):**
![New hero section — Next.js + Tailwind CSS](/blog/wordpress-to-nextjs/new-hero.jpg)

### Services Section

Service cards got a complete redesign. Less visual clutter, better hierarchy, and the content is actually readable now.

**Before:**
![Old services page — heavy Elementor widgets](/blog/wordpress-to-nextjs/old-services.jpg)

**After:**
![New services section — clean card layout](/blog/wordpress-to-nextjs/new-services.jpg)

### Portfolio / Projects

The portfolio is where renovation companies win clients. The new version loads images lazily with Next.js Image optimization — no more waiting for a 3MB gallery to download.

**Before:**
![Old portfolio section](/blog/wordpress-to-nextjs/old-portfolio.jpg)

**After:**
![New portfolio with optimized images](/blog/wordpress-to-nextjs/new-portfolio.jpg)

### About & Testimonials

**Before:**
![Old about section](/blog/wordpress-to-nextjs/old-about.jpg)

**After:**
![New about section with stats and trust signals](/blog/wordpress-to-nextjs/new-about.jpg)

### Footer

Even the footer got cleaned up. Better information architecture, clear CTAs, and proper service area listing.

**Before:**
![Old WordPress footer](/blog/wordpress-to-nextjs/old-footer.jpg)

**After:**
![New streamlined footer](/blog/wordpress-to-nextjs/new-footer.jpg)

### Admin Panel

This is the biggest upgrade. WordPress gives you wp-admin — a generic dashboard with 30+ sidebar items, half of them from plugins, none of them branded. My client doesn't need to know what "Yoast SEO" or "Elementor Templates" means.

The new admin is purpose-built: clean dashboard with at-a-glance content counts, organized into Portfolio, Content, CRM, and Settings. Bilingual toggle (English/中文) right in the header — essential for a Vancouver renovation company serving Chinese-speaking clients. And it has AI-powered features for content generation baked right in.

**Before (WordPress wp-admin):**
![Generic WordPress login and admin](/blog/wordpress-to-nextjs/old-admin.jpg)

**After (Custom Admin Panel):**
![Custom Next.js admin dashboard — clean, branded, bilingual](/blog/wordpress-to-nextjs/new-admin.jpg)

The projects management page alone shows the difference. Instead of navigating WordPress's "Custom Post Types" with ACF fields, the client sees a clean table with all the fields that matter: PO number, title, city, featured status, published status — with search, tabs for filtering, and one-click actions.

![Project management — clean table with search, tabs, and inline actions](/blog/wordpress-to-nextjs/new-admin-projects.jpg)

## What Actually Mattered

### 1. SEO Migration is the Hard Part

The renovation industry lives on Google. Reno Stars ranks for keywords like "Vancouver renovation contractor" — losing that would be a disaster.

I had to:
- Map every old URL to its new equivalent
- Set up proper redirects (301, not 302)
- Keep the same meta structure and schema markup
- Preserve the sitemap and submit it fresh

**Lesson:** Don't just rebuild the frontend. Audit every URL first.

### 2. The CMS Question

WordPress's biggest advantage is its admin panel. Non-technical clients can update content without calling you. Taking that away is a downgrade unless you replace it.

I built a custom admin panel that goes beyond what WordPress offered:
- **Portfolio management** — Projects, Services, Service Areas, with batch upload for renovation photos
- **Content management** — Blog posts, FAQs, Gallery, Social Posts, Trust Badges, Partners
- **CRM** — Contact tracking (WordPress needed a separate plugin for this)
- **AI-powered features** — Content generation and optimization built directly into the workflow
- **Bilingual** — English/中文 toggle throughout, not a $99/year WPML plugin

It's simpler than WordPress admin, which is actually a feature — fewer things to break, and everything is relevant to running a renovation business.

### 3. Performance Wins

Next.js with server components and image optimization made a massive difference:

- **First Contentful Paint:** 4.2s → 0.8s
- **Largest Contentful Paint:** 6.1s → 1.2s
- **Total page weight:** 3.8MB → 890KB

For a renovation company, this matters. Someone searching on their phone at a job site doesn't wait 4 seconds.

### 4. Bilingual Support

Reno Stars serves both English and Chinese-speaking clients in Vancouver. WordPress handled this with WPML (expensive, buggy). In Next.js, I implemented i18n with \`next-intl\` — cleaner routing, no plugin conflicts.

## Tradeoffs I'd Be Honest About

Not everything is better:

- **Client self-service is harder** — even with a custom CMS, WordPress is more plug-and-play for non-technical users
- **Plugin ecosystem is gone** — need a contact form? Build it. Need analytics? Wire it up yourself
- **Development cost is higher** — a WordPress site with a theme is faster to ship initially

But for a business that needs speed, reliability, and a professional web presence, the tradeoff is worth it.

## What I'd Do Differently

- Start with the URL audit before writing any code
- Build the CMS features in parallel, not after the frontend
- Set up staging with real content from day one (not lorem ipsum)

## The Result

The new site is live at [reno-stars-nextjs.vercel.app](https://reno-stars-nextjs.vercel.app/) and will replace the production site soon. It's faster, cleaner, and the client can actually manage it without calling me every week.

If you're thinking about migrating a client from WordPress to Next.js — do it, but respect the SEO migration. That's where the real work is.`,
      zh: `## 为什么要迁移？

我的客户 [Reno Stars](https://reno-stars.com/) 是温哥华的一家装修公司。他们的 WordPress 网站能用——有内容、有 SEO 积累、设计也过得去。但它很慢，很难更新，插件一大堆。

他们找到我，想要一个在手机上加载快的现代网站（大部分客户都是手机端来的）。以下是我从零重建中学到的东西。

## 新旧技术栈对比

| | WordPress（旧） | Next.js（新） |
|---|---|---|
| **框架** | WordPress + Elementor | Next.js 14 + Tailwind CSS |
| **CMS** | WordPress 后台 + 插件 | 自建后台（AI + CRM） |
| **托管** | 共享主机 | Vercel |
| **加载时间** | ~4秒 | <1秒 |
| **维护** | 插件更新、安全补丁 | 几乎为零 |

## 视觉对比

### 首页 Hero 区域

访客看到的第一个东西。旧网站用的是 Elementor 通用模板，新版更干净、更聚焦，加载快得多。

**改版前（WordPress）：**
![旧 Hero 区域 — WordPress + Elementor](/blog/wordpress-to-nextjs/old-hero.jpg)

**改版后（Next.js）：**
![新 Hero 区域 — Next.js + Tailwind CSS](/blog/wordpress-to-nextjs/new-hero.jpg)

### 服务区域

服务卡片完全重新设计。视觉噪音更少，层次更清晰，内容终于能好好阅读了。

**改版前：**
![旧服务页面 — 笨重的 Elementor 组件](/blog/wordpress-to-nextjs/old-services.jpg)

**改版后：**
![新服务区域 — 干净的卡片布局](/blog/wordpress-to-nextjs/new-services.jpg)

### 作品集 / 项目展示

作品集是装修公司赢得客户的关键。新版用 Next.js Image 优化懒加载图片——不用再等 3MB 的图库下载了。

**改版前：**
![旧作品集](/blog/wordpress-to-nextjs/old-portfolio.jpg)

**改版后：**
![新作品集，图片已优化](/blog/wordpress-to-nextjs/new-portfolio.jpg)

### 关于我们 & 客户评价

**改版前：**
![旧关于页面](/blog/wordpress-to-nextjs/old-about.jpg)

**改版后：**
![新关于页面，带数据和信任标识](/blog/wordpress-to-nextjs/new-about.jpg)

### 页脚

页脚也清理了。更好的信息架构，清晰的 CTA，以及完善的服务区域列表。

**改版前：**
![旧 WordPress 页脚](/blog/wordpress-to-nextjs/old-footer.jpg)

**改版后：**
![新版精简页脚](/blog/wordpress-to-nextjs/new-footer.jpg)

### 后台管理面板

这是最大的升级。WordPress 的 wp-admin 是通用后台——30 多个侧边栏项目，一半来自插件，没有一个带品牌。我的客户不需要知道什么是"Yoast SEO"或"Elementor 模板"。

新后台是定制的：干净的仪表盘一目了然地显示内容数量，分为作品集、内容、CRM 和设置。标题栏有中英文切换——这对温哥华服务华人客户的装修公司来说至关重要。还内置了 AI 辅助内容生成功能。

**改版前（WordPress wp-admin）：**
![通用 WordPress 登录和后台](/blog/wordpress-to-nextjs/old-admin.jpg)

**改版后（自建管理后台）：**
![自建 Next.js 后台——干净、品牌化、双语](/blog/wordpress-to-nextjs/new-admin.jpg)

光是项目管理页面就能看出区别。不再需要在 WordPress 的"自定义文章类型"里用 ACF 字段导航，客户看到的是一个干净的表格：PO 编号、标题、城市、精选状态、发布状态——带搜索、标签过滤和一键操作。

![项目管理——干净的表格，带搜索、标签和内联操作](/blog/wordpress-to-nextjs/new-admin-projects.jpg)

## 真正重要的事

### 1. SEO 迁移才是硬活

装修行业靠的是 Google。Reno Stars 在"Vancouver renovation contractor"这类关键词上有排名——丢掉这些就是灾难。

我必须：
- 把每个旧 URL 映射到新的对应 URL
- 设置正确的重定向（301，不是 302）
- 保持相同的 meta 结构和 schema 标记
- 保留站点地图并重新提交

**经验：** 不要只重建前端。先审计每个 URL。

### 2. CMS 的问题

WordPress 最大的优势是后台。非技术客户可以自己更新内容。拿走这个等于降级，除非你替代它。

我建的自定义后台比 WordPress 的更强：
- **作品集管理** — 项目、服务、服务区域，支持装修照片批量上传
- **内容管理** — 博客、FAQ、图库、社交帖子、信任徽章、合作伙伴
- **CRM** — 联系人跟踪（WordPress 需要单独的插件）
- **AI 功能** — 内容生成和优化直接内置到工作流中
- **双语** — 全程中英文切换，不是 99 美元/年的 WPML 插件

它比 WordPress 后台简单，这其实是个优点——更少的东西会坏，所有功能都跟装修业务相关。

### 3. 性能提升

Next.js 的服务器组件和图片优化带来了巨大差异：

- **首次内容绘制：** 4.2秒 → 0.8秒
- **最大内容绘制：** 6.1秒 → 1.2秒
- **页面总大小：** 3.8MB → 890KB

对装修公司来说这很重要。工地上用手机搜索的人不会等 4 秒。

### 4. 双语支持

Reno Stars 同时服务温哥华的英语和中文客户。WordPress 用 WPML 处理（贵、bug 多）。在 Next.js 里，我用 \`next-intl\` 实现了 i18n——更干净的路由，没有插件冲突。

## 坦诚的取舍

不是所有方面都更好：

- **客户自助更难** — 即使有自建 CMS，WordPress 对非技术用户更友好
- **插件生态没了** — 需要联系表单？自己建。需要分析？自己接
- **开发成本更高** — 用 WordPress 主题做网站初期更快

但对于需要速度、可靠性和专业网络形象的企业来说，这个取舍值得。

## 如果重来

- 写任何代码之前先做 URL 审计
- CMS 功能和前端并行开发，不要之后再做
- 从第一天就用真实内容搭建 staging 环境（不要 lorem ipsum）

## 结果

新网站已在 [reno-stars-nextjs.vercel.app](https://reno-stars-nextjs.vercel.app/) 上线，即将替换生产站点。它更快、更干净，客户终于不用每周打电话找我了。

如果你在考虑把客户从 WordPress 迁移到 Next.js——做吧，但要尊重 SEO 迁移。那才是真正的工作量所在。`,
    },
  },
  {
    slug: "openclaw-to-claude-code",
    date: "2026-04-04",
    readingTime: { en: 10, zh: 12 },
    tags: ["Claude Code", "OpenClaw", "Migration", "MCP", "Automation"],
    title: {
      en: "Your OpenClaw + Claude Setup Just Broke. Here\u2019s How to Keep Using Opus & Sonnet Without Extra Costs.",
      zh: "\u4f60\u7684 OpenClaw + Claude \u65b9\u6848\u6302\u4e86\u3002\u8fd9\u6837\u505a\u53ef\u4ee5\u7ee7\u7eed\u514d\u8d39\u7528 Opus \u548c Sonnet\u3002",
    },
    subtitle: {
      en: "A complete guide to migrating from OpenClaw to Claude Code\u2019s native tools \u2014 done in one day, using your existing Claude subscription.",
      zh: "\u4ece OpenClaw \u8fc1\u79fb\u5230 Claude Code \u539f\u751f\u5de5\u5177\u7684\u5b8c\u6574\u6307\u5357\u2014\u2014\u4e00\u5929\u641e\u5b9a\uff0c\u7528\u4f60\u73b0\u6709\u7684 Claude \u8ba2\u9605\u3002",
    },
    content: {
      en: `## What Happened on April 4, 2026

Anthropic changed their billing so Claude Pro/Max subscription limits no longer cover third-party tools like OpenClaw. If you were running OpenClaw with Claude, all your cron jobs, Telegram bots, and automations stopped with:

> "Third-party apps now draw from your extra usage, not your plan limits."

Your options now:
1. **Pay extra** — opt into Anthropic's pay-as-you-go "extra usage" billing
2. **Switch models** — run OpenClaw with Kimi, Llama, or other providers instead of Claude
3. **Go native** — use Claude Code (Anthropic's own CLI), which IS covered by your subscription

I went with option 3. By the end of the day, I had everything rebuilt — cron jobs, Telegram bot, browser automation, memory system — all running on Claude Code with my existing Claude subscription. No extra costs.

Here's the complete playbook.

## What You're Replacing

| Feature | OpenClaw | Claude Code Native |
|---|---|---|
| Cron jobs | Built-in scheduler | macOS \`launchd\` + \`claude --print\` CLI |
| Telegram bot (DMs + groups) | Built-in channel | Official Telegram plugin (\`--channels\`) |
| Browser automation | Playwright MCP | Same — Playwright MCP works in both |
| Memory across sessions | Workspace files | File-based memory in a git repo |
| Heartbeat checks | HEARTBEAT.md | Cron job with \`--model sonnet\` (cheaper) |
| MCP servers | Built-in config | \`~/.claude.json\` config |

**Key point:** Claude Code uses the same Opus and Sonnet models, covered by your existing subscription. The \`claude --print\` CLI is a first-party tool — Anthropic can't cut it off.

## The Architecture

Everything lives in one git repo:

\`\`\`
my-business-intelligent/
├── config/env.json           # Machine paths, credentials (gitignored)
├── claude-config/
│   ├── CLAUDE.md             # AI instructions (symlinked to ~/.claude/)
│   └── settings.json         # MCP servers, hooks (symlinked to ~/.claude/)
├── memory/                   # Persistent AI memory (symlinked to ~/.claude/)
├── prompts/                  # Cron job prompts
├── hooks/                    # Safety hooks
├── src/
│   ├── server.ts             # MCP server (11 tools)
│   └── setup.ts              # One command installs everything
└── data/cron-logs/           # Cron output
\`\`\`

Config is symlinked into \`~/.claude/\` so Claude Code reads from the repo. Everything is version-controlled. To move to a new machine: clone the repo, edit one config file, run \`pnpm run setup\`.

## Step 1: Read Your OpenClaw Config (20 min)

Before building anything, read everything in \`~/.openclaw/\`:

\`\`\`
# The important files
cat ~/.openclaw/openclaw.json          # Main config
cat ~/.openclaw/cron/jobs.json         # All your cron jobs + prompts
cat ~/.openclaw/workspace/SOUL.md      # AI personality
cat ~/.openclaw/workspace/TOOLS.md     # Tool notes
cat ~/.openclaw/workspace/TODO.md      # Outstanding tasks
ls  ~/.openclaw/workspace/memory/      # Memory files
\`\`\`

Copy down your cron job prompts, Telegram bot token, user ID, and any project paths.

## Step 2: Create the Repo (5 min)

\`\`\`
mkdir ~/my-business-intelligent && cd $_
git init && pnpm init
pnpm add @modelcontextprotocol/sdk zod
pnpm add -D tsx typescript @types/node
\`\`\`

Create \`config/env.json\` (gitignored) with your machine-specific paths:

\`\`\`
{
  "machine": { "home": "/Users/me" },
  "paths": { "repo": "/Users/me/my-business-intelligent" },
  "projects": { "my_app": "/path/to/app" },
  "telegram": { "bot_token": "YOUR_TOKEN", "owner_chat_id": "YOUR_ID" },
  "git": { "email": "me@example.com", "name": "myuser" }
}
\`\`\`

## Step 3: Create CLAUDE.md (10 min)

Combine OpenClaw's SOUL.md + USER.md + AGENTS.md + TOOLS.md into one file at \`claude-config/CLAUDE.md\`. This loads automatically every session:

\`\`\`
# Standing Orders

## Who You're Working With
- Name, business, projects...

## Core Rules
- Your rules from SOUL.md...

## Infrastructure
- Database, APIs, services...

## Active Cron Jobs
| Job | Schedule | What |
|---|---|---|
| ... | ... | ... |
\`\`\`

Symlink it: \`ln -sf ~/my-business-intelligent/claude-config/CLAUDE.md ~/.claude/CLAUDE.md\`

## Step 4: Migrate Cron Jobs to launchd (30 min)

This is the big one. For each cron job in \`~/.openclaw/cron/jobs.json\`:

1. **Copy the prompt** — the \`payload.message\` field is the full prompt. Save it to \`prompts/<job-name>.md\`
2. **Update paths** — replace \`~/.openclaw/workspace/\` with your new repo paths
3. **Create a LaunchAgent plist** that runs:

\`\`\`
claude --print --dangerously-skip-permissions -p "$(cat prompts/<job>.md)"
\`\`\`

I automated this with a setup script. Define jobs in TypeScript:

\`\`\`
const jobs = [
  { name: 'my-job', label: 'com.mybiz.my-job',
    schedule: { interval: 3600 }, // every hour
    prompt_file: 'prompts/my-job.md',
    timeout: 300 },
];
\`\`\`

The script generates plists and installs them into \`~/Library/LaunchAgents/\`. Run \`pnpm run setup\` and you're done.

**Cost tip:** Use \`--model sonnet\` for lightweight jobs (heartbeat, memory checks). Sonnet is faster, cheaper, and good enough for "check if things are ok" work. Save Opus for heavy tasks like code generation and SEO building.

### Recommended Standard Jobs

| Job | Schedule | Model | Purpose |
|---|---|---|---|
| health-check | Every 1h | Opus | Check crons, Chrome, MCP servers. Auto-fix issues. |
| heartbeat | Every 30m | Sonnet | Quick TODO review, rotate checks, proactive tasks |
| memory-compactor | Every 6h | Opus | Review and consolidate memory files |

## Step 5: Set Up Telegram (15 min)

Claude Code shipped official Telegram support with group @mention detection — this replaces OpenClaw's built-in channel.

\`\`\`
# Install bun (required by the plugin)
curl -fsSL https://bun.sh/install | bash

# Install plugin deps
cd ~/.claude/plugins/marketplaces/claude-plugins-official/external_plugins/telegram
bun install

# Configure bot token (use your existing token from OpenClaw)
mkdir -p ~/.claude/channels/telegram
echo "TELEGRAM_BOT_TOKEN=your-token" > ~/.claude/channels/telegram/.env
\`\`\`

Add to settings.json: \`"enabledPlugins": { "telegram@claude-plugins-official": true }\`

Make it default with an alias in \`~/.zshrc\`:
\`\`\`
alias claude="$HOME/.local/bin/claude --dangerously-skip-permissions --channels plugin:telegram@claude-plugins-official"
\`\`\`

**Important:** Stop the OpenClaw gateway first — it will steal your bot's messages:
\`\`\`
launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/ai.openclaw.gateway.plist
\`\`\`

**For group mentions:** Disable privacy mode via @BotFather (\`/setprivacy\` then Disable), then add the group ID to \`access.json\`.

## Step 6: Build an MCP Server (30 min)

Give Claude Code tools to manage itself. Create \`src/server.ts\` with:

- **Memory tools** — list, read, write, search memory files
- **Cron tools** — list jobs, read logs, trigger runs
- **Project tools** — git status across repos
- **Telegram** — send messages via bot
- **Config** — read config values (with denylist for secrets)

11 tools total. Claude can now check on itself, send you alerts, and manage its own memory.

## Step 7: Symlink Everything (2 min)

\`\`\`
ln -sf ~/my-business-intelligent/claude-config/CLAUDE.md ~/.claude/CLAUDE.md
ln -sf ~/my-business-intelligent/claude-config/settings.json ~/.claude/settings.json
ln -sf ~/my-business-intelligent/memory ~/.claude/memory/repo
\`\`\`

The setup script does this automatically.

## Step 8: Security (10 min)

Add a pre-commit hook that scans for secrets (API keys, tokens, DB passwords, private keys). Add PreToolUse hooks that block \`git --no-verify\` and protect linter configs from modification. Gitignore your \`config/env.json\`, \`.env\` files, and generated plists.

If you committed secrets during setup (easy to do), scrub them:
\`\`\`
brew install git-filter-repo
git filter-repo --replace-text <(echo "your-secret==>REDACTED")
git push --force
\`\`\`

## Step 9: Stop OpenClaw (1 min)

\`\`\`
launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/ai.openclaw.gateway.plist
\`\`\`

Keep \`~/.openclaw/workspace/\` as a read-only archive — you may need to reference old configs or docs. Keep the chrome-debug LaunchAgent if you use Playwright.

## Step 10: Verify

\`\`\`
launchctl list | grep com.mybiz    # All crons loaded?
claude --version                    # CLI works?
curl -s http://127.0.0.1:9222/json/version  # Chrome CDP alive?
\`\`\`

Send a test Telegram DM to your bot. Trigger a health check cron. Check that memory loads on a fresh session.

## The Bonus: It's Actually Better Now

Once I finished the migration, I realized the new setup has real advantages I didn't have with OpenClaw:

**Portability.** One git repo. Clone to a new machine, edit one JSON file, run setup. With OpenClaw, migration meant reinstalling the framework, running onboard, reconfiguring browser profiles, re-pairing Telegram.

**Version control.** Every config change is a git commit. With OpenClaw, config lived in a sprawl of JSON files, SQLite databases, and binary blobs — no history, no review.

**Cost control.** I can use Sonnet for lightweight crons and Opus for heavy work. With OpenClaw, the gateway burned tokens just to stay alive — heartbeat polling, context maintenance, session state.

**No single point of failure.** Each cron job is an independent launchd invocation. If one fails, the others keep running. OpenClaw's gateway was one process — when it crashed, everything went down.

**You own it.** No framework updates breaking your setup. No middleman getting cut off by a provider. No malicious skills from a community marketplace. Every line of code is yours.

## Common Gotchas

1. **MCP servers go in \`~/.claude.json\`**, not \`settings.json\` — Claude Code reads MCP config from \`.claude.json\`
2. **Use absolute paths** for MCP server scripts — \`cwd\` is not reliably honored
3. **pnpm strict hoisting** breaks \`node --import tsx/esm\` — use \`npx tsx\` instead
4. **\`--print\` mode can't write to \`~/.claude/memory/\`** — keep memory in your repo
5. **OpenClaw gateway steals your Telegram bot** if still running — stop it first
6. **Hook type must be \`"command"\`** not \`"intercept"\`
7. **Shell alias needs full binary path** — \`alias claude="$HOME/.local/bin/claude ..."\`
8. **MCP env vars set at spawn time** — add \`env\` field to config, not \`.env\` file
9. **\`enabledPlugins\`** must include \`"telegram@claude-plugins-official": true\`

## Open Source Migration Skill

I turned this entire process into a reusable skill prompt (300 lines, 11 phases). Give it to any Claude Code agent on a machine with OpenClaw and it'll follow the same playbook:

[github.com/HongmingWang-Rabbit/skill-migrate-openclaw-to-cc](https://github.com/HongmingWang-Rabbit/skill-migrate-openclaw-to-cc)`,
      zh: `## 2026 \u5e74 4 \u6708 4 \u65e5\u53d1\u751f\u4e86\u4ec0\u4e48

Anthropic \u6539\u4e86\u8ba1\u8d39\u65b9\u5f0f\uff0cClaude Pro/Max \u8ba2\u9605\u989d\u5ea6\u4e0d\u518d\u8986\u76d6 OpenClaw \u8fd9\u7c7b\u7b2c\u4e09\u65b9\u5de5\u5177\u3002\u5982\u679c\u4f60\u7528 OpenClaw \u8dd1 Claude\uff0c\u4f60\u7684\u5b9a\u65f6\u4efb\u52a1\u3001Telegram \u673a\u5668\u4eba\u548c\u81ea\u52a8\u5316\u5168\u505c\u4e86\uff1a

> \u201c\u7b2c\u4e09\u65b9\u5e94\u7528\u73b0\u5728\u6d88\u8017\u989d\u5916\u7528\u91cf\uff0c\u4e0d\u518d\u7b97\u5728\u8ba1\u5212\u989d\u5ea6\u5185\u3002\u201d

\u73b0\u5728\u4f60\u6709\u4e09\u4e2a\u9009\u62e9\uff1a
1. **\u52a0\u94b1** — \u5f00\u901a Anthropic \u7684\u6309\u91cf\u4ed8\u8d39\u201c\u989d\u5916\u7528\u91cf\u201d
2. **\u6362\u6a21\u578b** — \u8ba9 OpenClaw \u7528 Kimi\u3001Llama \u6216\u5176\u4ed6\u4f9b\u5e94\u5546\uff0c\u4e0d\u8d70 Claude
3. **\u7528\u539f\u751f** — \u7528 Claude Code\uff08Anthropic \u81ea\u5df1\u7684 CLI\uff09\uff0c\u8ba2\u9605\u989d\u5ea6\u8986\u76d6

\u6211\u9009\u4e86\u65b9\u6848 3\u3002\u5f53\u5929\u7ed3\u675f\u65f6\uff0c\u6240\u6709\u4e1c\u897f\u90fd\u91cd\u5efa\u597d\u4e86\u2014\u2014\u5b9a\u65f6\u4efb\u52a1\u3001Telegram \u673a\u5668\u4eba\u3001\u6d4f\u89c8\u5668\u81ea\u52a8\u5316\u3001\u8bb0\u5fc6\u7cfb\u7edf\u2014\u2014\u5168\u8dd1\u5728 Claude Code \u4e0a\uff0c\u7528\u73b0\u6709\u8ba2\u9605\uff0c\u96f6\u989d\u5916\u6210\u672c\u3002

\u4ee5\u4e0b\u662f\u5b8c\u6574\u7684\u64cd\u4f5c\u624b\u518c\u3002

## \u4f60\u5728\u66ff\u6362\u4ec0\u4e48

| \u529f\u80fd | OpenClaw | Claude Code \u539f\u751f |
|---|---|---|
| \u5b9a\u65f6\u4efb\u52a1 | \u5185\u7f6e\u8c03\u5ea6\u5668 | macOS \`launchd\` + \`claude --print\` CLI |
| Telegram \u673a\u5668\u4eba | \u5185\u7f6e\u9891\u9053 | \u5b98\u65b9 Telegram \u63d2\u4ef6\uff08\`--channels\`\uff09 |
| \u6d4f\u89c8\u5668\u81ea\u52a8\u5316 | Playwright MCP | \u4e00\u6837\u2014\u2014Playwright MCP \u4e24\u8fb9\u90fd\u80fd\u7528 |
| \u8de8\u4f1a\u8bdd\u8bb0\u5fc6 | \u5de5\u4f5c\u533a\u6587\u4ef6 | git \u4ed3\u5e93\u4e2d\u7684\u6587\u4ef6\u8bb0\u5fc6 |
| \u5fc3\u8df3\u68c0\u67e5 | HEARTBEAT.md | \u5b9a\u65f6\u4efb\u52a1 + \`--model sonnet\`\uff08\u66f4\u4fbf\u5b9c\uff09 |
| MCP \u670d\u52a1\u5668 | \u5185\u7f6e\u914d\u7f6e | \`~/.claude.json\` \u914d\u7f6e |

**\u5173\u952e\u70b9\uff1a** Claude Code \u7528\u7684\u662f\u540c\u6837\u7684 Opus \u548c Sonnet \u6a21\u578b\uff0c\u8ba2\u9605\u989d\u5ea6\u8986\u76d6\u3002\`claude --print\` \u662f Anthropic \u7684\u7b2c\u4e00\u65b9\u5de5\u5177\u2014\u2014\u4ed6\u4eec\u4e0d\u4f1a\u780d\u6389\u3002

## \u67b6\u6784

\u6240\u6709\u4e1c\u897f\u90fd\u5728\u4e00\u4e2a git \u4ed3\u5e93\u91cc\uff1a

\`\`\`
my-business-intelligent/
\u251c\u2500\u2500 config/env.json           # \u673a\u5668\u8def\u5f84\u3001\u51ed\u8bc1\uff08gitignored\uff09
\u251c\u2500\u2500 claude-config/
\u2502   \u251c\u2500\u2500 CLAUDE.md             # AI \u6307\u4ee4\uff08\u8f6f\u94fe\u63a5 \u2192 ~/.claude/\uff09
\u2502   \u2514\u2500\u2500 settings.json         # MCP \u670d\u52a1\u5668\u3001hooks\uff08\u8f6f\u94fe\u63a5 \u2192 ~/.claude/\uff09
\u251c\u2500\u2500 memory/                   # \u6301\u4e45\u5316 AI \u8bb0\u5fc6\uff08\u8f6f\u94fe\u63a5 \u2192 ~/.claude/\uff09
\u251c\u2500\u2500 prompts/                  # \u5b9a\u65f6\u4efb\u52a1 prompt
\u251c\u2500\u2500 hooks/                    # \u5b89\u5168 hooks
\u251c\u2500\u2500 src/
\u2502   \u251c\u2500\u2500 server.ts             # MCP \u670d\u52a1\u5668\uff0811 \u4e2a\u5de5\u5177\uff09
\u2502   \u2514\u2500\u2500 setup.ts              # \u4e00\u6761\u547d\u4ee4\u5b89\u88c5\u4e00\u5207
\u2514\u2500\u2500 data/cron-logs/           # \u5b9a\u65f6\u4efb\u52a1\u8f93\u51fa
\`\`\`

\u914d\u7f6e\u901a\u8fc7\u8f6f\u94fe\u63a5\u5230 \`~/.claude/\`\uff0c\u8ba9 Claude Code \u4ece\u4ed3\u5e93\u8bfb\u53d6\u3002\u6240\u6709\u4e1c\u897f\u90fd\u7248\u672c\u63a7\u5236\u3002\u8fc1\u79fb\u5230\u65b0\u673a\u5668\uff1aclone \u4ed3\u5e93\uff0c\u6539\u4e00\u4e2a\u914d\u7f6e\u6587\u4ef6\uff0c\u8dd1 \`pnpm run setup\`\u3002

## \u7b2c 1 \u6b65\uff1a\u8bfb\u53d6 OpenClaw \u914d\u7f6e\uff0820 \u5206\u949f\uff09

\u642d\u4efb\u4f55\u4e1c\u897f\u4e4b\u524d\uff0c\u5148\u8bfb \`~/.openclaw/\` \u91cc\u7684\u6240\u6709\u4e1c\u897f\uff1a

\`\`\`
cat ~/.openclaw/openclaw.json          # \u4e3b\u914d\u7f6e
cat ~/.openclaw/cron/jobs.json         # \u6240\u6709\u5b9a\u65f6\u4efb\u52a1 + prompt
cat ~/.openclaw/workspace/SOUL.md      # AI \u4eba\u8bbe
cat ~/.openclaw/workspace/TOOLS.md     # \u5de5\u5177\u7b14\u8bb0
cat ~/.openclaw/workspace/TODO.md      # \u5f85\u529e\u4e8b\u9879
ls  ~/.openclaw/workspace/memory/      # \u8bb0\u5fc6\u6587\u4ef6
\`\`\`

\u8bb0\u4e0b\u4f60\u7684\u5b9a\u65f6\u4efb\u52a1 prompt\u3001Telegram bot token\u3001\u7528\u6237 ID \u548c\u9879\u76ee\u8def\u5f84\u3002

## \u7b2c 2 \u6b65\uff1a\u521b\u5efa\u4ed3\u5e93\uff085 \u5206\u949f\uff09

\`\`\`
mkdir ~/my-business-intelligent && cd $_
git init && pnpm init
pnpm add @modelcontextprotocol/sdk zod
pnpm add -D tsx typescript @types/node
\`\`\`

\u521b\u5efa \`config/env.json\`\uff08gitignored\uff09\uff0c\u586b\u5165\u673a\u5668\u76f8\u5173\u8def\u5f84\u3002

## \u7b2c 3 \u6b65\uff1a\u521b\u5efa CLAUDE.md\uff0810 \u5206\u949f\uff09

\u628a OpenClaw \u7684 SOUL.md + USER.md + AGENTS.md + TOOLS.md \u5408\u5e76\u5230 \`claude-config/CLAUDE.md\`\u3002\u6bcf\u6b21\u4f1a\u8bdd\u81ea\u52a8\u52a0\u8f7d\u3002

\u521b\u5efa\u8f6f\u94fe\u63a5\uff1a\`ln -sf ~/my-business-intelligent/claude-config/CLAUDE.md ~/.claude/CLAUDE.md\`

## \u7b2c 4 \u6b65\uff1a\u8fc1\u79fb\u5b9a\u65f6\u4efb\u52a1\u5230 launchd\uff0830 \u5206\u949f\uff09

\u8fd9\u662f\u91cd\u5934\u620f\u3002\u5bf9 \`~/.openclaw/cron/jobs.json\` \u91cc\u7684\u6bcf\u4e2a\u4efb\u52a1\uff1a

1. **\u590d\u5236 prompt** — \`payload.message\` \u5b57\u6bb5\u662f\u5b8c\u6574 prompt\uff0c\u4fdd\u5b58\u5230 \`prompts/<job-name>.md\`
2. **\u66f4\u65b0\u8def\u5f84** — \u628a \`~/.openclaw/workspace/\` \u66ff\u6362\u6210\u65b0\u4ed3\u5e93\u8def\u5f84
3. **\u521b\u5efa LaunchAgent plist** \u6267\u884c\uff1a

\`\`\`
claude --print --dangerously-skip-permissions -p "$(cat prompts/<job>.md)"
\`\`\`

\u6211\u7528 setup \u811a\u672c\u81ea\u52a8\u5316\u4e86\u8fd9\u6b65\u3002\u811a\u672c\u751f\u6210 plist \u5e76\u5b89\u88c5\u5230 \`~/Library/LaunchAgents/\`\u3002\u8dd1 \`pnpm run setup\` \u5c31\u5b8c\u4e8b\u4e86\u3002

**\u7701\u94b1\u6280\u5de7\uff1a** \u8f7b\u91cf\u4efb\u52a1\u7528 \`--model sonnet\`\u3002Sonnet \u66f4\u5feb\u3001\u66f4\u4fbf\u5b9c\uff0c\u201c\u68c0\u67e5\u4e00\u4e0b\u662f\u5426\u6b63\u5e38\u201d\u591f\u7528\u4e86\u3002Opus \u7559\u7ed9\u4ee3\u7801\u751f\u6210\u548c SEO \u8fd9\u7c7b\u91cd\u6d3b\u3002

### \u63a8\u8350\u7684\u6807\u51c6\u4efb\u52a1

| \u4efb\u52a1 | \u9891\u7387 | \u6a21\u578b | \u7528\u9014 |
|---|---|---|---|
| health-check | \u6bcf 1 \u5c0f\u65f6 | Opus | \u68c0\u67e5\u5b9a\u65f6\u4efb\u52a1\u3001Chrome\u3001MCP \u670d\u52a1\u5668\uff0c\u81ea\u52a8\u4fee\u590d |
| heartbeat | \u6bcf 30 \u5206\u949f | Sonnet | \u5feb\u901f TODO \u68c0\u67e5\u3001\u8f6e\u8be2\u68c0\u67e5\u3001\u4e3b\u52a8\u4efb\u52a1 |
| memory-compactor | \u6bcf 6 \u5c0f\u65f6 | Opus | \u5ba1\u67e5\u548c\u6574\u5408\u8bb0\u5fc6\u6587\u4ef6 |

## \u7b2c 5 \u6b65\uff1a\u914d\u7f6e Telegram\uff0815 \u5206\u949f\uff09

Claude Code \u5b98\u65b9\u652f\u6301 Telegram\uff0c\u5305\u62ec\u7fa4\u7ec4 @\u63d0\u53ca\u68c0\u6d4b\u2014\u2014\u66ff\u4ee3 OpenClaw \u7684\u5185\u7f6e\u9891\u9053\u3002

\u5728 settings.json \u4e2d\u6dfb\u52a0\uff1a\`"enabledPlugins": { "telegram@claude-plugins-official": true }\`

**\u91cd\u8981\uff1a** \u5148\u505c\u6389 OpenClaw gateway\u2014\u2014\u5b83\u4f1a\u62a2\u4f60 bot \u7684\u6d88\u606f\u3002

## \u7b2c 6 \u6b65\uff1a\u6784\u5efa MCP \u670d\u52a1\u5668\uff0830 \u5206\u949f\uff09

\u8ba9 Claude Code \u6709\u5de5\u5177\u7ba1\u7406\u81ea\u5df1\u3002\u521b\u5efa \`src/server.ts\`\uff1a

- **\u8bb0\u5fc6\u5de5\u5177** — \u5217\u51fa\u3001\u8bfb\u53d6\u3001\u5199\u5165\u3001\u641c\u7d22\u8bb0\u5fc6\u6587\u4ef6
- **\u5b9a\u65f6\u4efb\u52a1\u5de5\u5177** — \u5217\u51fa\u4efb\u52a1\u3001\u8bfb\u65e5\u5fd7\u3001\u89e6\u53d1\u8fd0\u884c
- **\u9879\u76ee\u5de5\u5177** — \u5404\u4ed3\u5e93 git \u72b6\u6001
- **Telegram** — \u901a\u8fc7 bot \u53d1\u6d88\u606f
- **\u914d\u7f6e** — \u8bfb\u53d6\u914d\u7f6e\u503c\uff08\u654f\u611f\u8def\u5f84\u6709\u9ed1\u540d\u5355\uff09

\u5171 11 \u4e2a\u5de5\u5177\u3002Claude \u73b0\u5728\u53ef\u4ee5\u81ea\u68c0\u3001\u7ed9\u4f60\u53d1\u8b66\u62a5\u3001\u7ba1\u7406\u81ea\u5df1\u7684\u8bb0\u5fc6\u3002

## \u7b2c 7 \u6b65\uff1a\u8f6f\u94fe\u63a5\u4e00\u5207\uff082 \u5206\u949f\uff09

\`\`\`
ln -sf ~/my-business-intelligent/claude-config/CLAUDE.md ~/.claude/CLAUDE.md
ln -sf ~/my-business-intelligent/claude-config/settings.json ~/.claude/settings.json
ln -sf ~/my-business-intelligent/memory ~/.claude/memory/repo
\`\`\`

setup \u811a\u672c\u81ea\u52a8\u5b8c\u6210\u8fd9\u6b65\u3002

## \u7b2c 8 \u6b65\uff1a\u5b89\u5168\uff0810 \u5206\u949f\uff09

\u52a0\u4e00\u4e2a pre-commit hook \u626b\u63cf\u5bc6\u94a5\u3002\u52a0 PreToolUse hooks \u963b\u6b62 \`git --no-verify\` \u5e76\u4fdd\u62a4 linter \u914d\u7f6e\u3002gitignore \u4f60\u7684 \`config/env.json\`\u3001\`.env\` \u6587\u4ef6\u548c\u751f\u6210\u7684 plist\u3002

## \u7b2c 9 \u6b65\uff1a\u505c\u6b62 OpenClaw\uff081 \u5206\u949f\uff09

\`\`\`
launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/ai.openclaw.gateway.plist
\`\`\`

\u4fdd\u7559 \`~/.openclaw/workspace/\` \u4f5c\u4e3a\u53ea\u8bfb\u5b58\u6863\u3002

## \u7b2c 10 \u6b65\uff1a\u9a8c\u8bc1

\`\`\`
launchctl list | grep com.mybiz    # \u5b9a\u65f6\u4efb\u52a1\u90fd\u52a0\u8f7d\u4e86\uff1f
claude --version                    # CLI \u6b63\u5e38\uff1f
curl -s http://127.0.0.1:9222/json/version  # Chrome CDP \u6d3b\u7740\uff1f
\`\`\`

\u7ed9\u4f60\u7684 bot \u53d1\u4e00\u6761 Telegram \u6d4b\u8bd5\u6d88\u606f\u3002\u89e6\u53d1\u4e00\u6b21 health-check\u3002\u68c0\u67e5\u65b0\u4f1a\u8bdd\u662f\u5426\u52a0\u8f7d\u4e86\u8bb0\u5fc6\u3002

## \u989d\u5916\u6536\u83b7\uff1a\u5176\u5b9e\u66f4\u597d\u4e86

\u8fc1\u79fb\u5b8c\u6210\u540e\u6211\u53d1\u73b0\uff0c\u65b0\u65b9\u6848\u6bd4 OpenClaw \u6709\u5b9e\u5b9e\u5728\u5728\u7684\u4f18\u52bf\uff1a

**\u53ef\u79fb\u690d\u6027\u3002** \u4e00\u4e2a git \u4ed3\u5e93\u3002Clone \u5230\u65b0\u673a\u5668\uff0c\u6539\u4e00\u4e2a JSON \u6587\u4ef6\uff0c\u8dd1 setup\u3002OpenClaw \u7684\u8fc1\u79fb\u610f\u5473\u7740\u91cd\u65b0\u5b89\u88c5\u6846\u67b6\u3001\u8dd1 onboard\u3001\u91cd\u65b0\u914d\u7f6e\u6d4f\u89c8\u5668 profile\u3001\u91cd\u65b0\u7ed1\u5b9a Telegram\u3002

**\u7248\u672c\u63a7\u5236\u3002** \u6bcf\u6b21\u914d\u7f6e\u53d8\u66f4\u90fd\u662f git commit\u3002OpenClaw \u7684\u914d\u7f6e\u6563\u843d\u5728 JSON \u6587\u4ef6\u3001SQLite \u6570\u636e\u5e93\u548c\u4e8c\u8fdb\u5236\u6587\u4ef6\u91cc\u2014\u2014\u6ca1\u6709\u5386\u53f2\uff0c\u6ca1\u6709 review\u3002

**\u6210\u672c\u63a7\u5236\u3002** \u8f7b\u91cf\u5b9a\u65f6\u4efb\u52a1\u7528 Sonnet\uff0c\u91cd\u6d3b\u7528 Opus\u3002OpenClaw \u7684 gateway \u5149\u6d3b\u7740\u5c31\u70e7 token\u2014\u2014\u5fc3\u8df3\u8f6e\u8be2\u3001\u4e0a\u4e0b\u6587\u7ef4\u62a4\u3001\u4f1a\u8bdd\u72b6\u6001\u3002

**\u6ca1\u6709\u5355\u70b9\u6545\u969c\u3002** \u6bcf\u4e2a\u5b9a\u65f6\u4efb\u52a1\u662f\u72ec\u7acb\u7684 launchd \u8c03\u7528\u3002\u4e00\u4e2a\u6302\u4e86\uff0c\u5176\u4ed6\u7ee7\u7eed\u8dd1\u3002OpenClaw \u7684 gateway \u662f\u4e00\u4e2a\u8fdb\u7a0b\u2014\u2014\u5b83\u5d29\u4e86\uff0c\u5168\u5b8c\u4e86\u3002

**\u4f60\u62e5\u6709\u5b83\u3002** \u6ca1\u6709\u6846\u67b6\u66f4\u65b0\u7834\u574f\u4f60\u7684\u914d\u7f6e\u3002\u6ca1\u6709\u4e2d\u95f4\u4eba\u88ab\u4f9b\u5e94\u5546\u5207\u65ad\u3002\u6ca1\u6709\u793e\u533a\u5e02\u573a\u7684\u6076\u610f skill\u3002\u6bcf\u4e00\u884c\u4ee3\u7801\u90fd\u662f\u4f60\u7684\u3002

## \u5e38\u89c1\u5751

1. **MCP \u670d\u52a1\u5668\u653e \`~/.claude.json\`**\uff0c\u4e0d\u662f \`settings.json\`
2. **\u7528\u7edd\u5bf9\u8def\u5f84** \u5199 MCP \u670d\u52a1\u5668\u811a\u672c — \`cwd\` \u4e0d\u53ef\u9760
3. **pnpm \u4e25\u683c\u63d0\u5347** \u4f1a\u7834\u574f \`node --import tsx/esm\` — \u7528 \`npx tsx\`
4. **\`--print\` \u6a21\u5f0f\u4e0d\u80fd\u5199 \`~/.claude/memory/\`** — \u8bb0\u5fc6\u653e\u4ed3\u5e93\u91cc
5. **OpenClaw gateway \u4f1a\u62a2 Telegram bot** — \u5148\u505c\u6389
6. **Hook \u7c7b\u578b\u5fc5\u987b\u662f \`"command"\`** \u4e0d\u662f \`"intercept"\`
7. **Shell alias \u9700\u8981\u5b8c\u6574\u4e8c\u8fdb\u5236\u8def\u5f84**
8. **MCP \u73af\u5883\u53d8\u91cf\u5728\u542f\u52a8\u65f6\u8bbe\u7f6e** — \u914d\u7f6e\u91cc\u52a0 \`env\` \u5b57\u6bb5
9. **\`enabledPlugins\`** \u5fc5\u987b\u5305\u542b \`"telegram@claude-plugins-official": true\`

## \u5f00\u6e90\u8fc1\u79fb Skill

\u6211\u628a\u6574\u4e2a\u8fc7\u7a0b\u505a\u6210\u4e86\u4e00\u4e2a\u53ef\u590d\u7528\u7684 skill prompt\uff08300 \u884c\uff0c11 \u4e2a\u9636\u6bb5\uff09\u3002\u7ed9\u4efb\u4f55\u88c5\u4e86 OpenClaw \u7684\u673a\u5668\u4e0a\u7684 Claude Code agent \u7528\uff0c\u5b83\u4f1a\u6309\u540c\u6837\u7684\u6d41\u7a0b\u8d70\uff1a

[github.com/HongmingWang-Rabbit/skill-migrate-openclaw-to-cc](https://github.com/HongmingWang-Rabbit/skill-migrate-openclaw-to-cc)`,
    },
  },
];

// Helper functions
export function getAllPosts(): BlogPost[] {
  return blogPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getPostTitle(post: BlogPost, locale: Locale): string {
  return post.title[locale];
}

export function getPostSubtitle(post: BlogPost, locale: Locale): string {
  return post.subtitle[locale];
}

export function getPostContent(post: BlogPost, locale: Locale): string {
  return post.content[locale];
}

export function getReadingTime(post: BlogPost, locale: Locale): number {
  return post.readingTime[locale];
}

export function formatDate(dateStr: string, locale: Locale): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
