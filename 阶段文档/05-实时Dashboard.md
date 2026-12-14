# 05 · 实时 Dashboard（跳步坞 3 · Live）

## 1. 阶段目的

让客户看到“它们都在动”：五项任务同时在跑，成果数字在涨；能办的它自己办，办不了的转给团队，只有少数事才找店长。

## 2. 进入与离开

- 进入：五项全部开启后自动到达；跳步坞第 4 个点；`?step=3`（五项已开、数字为 0、时钟 Mon 10:05 AM、机会待处理、聊天栏收起）。
- 离开：点机会卡的 `Fill them`（见 06）。这一步没有“下一步”按钮。

## 3. 屏幕内容

顶栏状态 `Autopilot on`。Dashboard 从上到下（有则显示）：

1. 标题 `Dashboard`，副标题 `Live · Mon 10:06 AM`（绿色脉冲点 + 模拟时钟）。
2. **Needs you**：浅琥珀底的块，标题后是数字；每件事一行（对象、来自哪项任务、发生了什么、agent 的话加粗、2–3 个描边按钮）。没有待办时整块不出现。
3. **Handed to your team**：一行灰条 `N handed to Acer today · See`，可展开列表。没有时不出现。
4. **Since you turned on Autopilot**：三个活数字，右侧 `⏩ Speed up`（按下后显示 `Fast`，旁注 `Demo speed`）。
5. **I spotted an opening**：机会卡（同 04）。批准后这张卡消失。
6. **What’s running**：任务卡网格（1360 宽时两列）。每张卡：图标块、名字、`Running` 胶囊、一行最新动态（色点 + 时间 · 客户 · 做了什么）、两个小数字。事件发生时对应的卡闪一下浅黄。整张卡可点。空档 job 批准后在这里多一张卡。

实时节奏：正常速度约每 5 秒一件事，第一件约 3 秒后；Speed up 后约每秒一件。

## 4. 文案原文

- Since you turned on Autopilot：`N` bookings locked in · `$N` added to your calendar · `N` client ratings collected
- 机会卡：I spotted an opening / 15 grooming slots are still open this week / Thursday has only 2 booked — a normal Thursday is 9. I can call the 16 regulars who are due this week and your 83 lapsed clients. / 15 open slots, day by day / ~$2,055 / Fill them · Not this week · See how it works →
- What’s running 卡（刚开启）：`Starts today`；小数字如 `2 in progress · 0 booked`、`3 in progress · 0 rated`、`4 in progress · 0 rebooked`、`N left today · 73 waiting · 0 booked`（每天 10 通）、`6 in progress · 0 joined`
- 走查中看到的动态示例（2026-12-14）：
  - 10:48 AM · Becca S. · Booked Wed 1:00 PM with Taya · through the link
  - 11:16 AM · Troy N. · Called, no answer · left voicemail + text
  - 11:20 AM · Molly H. · Texted · asked for a rating
  - 10:31 AM · Vera N. · Replied 1 · rebooked Wed 9:00 AM + 3 more visits
  - 11:13 AM · Patty R. · Replied YES · booked Wed 11:00 AM with Diver
  - 11:30 AM · Lou G. · Called · answered · asked to check back next month
  - 11:42 AM · Brett S. · Replied YES · every 5 weeks with Diver
  - 1:38 PM · Marcus T. · Acer answered · yes, big dogs are fine · texted Marcus
- Win back 当天打完：`Done for today · 73 waiting`
- Handed to your team：`1 handed to Acer today · See`（走查中涨到 3）
- Needs you（第 0 周唯一一件，模拟时间 11:52 AM 出现）：
  - Erika’s calendar · Win-back
  - Erika is booked solid for the next 3 weeks, and 9 lapsed clients who always saw her are next on my call list. I’m holding those calls. **If the earliest I can offer is 3 weeks out, I expect about half to drop off.**
  - 按钮：Add a Saturday for Erika · Offer them Taya instead · Put them on the waitlist
  - 聊天栏同时一条：**Erika’s calendar** needs you — she’s full, and 9 more clients are up next.
  - 点选项后聊天栏的确认（三个都在代码里核对，第一个实际点过）：
    - Add a Saturday for Erika → Done — this Saturday is open for Erika, and I’m offering it to the 9 as I call them. It’s in Memory now.（Memory 规则：When a groomer is full and lapsed clients are waiting, add a Saturday for that groomer；名单记录：You added a Saturday for Erika · calling the 9 clients）
    - Offer them Taya instead → Got it — I’m calling the 9 now and offering a visit with Taya this week.
    - Put them on the waitlist → OK — I’ll call the 9, offer Erika’s next opening and put them on her waitlist. Any cancellation goes to them first.
  - 点对象名：跳到 Autopilot 页 Win back，抽屉标题 Erika’s calendar · 9 clients up next；Groomer Erika / Booked up For the next 3 weeks / Up next 9 lapsed clients on my call list；详情三行：Erika’s days are booked for the next 3 weeks · 9 lapsed clients who always saw her are next on my call list · I’m holding their calls until you decide。处理后抽屉首行变成 Handled. Nothing else to do.
- 聊天栏预设问题（第 0 周已开启后）：What’s running right now? · Why these 15 slots? · Who will you never contact?

## 5. 交互

| 操作 | 结果 |
|---|---|
| `⏩ Speed up` | 切换加速；全局同一个开关 |
| 点任务卡 | 跳到 Autopilot 页并选中该任务（见 09） |
| Needs you 的选项按钮 | 聊天栏展开，agent 确认它会怎么做并说 It’s in Memory now.（带 View Memory 按钮）；这一行划掉，约 1 秒后消失；全部处理完显示 All caught up 2 秒 |
| 点 Needs you 的对象名 | 跳到 Autopilot 页，打开对应的抽屉 |
| Handed to your team · See | 展开列表（谁、什么事、状态） |
| `Fill them` / `Not this week` / `See how it works →` | 开始空档对话 / 跳过（卡片变成 Skipped，带 Undo 和 See one week later →）/ 跳到 Autopilot 页的 job 详情 |
| Ask 的预设问题 | agent 按当前状态作答 |

## 6. 数据与假设

- 每次约上 +1 booking、+$137（KLOS 真实客单）；每个评分 +1 rating。空档 job 的成果不计入这三个数。
- 走查中加速约 25 秒后：5 bookings · $685 · 1 rating，时钟走到 11:42 AM；再过十几秒到 1:38 PM，出现 Needs you 和 3 handed to Acer。
- 第 0 周在空档机会未处理时，时钟不会走到周二（`heldBack`，3864）：当天的事件演完后显示 Caught up。因此 Day 7、Day 30 这些步骤在这一步演不到（Caught up 状态未实际等到，依据代码）。
- 转给 Acer 的样例：Marcus T.（问 90 磅大型犬）、Arjun B.（低分）、Joan C.（想跟真人谈）等。

## 7. 对应代码位置

- `renderDashboard()` 4913–4960；`renderDashHead()` 4861、`dashSummary()` 4884、`renderDashCard()` 4825、`latestLine()` 4809
- Needs you：`NEEDS` 1804–1850、`renderNeeds()` 4761、`raiseNeed()` 3208、`needAct()` 3227
- Handed to your team：`renderTeam()` 4783、`toTeam` 2016
- 模拟：`makeSim()` 2765、速度常量 1979–1984、`simApply()` 3876、`simTick()` 3951、`heldBack` 3859
- 预设问题 `ASKS` 1893–1946、`chatAsk()` 3259
- CSS：Dashboard 481–520、Needs you 521、Team 545

## 8. 现状问题与优化线索

- **这一步没有明确的“看点”和出口**：到达时是三个 0 和五张 `Starts today` 的卡，要等或按 Speed up 才有内容；看完后下一步靠讲解人自己去点 Fill them。
- 信息量：一屏最多同时有 Needs you、Handed to your team、三个活数字、机会卡、五到六张任务卡，每张卡又有一行动态和两个数字。
- 任务卡的两个小数字口径不一（in progress / left today · waiting；booked / rated / rebooked / joined），需要讲解才能读懂。
- 动态行是 agent 的操作日志口吻（`Called, no answer · left voicemail + text`），不是“用商家的话”。
- Needs you 那一件（Erika 排满）的文字约 50 个词，加三个按钮，是这一屏最重的一块；它出现的时机取决于模拟进度，讲解人不好预期。
- **Erika 排满和同屏的空档卡矛盾**：这件事出现时，下面的机会卡还写着 15 个空档，其中 3 个是 Erika 的（Wed PM、Thu AM、Thu PM）；Win back 名单里 10:06 Glenn K. 刚约到 Erika 周二 2:00 PM。“3 周排满、9 位在等”是虚构的（真实依据只有未来 14 天 77 单里 41 单在 Erika 名下）。第一个选项 Add a Saturday for Erika 也和“周六还有 2 个空档”对不上。（待用户决定，未改）
- Win back 和下面的空档机会打的是同一批 83 位流失客：Win back 每天 10 通、73 人排队，空档 job 又说要打这 83 位。（待用户决定）
- Rebooking 的成功文案是 `rebooked … + 3 more visits`（沿用旧“循环续约”的说法；状态词已从 Renewed 改成 Rebooked，“+ 3 more visits”没动，周报也不把这 3 次算进去）。（待用户决定）
- `Speed up` / `Fast` / `Demo speed` 三个词描述同一件事。
- Dashboard 和 Autopilot 页的导航角标含义不同（待你决定的事 vs 待你批准的机会），都只是一个数字。
- 1360 宽、聊天栏展开时任务卡只剩两列，首屏只能看到前两张；跳步坞压在卡片上。
