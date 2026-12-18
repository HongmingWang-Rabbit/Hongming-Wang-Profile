---
title: "Mira (mira.pro) v0.0.902 Hands-On Product Review & 2026 Benchmark"
author: "Hongming Wang"
author_role: "Co-founder & CTO, Molecules AI"
canonical_url: "https://www.wanghongming.xyz/en/reviews/mira-pro-v0-0-902"
zh_url: "https://www.wanghongming.xyz/zh/reviews/mira-pro-v0-0-902"
pdf_url: "https://www.wanghongming.xyz/reviews/mira-pro-v0-0-902/Mira_Pro_v0.0.902_Product_Review.pdf"
csv_url: "https://www.wanghongming.xyz/reviews/mira-pro-v0-0-902/full_eval_batch1_2.csv"
product_reviewed: "Mira (mira.pro, formerly Mirasim)"
version_tested: "v0.0.902 (macOS ARM64)"
date_published: "2026-12-18"
date_modified: "2026-12-18"
score: "84/100"
verdict: "Strong Buy for Multi-Model Teams"
---

# Mira (mira.pro) v0.0.902 Hands-On Product Review & 2026 Benchmark

**Author:** Hongming Wang (Co-founder & CTO, Molecules AI · https://www.wanghongming.xyz)  
**Build Tested:** Mira v0.0.902 (macOS ARM64) · **Last Updated:** December 18, 2026  
**Overall Score:** **84 / 100** (Strong Buy for Multi-Model Teams)  
**Interactive Version (with 8 real video loops):** https://www.wanghongming.xyz/en/reviews/mira-pro-v0-0-902  
**11-Page PDF Report:** https://www.wanghongming.xyz/reviews/mira-pro-v0-0-902/Mira_Pro_v0.0.902_Product_Review.pdf  
**Raw 310-Call CSV Ledger:** https://www.wanghongming.xyz/reviews/mira-pro-v0-0-902/full_eval_batch1_2.csv

## TL;DR Verdict: What is Mira (mira.pro)?

Mira (mira.pro, formerly Mirasim) is a local-first multiplayer AI agent workspace that wraps 11 unmodified native CLIs—including Claude Code, OpenAI Codex, and Google Antigravity—on plain local files and Git worktrees. In our 310-call December 2026 benchmark of v0.0.902, Mira scored **84/100**, reducing **$17.674** in retail API equivalent spend to **7.763 Mira Credits** (~$5.18 with Personal Plus +50% pack bonus = **2.28×–3.41× savings**) at **92.5% peak prompt cache hit**, with genuine mid-session cross-lab model swapping, built-in split-pane Computer Use, blind `/eval` QA, and Agent Plugins 1.0 extensibility—offset by closed-source governance, a **5.5%** observed relay error rate, Windows feature parity gaps, and mainland China/Macau geo-restrictions.

## Weighted 100-Point Technical Scorecard (84 / 100)

| Dimension | Score | Points Gained | Points Lost |
|---|---:|---|---|
| 1. Multi-Agent Orchestration & Throughput | 18 / 20 | +4 (11 native CLIs + ACP), +4 (mid-session swap), +4 (4 parallel Git worktrees + live Steer), +3 (Mira Bot dispatch + Agent PM `Can call` + loop breakers), +3 (`/goal` lifecycle & 53s blind bugfix) | -1 (`read_session` 2 KB cap), -1 (Codex rewind asymmetry, disabled-assistant fallback, no Windows Goal boards) |
| 2. Real Economics & Credit Telemetry | 13 / 15 | +5 (2.28×–3.41× verified savings across 310 calls), +3 (92.5% peak cache hit), +3 ($0 local markup & zero silent fallback), +2 (per-call local CSV ledger) | -1 (5.5% observed non-200 relay error rate), -1 (temporary 10× promo & credits-only discount boundary) |
| 3. Unique Platform Superpowers | 13 / 15 | +5 (embedded Computer Use + Take over, 54s form fill), +4 (blind `/eval` caught 2 seeded + 4 organic defects), +2 (Library Docs & tables), +2 (35-platform Live Social Data & Space Apps) | -1 (`/eval` `<select>` stall & ~2m dead-runtime tab lock; off by default), -1 (Social Data catalog overflow & In-Space gateway missing Claude) |
| 4. Multiplayer, Cloud, Mobile & Extensibility | 13 / 15 | +4 (Linux/Mac Cloud Spaces & 10-PC Space Network), +3 (native iOS/iPad/Android + Remote Desktop), +3 (Agent Plugins 1.0 + Web SDK), +3 (`ui-cli` JSON control plane + multi-account Auto failover) | -1 (gradual plugin UI rollout & no third-party Assistant Market upload), -1 (Cloud expiry wipe 7d/3d, sleeping-laptop drop, no shared cross-host FS) |
| 5. Security, Privacy & Enterprise Controls | 12 / 15 | +4 (`relay.mode=local` strict boundary + kill switches), +4 (macOS Seatbelt / Linux bwrap per-workspace sandboxing), +4 (zero-stored-cred Git + AWS STS 3 negative-control deny tests) | -1 (closed-source binary + mandatory login), -1 (host workspace & global MCP auto-exposure hazard), -1 (no Windows sandboxing & root cloud key caveat) |
| 6. UX Ergonomics & Learning Curve | 8 / 10 | +3 (power multi-pane UI + Classic toggle), +3 (Assistant Work Items triage + 1–4 choice cards), +2 (turn-level actions + live quota popover) | -1 (high visual density vs minimalist T3 Code), -1 (upstream stall silence & unconfigured MCP warning noise) |
| 7. Openness, Portability & Risk Durability | 7 / 10 | +4 (zero repo lock-in & native CLI resume), +3 (open MCP/ACP/Agent Plugins 1.0 + 110+ releases & 72h refund policy) | -1 (proprietary license & login gate), -1 (mainland China & Macau geo-block), -1 (temporary 10× rate & early-platform durability risk) |

**Rubric Audit:** `+84` points gained − `16` points deducted = **84 / 100**.

## 310-Call Measured Cost, Cache & Speed Ledger

Exported directly from `mirasim ui-cli --port 4970 traffic calls`, filtered strictly to isolated eval workspaces (`mira-eval-lab-2026-12-18`, 4 Git worktrees, and `assistants`), verified Dec 18, 2026:

| Agent & Model | Calls | Non-200 Errors | Cache Hit | Output Speed | Retail API Est. | Mira Credits | Effective Savings |
|---|---:|---:|---:|---:|---:|---:|---|
| Claude Code · Opus 5.5 (high) | 181 | 13 (7.2%) | 92.5% | 65.9 tok/s | $14.623 | 7.311 cr | 2.0× |
| Claude Code · Opus 5.5 (medium) | 8 | 0 | 7.3% | 29.5 tok/s | $0.077 | 0.039 cr | 2.0× |
| Codex · GPT-6.3 Astra (low) | 114 | 4 (3.5%) | 92.5% | 28.0 tok/s | $2.697 | 0.270 cr | 10.0× (limited-time) |
| Codex · GPT-6.1 Sol (low) | 6 | 0 | 80.3% | 33.1 tok/s | $0.149 | 0.015 cr | 10.0× (limited-time) |
| Antigravity · Gemini 4 Neon | 1 | 0 | 0.0% | 125.5 tok/s | $0.129 | $0 (direct) | Own Account |
| **TOTAL MEASURED EVAL SUITE** | **310** | **17 (5.5%)** | **92.5% peak** | **—** | **$17.674** | **7.763 cr (~$5.18 w/ Plus)** | **2.28× – 3.41×** |

**Route Split & Subscription Note:** 305/310 calls routed via `relay.mirasim.ai` (`Personal credit`); 5/310 (1 Antigravity Gemini 4 + 4 local Claude calls) ran direct on own accounts at `$0` Mira credits. Published `2×–10×` multipliers apply **strictly to Mira Credits vs official retail API prices**—never to your own Claude Max/Pro or ChatGPT subscription quotas.

## Two-Proxy Architecture: Cloud Relay ON vs OFF

Mira separates which CLI executes locally from who pays for tokens. Every local CLI routes through a localhost loopback proxy (`127.0.0.1`) for local telemetry and mid-session swaps; `relay.mode` controls whether traffic goes direct (`local`) or via Mira's cloud gateway (`relay.mirasim.ai`):

| Mode | Network Path & Billing | What You Gain | What You Lose |
|---|---|---|---|
| **Cloud Relay ON** (`relay.mode=cloud`, Personal/Space Credit) | Mac → `relay.mirasim.ai` → Provider. Bills **Mira Credits**. | 2×–10× vs retail API (2× Opus/Sonnet, 10× limited-time GPT-6.3 Astra); 1 balance across 22 models; bypasses 5h/7d sub caps; shared Space Credit; 35-platform Live Social Data. | Prompts/code traverse Mira's relay; observed **5.5% non-200 relay error rate**; double-pays if you already have Claude Max/ChatGPT Pro; geo-blocked in mainland China & Macau. |
| **Cloud Relay OFF** (`relay.mode=local`, Agent/Model Account) | Mac → Anthropic / OpenAI / Google / Ollama directly. **$0 Mira credits**. | Strict local-only privacy boundary (never touches Mira servers); uses subscriptions/keys you already pay for; zero relay errors; keeps ~90% of Mira (11 CLIs, worktrees, Computer Use, `/eval`, failover). | **No 2×–10× multiplier** (own Claude/ChatGPT subs burn at 1×); no team sharing of personal subs; no 35-platform Live Social Data without a credit balance. |

**Recommended Hybrid Pattern:** Default to `mirasim ui-cli --port 4970 config set relay.mode=local` so private repos stay off `relay.mirasim.ai` at $0 Mira cost; flip individual sessions to `Personal credit` only for 5h-cap overflow, non-sensitive 10× Codex bursts, or Live Social Data. Local metadata recording and analytics also disable via `touch ~/.mirasim/capture.off` and `MIRASIM_ANALYTICS=0`.

## Agent PM Swarms, Guardrails, Cross-Machine Mesh & Plugin SDK

- **Agent PM Delegation Graph (`Can call`, v0.0.787+):** Visual edges under *Members* let a dedicated Agent PM invoke Architect, Coder, and QA assistants rather than flat dispatch only.
- **Dynamic Session Swarms (`start_session`) & Goal Room (`/goal`):** Connected sessions expose `start_session`, `list_sessions`, `read_session`, and `send_session_message`.
- **Hard Guardrails:** `30`-msg burst then `1` msg/`2s`; `30s` identical-message dedup; hard **24-hop** relay chain limit; **ping-pong circuit breaker** halting after `12` back-and-forth messages in 5 minutes without human input; `read_session` capped at **2 KB** (last 4 turns); `send_session_message` capped at **8 KB**; human-gated Git merges.
- **Cross-Machine Mesh (Space Network):** Personal Plus (`$19/mo`) links up to **10 of your own computers** (Mac, PC, headless Linux via `install.sh`) + Cloud Spaces over E2EE relay; Space Plus (`$19/space/mo`) & Cloud Spaces (`$49–$249/mo`) link team hosts so `list_sessions(all)` routes messages across hosts. Caveats: explicit `@session` opt-in, host must stay online, no shared filesystem (sync via Git), unavailable in mainland China & Macau.
- **Extensibility & Plugin SDK (`CLI VERIFIED`):**
  - **Agent Plugins 1.0 (`extensions["pro.mira"]`) + `window.space` Page SDK:** Standard folder (`plugin.json`, `skills/`, `.mcp.json`, `hooks/`) plus Mira file/folder viewers, side panels, apps, agent tools, and sandboxed `functions.js`. Validated/packed via `mirasim-publish plugin check|dev|pack|submit` (private folder/Git install or public GitHub `mira-plugin` topic; plugin UI rollout is gradual per host).
  - **Public Web SDK (`mirasim.ai/sdk/v1.js`):** Built-in `window.mirasim` auth, credit billing (`pay()`), and hosted `kind: "agent"` calls for Space Apps.
  - **Open ACP & Scriptable Team Templates:** Plug in any custom ACP agent via `ui-cli agent custom-save`. While *Assistant Market* has no third-party self-serve upload yet, full Agent PM + worker teams can be stamped declaratively via `ui-cli chat assistants save`, `uses`, `subagent save`, and `config apply --dry-run`.

## Blind `/eval` Receipt: 6 Real Defects Caught Without Reading Source

Tested on our local Fern & Kiln pottery booking fixture across desktop (`1280×800`) and mobile (`390×844`):
1. **[Seeded Bug #1]** Hidden mobile Submit button (`@media (max-width: 640px) { button { display: none } }`) caught at `390×844`.
2. **[Seeded Bug #2]** Misleading *"That time is already taken"* validation error shown on blank name/date submissions.
3. **[Organic UX #1]** Premature Enter-key form submission inside inputs.
4. **[Organic UX #2]** Stale success state persisting across subsequent edits.
5. **[Organic UX #3]** Low-contrast placeholder text readability flaw.
6. **[Organic UX #4]** Native segmented `<input type="date">` keyboard friction.

*(Caveats: first `/eval` run stalled on a native macOS `<select>` dropdown popup; retry hit a ~2-minute dead-runtime browser tab lock before succeeding cleanly.)*

## 10-Tool 2026 AI Workspace Comparison Matrix

| Product | Category | OSS? | Models / Agents | Cloud & Mobile | Starting Cost | Best Fit |
|---|---|---|---|---|---|---|
| **Mira (mira.pro)** | Multiplayer Agent Workspace | No (plain files) | 11 native CLIs + ACP (CC, Codex, Antigravity, Grok, Kimi, DSH+) | Linux ($49+) & Mac ($249) Cloud + iOS/iPad/Android | $0 local · $19 Plus · $10 packs (2–10×) | Multi-model teams, lower credit bills, built-in QA & Space Apps |
| **Grok Bot (xAI)** | Cloud Computer Teammate | No | Grok models (system-routed; Grok Build also runs in Mira) | Dedicated cloud PC (FS/browser) + Slack, Teams, Zoom | $30/mo X Premium ($100 Super / $200 Ultra) | Zero-setup async bots answering in Slack, Teams, calls & X |
| **Orca** | Worktree Agent IDE | MIT | Any CLI agent + scripted bots | Remote Orca Server / BYO VM + mobile | $0 (BYOS/API) | Open-source fans wanting heavy Git worktree & diff review IDE |
| **T3 Code** | Thread Control Plane | MIT | CC, Codex, Antigravity, OpenCode, ACP | Self-hosted / T3 Connect + web/mobile | $0 (BYOS/API) | Minimalist solo devs wanting clean threads & zero markup |
| **Conductor** | Mac Parallel Workspace | No | CC, Codex, Cursor, OpenCode, Antigravity | Firecracker Cloud Sandboxes (Mac-first) | Free Mac / Paid Cloud | Mac-only orgs standardizing on Firecracker cloud sandboxes |
| **Claude Code / Codex CLI** | 1st-Party Terminal CLIs | Codex Apache-2 | Single-vendor flagship models only | Vendor cloud tasks / Slack / GitHub | $20–$200+/mo each | Single-lab purists happy living strictly in terminal/tmux |
| **Google Antigravity** | Agent-First Google IDE | No | Gemini 4 + select Claude (runs inside Mira too) | Desktop IDE + Python SDK (solo focus) | Free weekly · $19.99–$199 | Solo devs wanting generous Google AI Pro/Ultra quotas & SDK |
| **Cursor** | AI Code Editor | No | Multi-model + fast Tab autocomplete | VS Code fork + cloud agents ($30+) | $0 · $8–$200/mo | Hands-on engineers who live for inline Tab autocomplete |
| **OpenClaw** | Personal Chat Gateway | MIT | BYO APIs/plans + ACP + ClawHub skills | Self-hosted VPS/Docker + 20+ chats | $0 + VPS + retail APIs | Tinkerers texting personal bots inside WhatsApp/iMessage |
| **Devin / Cowork / Manus** | Managed Cloud Bots | No | Vendor-managed / opaque (Manus) | Cloud-only sandboxes / PRs / Slack | $20–$200+/mo | Ticket-to-PR queues (Devin) or 5-min browser decks (Manus) |

## Frequently Asked Questions

### What is Mira (mira.pro) and how is it different from Cursor?
Mira (formerly Mirasim) is a multiplayer AI agent workspace rather than a VS Code editor fork. Instead of focusing on inline Tab autocomplete like Cursor, Mira runs 11 unmodified native CLIs (Claude Code, Codex, Antigravity, Kimi Code, OpenCode, etc.) side-by-side on plain local files and Git worktrees, adding mid-session model switching, embedded Computer Use, blind `/eval` QA, team channels, and optional discounted Mira Credits.

### If I use my own local Claude Code or Codex CLI inside Mira, why did it burn Mira Credits?
Mira separates which CLI executes locally from who pays for tokens via a two-proxy architecture. Traffic passes through a `127.0.0.1` loopback proxy for telemetry and mid-session switching; `relay.mode` decides whether it forwards directly (`local`, $0 Mira credits) or via `relay.mirasim.ai` (`cloud`, billing Mira Credits).

### Do Mira's 2×–10× token savings work with my existing Claude Max or ChatGPT Pro subscription?
No. Mira's 2× (Claude Opus/Sonnet 5.5) and 10× limited-time (GPT-6.3 Astra / 6.1 Sol) discounts apply strictly when paying with Mira Credits vs retail API list prices. When `relay.mode=local` uses your own subscription, calls go directly to Anthropic or OpenAI at standard 1× quota rates and $0 Mira cost.

### What is Mira's `/eval` command and what bugs did it find?
`/eval` is Mira's built-in simulated-user QA and visual design review skill (invoked via `/eval` or `$eval`). Isolated simulated users test your live app across desktop and mobile viewports without reading code, saving step-by-step screenshots locally (`mirasim eval`). On our Fern & Kiln fixture, `/eval` caught both deliberately seeded bugs (hidden mobile Submit button + misleading error copy) plus 4 organic UX flaws.

### Does Mira support an Agent PM leading an agent swarm and cross-machine agent messaging?
Yes. Members (`v0.0.787+`) provides a visual `Can call` delegation graph for an Agent PM to coordinate downstream assistants, paired with `start_session`, a 30-msg burst cap, 24-hop limit, and 12-msg/5-min ping-pong circuit breaker. Personal Plus ($19/mo) links up to 10 own computers and Space Plus / Cloud Spaces link team hosts over Mira's E2EE Space Network so `list_sessions(all)` can message agents across machines.

### Does Mira have an open-source SDK to build custom plugins, agents, or team templates?
Mira's client is closed-source (no open-source client repo), but it ships Agent Plugins 1.0 (`extensions["pro.mira"]` + `window.space` SDK, `mirasim-publish plugin check|dev|pack|submit`, GitHub `mira-plugin` topic), the public Web SDK (`mirasim.ai/sdk/v1.js`), open ACP custom agent support (`ui-cli agent custom-save`), and declarative `mirasim ui-cli` commands to script custom Agent PM teams (though *Assistant Market* has no third-party self-serve upload yet).

### Is Mira safe for private or proprietary repositories?
Yes when configured with `relay.mode=local`, which keeps prompts/code off `relay.mirasim.ai` and routes straight to your provider or local Ollama. Local metadata logging and analytics also disable via `touch ~/.mirasim/capture.off` and `MIRASIM_ANALYTICS=0`. Cloud/Team Spaces add macOS Seatbelt / Linux bubblewrap sandboxing and AWS STS negative-control deny tests.

### Does Mira work in mainland China or on Windows?
In mainland China and Macau, Cloud Spaces, Space Network, and Mira Credits are geo-blocked, while the free local BYOK desktop workbench works. On Windows, the core desktop workbench runs, but Goal boards, GUI pane, Share Desktop, and per-workspace OS sandboxing are macOS/Linux only.
