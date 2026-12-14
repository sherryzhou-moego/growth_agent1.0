# 04 · 设置 Autopilot（跳步坞 2 · Set up）

## 1. 阶段目的

让客户看到“开启只要聊几句”：点一张卡的 Turn on，回答两三个问题，这项任务立刻开始跑。开一项、活一项。

## 2. 进入与离开

- 进入：Findings 点 `Set up Autopilot →`（带过渡动效：Findings 上移淡出 220ms，页头、五张卡依次上浮入场，卡片间隔 60ms，总长约 0.9 秒）；跳步坞第 3 个点；`?step=2`（后两种不播过渡）。
- 离开：五项全开后自动变成 Dashboard（见第 5 节）；或点导航 / 跳步坞。

## 3. 屏幕内容

落在 Dashboard 页，左侧导航出现（Dashboard · Autopilot · Memory）。顶栏状态 `Ready to set up`，开了第一项后是 `Autopilot on`。从上到下：

1. **页头**：`Let’s set up your Autopilot` · 副标题 `From today’s scan of your data`（设置期间固定不变）。
2. 页头下面直接是任务卡，中间没有别的行（原来的标题行 `Every day, I can run these for you` + 副文案 + 进度环 `N of 5 on` 已于 2026-12-14 删除，页面上不再有整体进度显示；全开由页头变 `Dashboard` 和聊天里的一句话体现）。
3. **五张任务卡**，等宽，聊天栏收起时 3 + 2（右下留空），聊天栏打开时 2 + 2 + 1（最后一张不通栏）。图标一律灰色线条、没有彩色底，运行后变绿：
   - **未开启**：很浅的中性灰底（`--n-quiet` `#F6F6F7`）、无描边无阴影。图标 + 流程名；40px 的扫描数字；下面一行说明，右下 `Turn on`。没有状态胶囊，也没有 `Nothing is sent yet`。**只有“下一张要开的”（按顺序第一张没开过的）是白底、带描边和阴影、实心橙色按钮**；其余是白色描边按钮（悬停变橙字）。
   - **已开启**：同一张卡原地变成实时卡（约 0.7 秒：顶边一条绿线从左扫到右后淡出，卡片泛一下浅绿，扫描数字上滑淡出，两个数字和动态依次浮入，“下一张”的焦点移到下一张未开的卡）。白底细描边，图标变绿，右上 `Running` 胶囊（绿点带呼吸）；两个 28px 数字各占卡片一半宽、中间一条细分隔线：左边进行中人数（Win back 是 `10` + `today · 73 waiting`），右边成果数（`0 booked` 等，为 0 时数字浅灰）；底部分隔线下是最新一条动态（时间 · 客户 · 做了什么；还没有动态时是 `Starts today`）。之后随模拟变化，和 Live 步 Dashboard 上的是同一张卡。
4. **Since you turned on Autopilot**：开了第一项后出现在卡片**下方**。一条三段的数据条：`On your calendar`（已约上的金额和单数，下面是最新一单）‹ `In progress`（三项能约单的任务里进行中的人数，下面 `$N if they all book`）‹ `Up next`（召回排队人数 + 未来 7 天到期的 16 位）。只开了 New lead follow-up 时：`First booking lands here` ‹ `2 clients · Leads answered in under 2 min · it used to take 7 h 23 min` ‹ `Waiting for you · 4 more tasks to turn on`。

对话进行时：右侧聊天栏展开，中间弹出设置面板（流程图 + 该任务全部设置 + Skip + Extra rules + 话术），后面的页面变暗。

## 4. 文案原文

**未开启卡**：

| 流程名 | 数字 | 说明 |
|---|---|---|
| New lead follow-up | 42 | website leads nobody followed up |
| Post-visit review | 0 | review requests since June |
| Due-for-groom rebooking | 184 | clients your reminder can’t text |
| Win back lapsed clients | 83 | haven’t booked in 60+ days |
| Recurring schedule invite | 172 | regulars not on a recurring schedule |

**刚开启的卡**（走查所见）：New lead `10:06 AM · Becca S. · Called, no answer · left voicemail + text` · `2 in progress` · `0 booked`；Review `3 in progress` · `0 rated`；Rebooking `4 in progress` · `0 rebooked`；Win back `Starts today` · `10 today · 73 waiting` · `0 booked`；Recurring `6 in progress` · `0 joined`。

**聊天**：

- 开场：Pick a task and I’ll walk you through setting it up.
- 点 Turn on 后：Let’s set up {流程名}. I have a few quick questions so I do this your way — or I can go with what I’d recommend. → `Walk me through it` / `Set with defaults` / `Not now`
- 每个问题两个选项，第一个带 `Recommended`。最后一问：Anything else I should know? → 示例规则 / `That’s it`
- 小结后：`Turn on` / `Change something` / `Not now`
- 开启后：{流程名} is on. {一句话}. Want to do the next one? → 下一项的名字 / `Later`
- 全开（最后一项开启后）：{流程名} is on. {一句话}. That’s all five — Autopilot is on. Your first weekly report comes in a week. 之后只剩预设问题 `What’s running right now?` / `Who will you never contact?`

各任务的问题（→ 后是推荐选项的确认语）：

| 任务 | 问题与选项 | 示例规则 | 开启后一句 |
|---|---|---|---|
| New lead follow-up | When a new lead comes in, should I call first or text first?（`Call first` / `Text first`）→ Got it — call first. · When they’re ready to book, should I put them straight on the calendar, or check with your team first?（`Book it` / `Check with my team`）→ OK — I’ll book them straight in. · Who should I book new clients with? Taya and Gracie, your two newest groomers, still have open days.（`Fill Taya and Gracie first` / `No preference`）→ Good — Taya and Gracie’s openings go first. | Don’t quote prices by text | First replies go out today. |
| Post-visit review | When a client is happy, where should I send them to leave a review?（`Google` / `Facebook`）· And if someone gives a low score, who should hear about it?（`Acer (office)` / `Me`） | Don’t ask after a nail trim | I’ll ask after today’s visits. |
| Due-for-groom rebooking | When a dog is due, should I reach out on the due date, or a few days before?（`On the due date` / `3 days before`）· Which openings should I offer them?（`Their usual groomer first` / `Any open slot`） | Never offer Mondays | The first reminders go out today. |
| Win back lapsed clients | Who counts as lapsed — 60 days without a booking, or 90?（`60 days` / `90 days`）→ Got it — 60 days. That’s 83 clients. · How many calls a day is OK?（`10 a day` / `20 a day`）→ OK — up to 10 calls a day. | Don’t call before 10 AM | The first calls go out today. |
| Recurring schedule invite | When should I invite a client to a standing schedule — after their 3rd visit, or their 2nd?（`After the 3rd visit` / `After the 2nd visit`）· And what should I offer them?（`A standing 4-week slot` / `A standing 6-week slot`） | Keep them with the same groomer | The first invites go out this week. |

小结示例（New lead，细聊并加了规则）：Got it — I’ll remember that. For new leads I’ll: call within 5 minutes, text if there’s no answer · book them straight onto your calendar · offer Taya and Gracie’s openings first · never quote prices by text. Everything else is on my defaults — you can see them all in the panel.
小结示例（Review，Set with defaults）：Here’s what I’ll do after every visit: ask for a rating · send happy clients to your Google page · hand low scores to Acer the same day. Everything else is on my defaults — you can see them all in the panel.

**设置面板**（以 New lead 为例）：流程名和目的 → 流程图 → `Settings`：First contact（Call / Text）· When they’re ready to book（Book it / Check with my team）· Book new clients with（Taya and Gracie first / No preference）· New-client offer（None / $25 off first Full Groom）· Follow up（Day 7 and Day 30 / Day 3 and Day 14）→ `Skip`（见下）→ `Extra rules`：None yet. Tell me in the chat, in your own words — like “Don’t quote prices by text”. → 话术 `Call opening · example for Megan P. · Waffles (Sample)`，右侧小灰字 `Written from your past messages`（见下）：“Hi Megan, this is the AI assistant at KLŌS Fine Pet Salon — thanks for reaching out about a groom for Waffles. Our earliest opening is Thursday at 10:30 AM with Taya. Want me to book it for you?” → 灰字 `Always on: one contact per client every 7 days · 9 AM–7 PM only · every message has an opt-out · AI calls say they’re AI.` → `Nothing is sent until you turn it on.` · `Not now` / `Turn on`。

其他任务面板里的设置：Review — Send happy clients to · Low scores go to（Acer (office) / Kevin）· Ask（2 hours after the visit / Next morning）· Reminder；Rebooking — Reach out · Offer · Follow up；Win back — Lapsed after · Calls a day · No answer（原来的 `Skip tags` 行已于 2026-12-14 拿掉，变成 Skip 区的 `No-show tag` 胶囊）；Recurring — Invite after · Offer · Reminder。

**Skip 区**（Settings 和 Extra rules 之间，五项任务都有；2026-12-14 从 `设置-场景化/kevin版.html` 落地）：

- 一排胶囊，每个可 ✕ 删；下面一个输入框（占位 `Skip someone in your own words — like “Anyone who complained in the last 3 months”`）+ `Add`，加的那条变成新胶囊。
- `Review the list ▾` 按钮，右边是人数；点开是 8 行样例名单（每行 `姓名 · 宠物 (Sample)` + 一句情况 + `Skip`）。点 `Skip` 后该行变灰显示 `Skipped · Undo`，胶囊里多一个 `N clients you picked`（单位随任务变：leads / visits / clients / regulars；✕ 一次全部恢复），按钮旁的人数相应减少。被某个胶囊覆盖的人本来就是灰的，写 `Skipped · 原因`，没有按钮；删掉那个胶囊，这一行恢复成可选。名单底部 `Showing 8 of N`。
- 收起和展开时都有一句 `Skipped clients aren’t forgotten — when one is due, I tell you.`

| 任务 | 预填胶囊 | 按钮旁人数 | 名单里被胶囊覆盖的样例行 |
|---|---|---|---|
| New lead | `Got your booking text today` | `9 leads this week` | Dana K. · Biscuit（got your Abandoned Booking text today） |
| Review | `First visits` · `Complaint or refund` | `~55 visits a week` | Helen R. · Mochi（first visit）、Chris V. · Tucker（complaint note or refund） |
| Rebooking | `On a recurring schedule` | `87 clients overdue` | Laura B. · Coco（on a recurring schedule） |
| Win back | `No-show tag · 1` · `Marked inactive` | `83 clients lapsed`（选 90 天是 57） | Wes D. · Ollie（tagged No show）、Cheryl M. · Duchess（marked inactive） |
| Recurring | `2+ no-shows` | `172 regulars not on a schedule` | Phil A. · Duke（2 or more no-shows） |

Win back 流程图 Trigger 卡上的 `· skips “No show”` 跟 `No-show tag` 胶囊走：删掉胶囊，这几个字就没了（面板里和任务详情页都是）。其余胶囊、自己加的规则、手动剔除都只改面板自己，不影响卡片数字和名单。

**话术区**（原来的一条消息预览）：

- 默认一条，就是原来的预览原文（随设置变，例如 First contact 选 Text 就变成 `First text`）。
- 下面 `+ Add your own` → 文本框（占位 `Write or paste how you’d say it — I’ll learn from it.`）+ `Learn` / `Cancel` / `Use an example`（填入一段示例）→ 点 `Learn` 后显示约 0.9 秒 `Learning…` → 多出一条并默认选中。有两条以上时变成单选卡：每条下面写来源（`From your past messages` / `From what you just added`），选中的带 `In use`；自己加的可 ✕ 删，第一条不能删。最多 4 条，到 4 条 `+ Add your own` 消失。
- 新加的每一条是在原文基础上换开头（按加的顺序）。输入框里写什么不影响结果。

| 任务 | 第 2 条开头 | 第 3 条开头 | 第 4 条开头 |
|---|---|---|---|
| New lead · Call opening | Hi Megan, it’s the AI assistant at KLŌS Fine Pet Salon — Kevin asked me to call you personally, and thanks for… | Hi Megan, quick call from the AI assistant at KLŌS Fine Pet Salon — | Hello Megan, I’m the AI assistant calling on behalf of the team at KLŌS Fine Pet Salon — |
| New lead · First text | Hi Megan! We wanted to reach out personally — it’s the AI assistant at KLŌS Fine Pet Salon. | Hi Megan — AI assistant at KLŌS Fine Pet Salon here, keeping it short. | Hello Megan, this is the AI assistant at KLŌS Fine Pet Salon, writing on behalf of the whole team. |
| Review | Hi Priya! We wanted to check in personally — hope Nala is settling back in at home. | Hi Priya — quick one from KLŌS Fine Pet Salon. | Hello Priya, thank you from all of us at KLŌS Fine Pet Salon for bringing Nala in. |
| Rebooking | Hi Paul! We wanted to reach out personally — it’s KLŌS Fine Pet Salon. | Hi Paul — KLŌS Fine Pet Salon here, keeping it short. | Hello Paul, this is the whole team at KLŌS Fine Pet Salon. |
| Win back · Call opening | Hi Alicia, it’s KLŌS Fine Pet Salon’s virtual assistant — Kevin asked me to call you personally about Milo. | Hi Alicia, quick call from KLŌS Fine Pet Salon’s virtual assistant about Milo. | Hello Alicia, I’m KLŌS Fine Pet Salon’s virtual assistant, calling on behalf of the team about Milo. |
| Recurring | Hi Tessa! We wanted to reach out personally. | Hi Tessa — quick one from KLŌS Fine Pet Salon. | Hello Tessa, this is the whole team at KLŌS Fine Pet Salon. |

周报结尾两个建议任务（Fill light days、Holiday greetings）的面板没有 Skip 区，话术仍是原来的一条固定预览。

## 5. 交互

| 操作 | 结果 |
|---|---|
| 卡上的 `Turn on` | 聊天栏展开并开始对话，设置面板同时打开；这时任务还没开 |
| `Walk me through it` | 逐个问题；每答一个，面板里对应设置同步高亮 |
| `Set with defaults` | 跳过问题，直接给小结 |
| 聊天或面板里的 `Turn on` | 真正开启：面板关闭，这张卡原地变实时卡，活数字出现 |
| 聊天里下一项的名字 | 开始下一项的对话（同点那张卡的 `Turn on`） |
| 面板里点设置项 | 与对话是同一份设置，双向同步 |
| 面板里的 Skip 区、话术区 | 只在面板里操作，对话不会问到，也不写进 Memory；点跳步坞任何一步都恢复默认（和设置项一样随 `makeState()` 重置） |
| 点卡片其他位置 | 跳到 Autopilot 页该任务详情（开没开都可以） |
| 五项全开 | 最后一张卡原地点亮，约 1.1 秒后（`SETUP_DONE_MS`）页头变 `Dashboard`，三个数字移到卡片上方，卡片上方出现 `What’s running`，底部出现一行灰字 `Your first weekly report comes in a week.`；聊天里是 `That’s all five — Autopilot is on. …`。卡片本身不动。跳步坞变 `3 · Live` |

跳步坞：开了第一项后右侧出现 `⏩ Speed up`。

## 6. 数据与假设

- 没有新数据：未开启卡用 `FLOWS[*].find.big / small`；开启后用实时模拟。
- 样例客户 Megan P. / Waffles（虚构）；Taya、Gracie 是 KLOS 最新入职的两位美容师（真实）；新客优惠 $25 off first Full Groom（真实）；Win back 60 天 = 83 位（真实；选 90 天是 57 位）。
- 模拟从周一 10:05 AM 起（页面不显示时钟）。初始人数：New lead 2、Review 3、Rebooking 4、Win back 每天 10 通 · 73 排队、Recurring 6。
- 对话里每答一个问题，Memory 的 Taught by Kevin 会记一行（见 `08` 第 8 节）。

## 7. 对应代码位置

- 卡片 `renderDashCard()` 4323（未开启分支在前，`next` = `DAILY.find(x => !started(x))`；设置期间已开启的卡带隐藏的 `.ds-ghost`）；页面 `renderDashboard()` 4478（`guide` 时顺序 head → run → sum，没有 setup 这一段；刚开启的卡 `replay(card, 'ds-on')`；入场 `has('setupin')` → 页头和五张卡依次加 `.su-in`）。`renderSetup()`、`.su-head` / `.su-ring` / `.su-prog`、`SU_RING`、`state.barFrom`、`state.setupClosing`、`dsClose` 已删除
- 开启 `turnOn()` 2569；全开后切到 Dashboard 的延时 `SETUP_DONE_MS` 1716（只有这一个常量，“全开”的判断是 `DAILY.every(started)`，不依赖任何 DOM）
- 对话 `startConvo()` 2757、`convoNext()` 2773、`convoRule` 2794、`convoSum()` 2796、`convoGo()` 2814、`sayOn()` 2821、`convoQuit()` 2831；文案 `TASK_CHAT`、`CHAT_NOTE`、各任务 `FLOWS[*].settings[*].ask` 和 `chat`
- 面板 `renderPanel()` 4073（Skip 区 `panelSkip()` 4028、话术区 `panelSay()` 4055；数据是各 `FLOWS[*].skip` 和 `FLOWS[*].message.openers`，文案 `SKIP_COPY` / `SAY_COPY` / `SAY_MAX` / `SAY_LEARN_MS` 1484；状态 `state.tasks[id].skip` / `.say` 由 `panelExtras()` 2773 初始化；`skipHas()` 供 Win back 的 Trigger 卡判断胶囊在不在；点击和提交在 click / submit 监听里按 `data-sk*` / `data-sy*` / `data-form` 分发）、`setOpt()` 3094、`openPanel()` 3210；聊天栏 `renderChat()` 4133（本条行号取自 2026-12-14，5255 行时；本节其余行号更旧，按函数名 grep）
- 过渡 `leaveFindings()` 2482、`openSetup(enter)` 2472
- CSS：任务卡 `.ds-card` 503–541（点亮过渡 `dsWash` / `dsSweep` / `dsGhost` / `dsRise` 533–541）、`.su-in` 492、列数 `@container stage (max-width: 780px)` 1025；面板、聊天用 grep

## 8. 现状问题与优化线索

- **五项全开后和 Live 步几乎是同一屏**：同一组卡，只是三个数字从下移到上、多了 `What’s running` 标题和底部一行灰字。是否把跳步坞 2、3 合成一步，或让 Live 步落到别处，未定。（待用户决定）
- **和 Findings 重复**：未开启的五张卡就是上一屏的五项和五个数字（见 `03`）。
- **节奏**：细聊一项要 6 次点击（Turn on → Walk me through → 2–3 个问题 → Anything else → Turn on），每条消息有打字延迟，约 20–30 秒。
- **同屏三样东西**：对话进行时，屏幕上是变暗的页面、居中的大面板、右侧聊天栏。视线该落在聊天还是面板不明确；面板里一半的设置对话不会问到。
- **没有“一键开完”了**：`Turn on the rest with defaults` 已删（标题行和聊天两处），五项要逐张开。最少每张 2 次点击（卡上 `Turn on` → 面板底部 `Turn on`），全开 10 次；讲稿里其余四项现在是 8 次点击。（待用户决定是否需要更快的演示路径）
- 开启过渡（绿线、泛绿、数字滑出）只核对了动画已挂上和结束状态，没有逐帧看。
- 卡片上的时间戳（`10:06 AM · …`）、`Starts today`、`10 today` 依赖“现在是周一上午”，页面上没有任何地方说明现在几点（见 `00` 第 8 节）。
- 灰字 `Always on: …` 用了界面用词表里不让出现的 always-on（一直如此，未动）。
- Rebooking 的问答讲“到期当天联系”，卡上的数字是 87 位已过期的常客（见 `03`）。
- Recurring 邀请的是 standing 4-week slot，但 Live 里 Brett S. 的结果是 `every 5 weeks with Diver`（客户自己的周期，可解释，但数字不一致）。
- 对话第三问说 Taya and Gracie “still have open days”，同一天 Needs you 说 Erika 排满 3 周——两件事并存可以解释，但讲解人要心里有数。
- 任务卡用的是 `setup卡片-视觉/` 的方案 2（已落地，见 `交接.md` I 段）；设置面板内容的探索在 `设置-场景化/`：其中 `kevin版.html` 的 Skip 区和话术区已于 2026-12-14 落地，其余（设置行改写和实时值、Hand back to me、Quiet hours、名单搜索等）未落地。
- **面板变长了**：加了 Skip 区后，1280 × 800 下话术（New lead 的 Call opening）在面板首屏以下，要在面板里往下滚才看到；讲稿里“指着面板里的开场白”那一步已改成先滚动。
- **Skip 区只是面板上的表达**：删胶囊、加规则、剔除某人都不改变卡片数字、流程卡人数和实时名单（只有 `No-show tag` 联动 Trigger 卡上的一句话）。被手动剔除的 Glenn K. 等人在 Live 里照常被联系。按钮旁的人数是固定口径（第 4 节表），Week 1 时 Win back 仍写 `83 clients lapsed`，而 Trigger 卡是 `33 waiting`。
- **胶囊的内容是配的**：`Marked inactive`、`Complaint or refund`、`2+ no-shows`、`On a recurring schedule`、`Got your booking text today` 没有对应的真实数字，所以不带数；只有 `No-show tag · 1` 用了 `N.tagExcluded`。名单里被胶囊覆盖的那几位（Dana K.、Helen R.、Chris V.、Laura B.、Wes D.、Cheryl M.、Phil A.）是为名单虚构的，别处不出现；其余行是 `TASK_DATA` 里已有的样例客人。
- **话术“学习”是演出来的**：不管输入什么，按固定顺序给出换了开头的下一条；Review 的第 3 条开头把原文的问候句换掉了（其余只是改写问候）。选哪条在用只影响面板，实时名单和客户抽屉里的消息不变。
- 聊天栏打开时内容区变窄，卡片是 2 + 2 + 1（1280 和 1440 宽都是；按内容区宽度 780px 切换），1280 × 800 下第 5 张卡露出一半、活数字要滚动才看到；1024 及以下没核对。
