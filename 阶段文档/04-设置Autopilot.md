# 04 · 设置 Autopilot（跳步坞 2 · Set up）

## 1. 阶段目的

让客户看到：开启一项任务只要和 agent 聊几句；按它推荐的来也行；开一项就立刻跑一项。

## 2. 进入与离开

- 进入：Findings 点 `Set up Autopilot →`；跳步坞第 3 个点；`?step=2`（五项都未开启，聊天栏收起，Ask 按钮红点 1）。
- 离开：五项全部开启后自动变成实时 Dashboard（见 05）。也可以不开完，直接点机会卡的 `Fill them`（见 06）。

## 3. 屏幕内容

首次出现左侧导航（Dashboard · Autopilot `1` · Memory）。顶栏状态 `Ready to set up`。

Dashboard 从上到下：

1. 标题 `Let’s set up your Autopilot`，副标题 `From today’s scan of your data`。
2. 设置清单块：块标题 + 一句引导 + `0 of 5 on` 和细进度条；五行，每行：图标块、任务名、扫描数字、`Not on yet` 胶囊、`Turn on` 按钮。
3. 机会块 `I spotted an opening`：一张卡（标题、一句说明、15 个小方格、金额、`Fill them` / `Not this week` / `See how it works →`）。

开启第一项后页面的变化：

- 副标题变成 `Live · Mon 10:05 AM`（模拟时钟开始走）。
- 清单标题变成 `Still to turn on`，旁边出现 `Turn on the rest with defaults` 和 `Hide`；已开启的行从清单里收起消失（约 0.4 秒）。
- 新增 `Since you turned on Autopilot`（三个从 0 起的活数字 + `⏩ Speed up`）。
- 新增 `What’s running`，落下这项任务的实时卡并马上开始变化。
- 区块顺序：清单 → 活数字 → 机会卡 → What’s running。

五项全开：清单变成一行 `Autopilot is on` / `All five run every day. Your first weekly report comes in a week.` / `5 of 5 on`，约 1.1 秒后收起，页面标题变成 `Dashboard`。

点 Turn on 时同时出现两样东西：

- **聊天栏**（右侧展开）：agent 先开口，下面是快捷回答按钮。
- **设置面板**（居中弹层）：名字和目的 → 流程图 → Settings（全部设置，分段开关）→ Extra rules → 消息预览 → 灰字 Always on → 底部 `Not now` / `Turn on`。

## 4. 文案原文

清单：

- Every day, I can run these for you / Turn one on and I’ll walk you through it. / 0 of 5 on
- 五行的名字和数字同 Findings（Follow up with every new lead · 42 website leads never got a reply ……），每行 `Not on yet` · `Turn on`
- 机会卡：15 grooming slots are still open this week / Thursday has only 2 booked — a normal Thursday is 9. I can call the 16 regulars who are due this week and your 83 lapsed clients. / 15 open slots, day by day / ~$2,055 / Fill them · Not this week · See how it works →

聊天栏初始一条：Pick a task and I’ll walk you through setting it up.

New lead follow-up 的完整对话（2026-12-14 实际走查，全选推荐项）：

| agent | 快捷回答 |
|---|---|
| Let’s set up **New lead follow-up**. I have a few quick questions so I do this your way — or I can go with what I’d recommend. | Walk me through it · Set with defaults · Not now |
| When a new lead comes in, should I call first or text first? | Call first（Recommended）· Text first |
| Got it — call first. When they’re ready to book, should I put them straight on the calendar, or check with your team first? | Book it（Recommended）· Check with my team |
| OK — I’ll book them straight in. Who should I book new clients with? Taya and Gracie, your two newest groomers, still have open days. | Fill Taya and Gracie first（Recommended）· No preference |
| Good — Taya and Gracie’s openings go first. Anything else I should know? | Don’t quote prices by text · That’s it（也可自由输入） |
| Got it — I’ll remember that. For new leads I’ll: call within 5 minutes, text if there’s no answer · book them straight onto your calendar · offer Taya and Gracie’s openings first · never quote prices by text. Everything else is on my defaults — you can see them all in the panel. | Turn on · Change something · Not now |
| **New lead follow-up is on.** First replies go out today. Want to do the next one? | Post-visit review · Turn on the rest with defaults · Later |
| （点 Turn on the rest with defaults 后）Done — all five are on with my defaults. You can change any of them anytime in its Settings. I also spotted an opening this week: it’s on your dashboard. | 预设问题：What’s running right now? · Why these 15 slots? · Who will you never contact? |

New lead follow-up 的设置面板：

- Settings：First contact（Call / Text）· When they’re ready to book（Book it / Check with my team）· Book new clients with（Taya and Gracie first / No preference）· New-client offer（None / $25 off first Full Groom）· Follow up（Day 7 and Day 30 / Day 3 and Day 14）
- Extra rules：None yet. Tell me in the chat, in your own words — like “Don’t quote prices by text”.
- 预览：Call opening · example for Megan P. · Waffles (Sample) — “Hi Megan, this is the AI assistant at KLŌS Fine Pet Salon — thanks for reaching out about a groom for Waffles. Our earliest opening is Thursday at 10:30 AM with Taya. Want me to book it for you?”
- 灰字：Always on: one contact per client every 7 days · 9 AM–7 PM only · every message has an opt-out · AI calls say they’re AI.
- 底部：Nothing is sent until you turn it on. · Not now · Turn on

其余四项的对话（2026-12-14 逐项走查，每问选第一项，Anything else 选第一个示例；开头和结尾的句式同上）：

| 任务 | 问题 → 所选回答 | 小结 | 开启后 |
|---|---|---|---|
| Post-visit review | When a client is happy, where should I send them to leave a review? → Google；And if someone gives a low score, who should hear about it? → Acer (office)；Anything else → Don’t ask after a nail trim | After every visit I’ll: ask for a rating · send happy clients to your Google page · hand low scores to Acer the same day · skip nail-trim visits. | Post-visit review is on. I’ll ask after today’s visits. |
| Due-for-groom rebooking | When a dog is due, should I reach out on the due date, or a few days before? → On the due date；Which openings should I offer them? → Their usual groomer first；Anything else → Never offer Mondays | When a dog is due I’ll: text on the due date · offer their usual groomer first · never offer Mondays. | Due-for-groom rebooking is on. The first reminders go out today. |
| Win back lapsed clients | Who counts as lapsed — 60 days without a booking, or 90? → 60 days（Got it — 60 days. That’s 83 clients.）；How many calls a day is OK? → 10 a day；Anything else → Don’t call before 10 AM | To win clients back I’ll: call clients who haven’t booked in 60 days · up to 10 calls a day · never call before 10 AM. | Win back lapsed clients is on. The first calls go out today. |
| Recurring schedule invite | When should I invite a client to a standing schedule — after their 3rd visit, or their 2nd? → After the 3rd visit；And what should I offer them? → A standing 4-week slot；Anything else → Keep them with the same groomer | For your regulars I’ll: invite them after their 3rd visit · offer a standing 4-week slot with their groomer · always keep them with the same groomer. | Recurring schedule invite is on. The first invites go out this week. That’s all five — Autopilot is on. Your first weekly report comes in a week. |

每个小结后面都跟一句 Everything else is on my defaults — you can see them all in the panel. 其余四项的设置面板未逐项核对，内容在 `FLOWS[*].settings`。

## 5. 交互

| 操作 | 结果 |
|---|---|
| 清单行 `Turn on` | 展开聊天栏 + 打开设置面板，开始对话；确认后才算开启 |
| 聊天里的快捷回答 | 推进对话；面板对应设置同步切换并高亮 |
| 面板上直接点设置 | 聊天里出现一句确认，对话跳过这一问（未逐项核对） |
| 聊天里自由输入 | 作为这项任务的一条 Extra rule |
| `Turn on the rest with defaults`（清单或聊天） | 剩下的全部开启，卡片依次落位 |
| `Hide` | 清单收成一行 |
| Esc / ✕ / 点面板外 | 关面板；对话中途离开，这一项保持 Not on yet |

## 6. 数据与假设

样例客户 Megan P. / Waffles（虚构）；Taya、Gracie 是 KLOS 最新入职的两位美容师（真实，2026-06 / 07 入职）；新客优惠 $25 off first Full Groom（真实）；Win back 的 60 天 = 83 位（真实；选 90 天是 57 位）；模拟时钟从 Mon 10:05 AM 起。开启后每项任务卡的初始人数：New lead 2、Review 3、Rebooking 4、Win back 每天 10 通 · `73 waiting`（卡上显示 `N left today · 73 waiting`）、Recurring 6。

## 7. 对应代码位置

- 清单：`renderSetupRow()` 4512、`renderSetup()` 4530–4559；开启逻辑 `turnOn()` 2853–2876（时长常量 1877–1879）
- 对话：`startConvo()` 3074、`convoNext()` 3096、`convoSum()` 3119、`convoGo()` 3138、`sayOn()` 3150、`restOn()` 3161、`convoQuit()` 3167；文案 `TASK_CHAT` 2975、`CHAT_NOTE` 2979、各任务的 `settings[*].ask` 和 `chat`
- 面板：`renderPanel()` 4099–4156、`setOpt()` 3040、`openPanel()` 3178
- 聊天栏：`renderChat()` 4157–4213；CSS 设置清单 438–480、面板 1009、聊天 1035

## 8. 现状问题与优化线索

- **节奏**：细聊一项要 6 次点击（Turn on → Walk me through → 3 个问题 → Anything else → Turn on），每条消息有打字延迟，约 20–30 秒；之后还要再走一遍空档机会的 5 个问题。
- **同屏三样东西**：对话进行时，屏幕上是变暗的 Dashboard、居中的大面板（流程图 + 5 个设置 + 规则 + 预览 + 灰字）、右侧聊天栏。客户的视线该落在聊天还是面板不明确；面板里一半的设置对话并不会问到。
- **清单与 Findings 重复**（见 03）：同样五行第三次出现的还有下面的 What’s running。
- 开启第一项后，页面一下多出三块（活数字、What’s running、清单变形），机会卡被夹在中间，位置跳动。
- 标题在五项全开前一直是 “Let’s set up your Autopilot”，而副标题已是 `Live · 时钟`，两者语义不一。
- 活数字刚出现时是 `0 / $0 / 0`，在客户面前先展示三个零。
- `Turn on the rest with defaults` 同时出现在清单标题旁和聊天快捷回答里，两个入口。
- 800px 宽时聊天栏盖住主内容右侧和面板的一部分；宽屏（≥1180px）是挤开布局，已在 1360 宽确认。
- 对话第三问提到 “Taya and Gracie, your two newest groomers, still have open days”，和第 1 周的下一个机会是同一件事，这里先出现一次。
- 灰字 `Always on: …` 用了产品文档里不让出现的 always-on 一词（换数据前就有，未动）。
- Rebooking 的问答讲“到期当天联系”，而清单行的数字是 87 位已过期的常客（见 03 的口径问题）。
- Recurring 邀请的是 standing 4-week slot，但 Live 里 Brett S. 的结果写 every 5 weeks with Diver，Sarah 的录音也是 5-week schedule（客户自己的周期，可以解释，但数字不一致）。
