# 03 · Findings（跳步坞 1 · Findings）

## 1. 阶段目的

演示对象 Kevin 是 MoeGo 的重度用户，自己已经搭了 11 个 workflow。这一屏回答他的核心问题“你和我已有的 workflow 有什么不同”：一张交接表，每行是一项每日任务，从左到右是“你的 workflow 做到哪 → 断在哪 → 我接什么”。

## 2. 进入与离开

- 进入：扫描结束自动进入；跳步坞第 2 个点；`?step=1`。
- 离开：点 `Set up Autopilot →`。Findings 整块上移淡出（220ms），Set up 页的标题、头部条、五张卡依次入场，总长约 0.9 秒（见 `04`）。

## 3. 屏幕内容

单栏卡片（最宽 860px），无左侧导航，无聊天栏。顶栏状态 `Ready to set up`。从上到下：

1. 吉祥物 + 标题 + 副标题。
2. 交接表（这一屏唯一的框；外层没有卡片边框和白底，标题、表格、页脚直接放在页面上）：表头一行 + 五行任务 + 最后一行“不碰的 workflow”。四列：
   - **Every day**：任务识别色图标 + 短名。白底。
   - **Your workflow**：他对应的 workflow 名字 + 一句它做什么。浅灰底。Recurring 一行只写 `No workflow yet`。
   - **Where it stops**：一个缺口数字 + 小字。两侧虚线。
   - **I pick up**：agent 接着做什么，一句。浅橙底贯穿整列（颜色规则的例外，见 `产品文档.md` 第 3 节）。
3. 底部：一行小字 + 主按钮。

进场动效（只播一次）：各行自上而下依次淡入，数字从 0 滚动；之后主按钮脉冲一次。1280×800 下一屏放得下。760px 以下四列叠成一列，表头隐藏。

## 4. 文案原文

- 标题：Your workflows run. Here’s where I pick up.
- 副标题：I read your clients, calendar and all 11 workflows. Click any row to see how it works.
- 表头：Every day · Your workflow · Where it stops · I pick up

| Every day | Your workflow | Where it stops | I pick up |
|---|---|---|---|
| New leads | Abandoned Booking · Sends a message, then stops | 42 · leads nobody followed up | I keep talking until they book. Nights and Sundays too. |
| Reviews | Post first visit · First visit only | 0 · asked since June | I ask after every visit. |
| Rebooking | Rebook reminder · Texts clients when they’re due | 184 · clients it can’t text | I list them for you, and book everyone who replies. |
| Win-back | Lapsed Clients · Same message to everyone | 83 · still nothing booked | 11 lost their groomer, Jason. I introduce a new one. |
| Recurring schedule | No workflow yet | 172 · regulars, no standing slot | I invite them after their third visit. |

- 表格末行：**5 workflows I leave alone:** your vaccine reminders and Coat Care intake forms.
- 底部：**Your workflows stay as they are.** Nothing is sent until you turn it on. · **Set up Autopilot →**

流程图浮窗（点任意一行）：流程名、一句话目的、横排 4–5 张步骤卡（图标 + 步骤名 + 说明；这里没有人数，图标都是灰的）。五个都已打开核对：

- New lead follow-up — Get every prospect to a first appointment：Trigger（New lead）→ Step 1（Same day · within 5 min · Call）→ Day 7（No reply, no booking · Text）→ Day 30（Still no reply · Email）→ Dormant（Holidays and events only）
- Post-visit review — Ask for a rating after every visit：Trigger（Visit checked out · ~55 a week）→ Step 1（2 hours later · Text）→ Rated（4–5 stars · link to your Google review page）→ Day 3（No rating · one reminder）→ Done（Low scores go to your office the same day）
- Due-for-groom rebooking — When a dog is due, someone invites them back：Trigger（Due date, no future booking · 87 overdue）→ Step 1（Due date · Text with 2–3 openings）→ Day 7（No reply · Text, new angle）→ Day 30（Still no reply · Email）→ Dormant（Holidays and events only）
- Win back lapsed clients — Call clients who haven’t booked in 60–365 days：Trigger（60 days without a booking · skips “No show” · 83 waiting）→ Step 1（Up to 10 a day · Call）→ Same day（No answer · Voicemail + text）→ Booked（Straight into the calendar）→ Done（Booked or opted out）
- Recurring schedule invite — Invite regulars to a standing 4-week slot：Trigger（3rd visit, no recurring schedule · 6 ready to invite）→ Day 3（After the visit · Text）→ Day 14（No reply · one reminder）→ Done（Joined or no response）

## 5. 交互

| 操作 | 结果 |
|---|---|
| 点五行中任一行 | 打开只读流程图浮窗；✕、点外面、Esc 关闭 |
| 点 Set up Autopilot → | 过渡动效后进入 Set up（Dashboard 页），显示导航 |

## 6. 数据与假设

真实（KLOS 数仓，截至 2026-12-13）：11 个 workflow、其中 5 个（疫苗 2 个、Intake 表 3 个）与五项任务无重叠；42 条网站线索没有员工发过短信；184 位客户因未同意营销短信收不到 Rebook 提醒短信（2026-07-21 到 12-12，共 410 条没发出）；83 位流失客，其中 11 位的常用美容师 Jason 已离职；172 位常客没上循环预约；Review Booster 2026-06-09 之后无记录（表里的 `0 asked since June`）。

从 workflow 名字推断、没看过实际内容的三句：`Sends a message, then stops`（WF01）、`Same message to everyone`（WF06）、`First visit only`（WF04）。给 Kevin 看之前要在他账号里核实。

没有产品依据的三句：`Your workflows stay as they are`（并存、去重还是关掉未定）、`I list them for you`（对 184 位只承诺列出来，能否触达未定）、`I introduce a new one`（按原美容师区分话术，流程图和后面几屏里都没有这个行为）。

Recurring 浮窗里的 6 ready to invite 是虚构的。

## 7. 对应代码位置

- `renderFindRow()` 4072、`runCountUps()` 4085、`renderFindings()` 4107
- 每行文案在 `FLOWS[*].find.hand`（name / wf / does / gap / gapLabel / me）；数字在 `N`（1412 起：`workflows`、`workflowsLeftAlone`、`rebookNoConsent`、`lapsedLostGroomer`）
- CSS `.ho-*`（439 起）；旧的 `.fd-card`、`.fd-how` 样式还在文件里，Findings 已不再使用
- 浮窗 `renderFlowPopup()`、`renderFlow()`；`#setupBtn` → `leaveFindings()` → `openSetup(true)`
- `FLOWS[*].find` 里原来的 title / benefit / big / small 仍被 Set up 和 Dashboard 的任务卡使用，没有改

## 8. 现状问题与优化线索

- Findings 和 Set up 的数字现在一致（42 / 0 / 184 / 83 / 172）；但 Set up 卡开启后的流程图和周报仍用旧口径（`~55 a week`、`87 overdue`）。
- **表里说的和流程图里做的不一致**：Win-back 一行说“给 Jason 的 11 位介绍新美容师”，点开的流程图是每天 10 通电话，没有这一步；Rebooking 一行说“把 184 位列给你”，后面没有任何一屏有这份名单。
- 欢迎页和扫描页已改成读了 workflow 的说法（见 `01`、`02`）。
- 浅橙整列是颜色规则的例外。
- Win-back 的 83 是仍没约上的流失客总数，不是 workflow 断掉的人数，放在 Where it stops 下语义略松。
- 一屏五个数字，超过“最多 3 个数字”的原则。
- 同一项任务有两个名字：这里是短名（`New leads`），下一屏起是流程名（`New lead follow-up`）。
- Recurring 一行写 172 位，浮窗里写 6 ready to invite。
- 设计探索：`findings-重度用户/`（布局 B 交接表已落地到这里；布局 A 卡片未采用）、`findings-视觉/`（未落地）。
- 只看了 1280 宽，1024 及以下没核对。
