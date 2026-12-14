# 05 · 实时 Dashboard（跳步坞 3 · Live）

## 1. 阶段目的

让客户看到五项任务真的在动，并看到三层分工：agent 自己办、交给团队（Handed to your team）、少数事找老板（Needs you）。

## 2. 进入与离开

- 进入：Set up 步五项全开后自动变成这一屏；跳步坞第 4 个点；`?step=3`（五项按默认开启，数字从 0 起）。
- 离开：**页面内没有去 Week 1 的入口**，只能点跳步坞 `4 · Week 1`；或点导航去 Autopilot / Memory。

## 3. 屏幕内容

顶栏状态 `Autopilot on`。页头只有 `Dashboard`（没有副标题、Live 标记和时钟）。从上到下（有则显示）：

1. **Needs you**：浅琥珀块，标题后是数字；每件事一行（对象、来自哪项任务、发生了什么、agent 的话加粗、三个描边按钮）。没有待办时整块不出现。这一步只会出现一件：Erika’s calendar。左侧导航 Dashboard 同时出现琥珀角标 `1`。
2. **Handed to your team**：一行灰条 `N handed to Acer today · See`，可展开成只读列表（谁、来自哪项任务、什么事、`Waiting on Acer` / `Done`）。没有时不出现。
3. **Since you turned on Autopilot**：一条三段的数据条：`On your calendar`（已约上的金额和单数，下面是最新一单）‹ `In progress`（三项能约单的任务里进行中的人数，下面 `$N if they all book`）‹ `Up next`（召回排队人数 + 未来 7 天到期的 16 位）。还没有预约时左格是虚线占位 `First booking lands here`，中格小字是 `Leads answered in under 2 min · it used to take 7 h 23 min`。
4. **What’s running**：五张任务卡，等宽 3 + 2（同 `04` 的已开启卡，没有 `Turn on`）：灰色线条图标（运行中是绿色）、流程名、`Running` 胶囊；两个 28px 数字各占卡片一半宽、中间一条细分隔线（进行中 / 成果，成果为 0 时浅灰）；底部一行最新动态。暂停的任务是浅中性灰底（`--n-quiet`）、灰图标、`Paused` 胶囊。事件发生时对应的卡闪一下浅橙，涨了的数字跳一下。整张卡可点。
5. 底部一行灰字：`Your first weekly report comes in a week.`

节奏：正常速度约每 5 秒一件事，第一件约 3 秒后；跳步坞 `⏩ Speed up` 按下后约每秒一件（显示橙色 `⏩ Fast`）。当天的事演完后加速会继续走到后面几天；全部演完后跳步坞上的 Speed up 消失。

## 4. 文案原文

- 数据条标签：On your calendar / In progress / Up next；到达时：`First booking lands here` · `16 clients` · `89 clients in line`（73 lapsed · 16 coming due this week）。评分数不再出现在这条里，在 Post-visit review 卡上
- 刚到达（`?step=3`）：`0` / `$0` / `0`；五张卡都是 `Starts today`；两个数字依次是 `2` in progress | `0` booked / `3` in progress | `0` rated / `4` in progress | `0` rebooked / `10` today · 73 waiting | `0` booked / `6` in progress | `0` joined
- 走查中加速约 12 秒后：`5` / `$685` / `1`；动态示例：
  - New lead：`10:59 AM · Becca S. · Booked Wed 1:00 PM with Taya · through the link`
  - Review：`10:53 AM · Arjun B. · Texted · asked for a rating` → 稍后 `12:10 PM · Arjun B. · Rated 2 stars · sent to Acer`
  - Rebooking：`10:45 AM · Vera N. · Replied 1 · rebooked Wed 9:00 AM + 3 more visits`
  - Win back：`10:33 AM · Glenn K. · Called · answered · booked Tue 2:00 PM with Erika`；`10:51 AM · Sam D. · Called · answered · booked Thu 9:30 AM with Taya`；脚注 `3 left today · 73 waiting`，当天打完后是 `Done for today · 73 waiting`
  - Recurring：`10:57 AM · Monique R. · Day 14 reminder sent`；`11:42 AM · Brett S. · Replied YES · every 5 weeks with Diver`

**Needs you（1）· Erika’s calendar · Win-back**
Erika is booked solid for the next 3 weeks, and 9 lapsed clients who always saw her are next on my call list. I’m holding those calls. **If the earliest I can offer is 3 weeks out, I expect about half to drop off.**
按钮：`Add a Saturday for Erika` / `Offer them Taya instead` / `Put them on the waitlist`
- 出现时 Win back 卡的动态是 `11:52 AM · Erika’s calendar · Erika full for 3 weeks · 9 clients up next · needs you`；聊天里一句 Erika’s calendar needs you — she’s full, and 9 more clients are up next.（聊天栏收起时是 Ask 上的红点）
- 选第一项后聊天：Done — this Saturday is open for Erika, and I’m offering it to the 9 as I call them. It’s in Memory now. + `View Memory`。Needs you 块变成 `All caught up` 约 2 秒后消失。Memory 里多一条 `When a groomer is full and lapsed clients are waiting, add a Saturday for that groomer`。
- 另两项的确认语：Got it — I’m calling the 9 now and offering a visit with Taya this week. / OK — I’ll call the 9, offer Erika’s next opening and put them on her waitlist. Any cancellation goes to them first.

**Handed to your team**（展开后，走查所见）：`3 handed to Acer today`
- Marcus T. (Sample) · New leads · Asked if you groom a 90 lb dog · Done
- Arjun B. (Sample) · Reviews · Rated 2 stars — pickup was almost an hour late · Done
- Joan C. (Sample) · Win-back · Wants to talk to a real person · Done

**聊天预设问题**：`What’s running right now?`（回答按当前状态拼：N of 5 Autopilot tasks are running. Latest: … Since you turned on Autopilot: …）/ `Who will you never contact?`（2 clients: 1 whose pets have all passed away, 1 excluded by your tags. And nobody hears from me more than once every 7 days.）

## 5. 交互

| 操作 | 结果 |
|---|---|
| 跳步坞 `⏩ Speed up` | 切换加速；全局同一个开关，任何页面都生效 |
| 点任务卡 | 跳到 Autopilot 页并选中该任务（见 `09`） |
| Needs you 的选项按钮 | 聊天栏展开，agent 确认做法并说 It’s in Memory now.（带 `View Memory`）；这一行划掉后消失，显示 `All caught up` 约 2 秒 |
| 点 Needs you 的对象名 | 跳到 Autopilot 页 Win back，打开 Erika’s calendar 的抽屉 |
| Handed to your team · `See` / `Hide` | 展开 / 收起只读列表 |
| Ask 的预设问题 | agent 按当前状态作答 |

## 6. 数据与假设

- 每次约上 +1 booking、+$137（KLOS 真实客单）；每个评分 +1 rating；加入固定档不算 booking。
- Needs you 全片只剩这一件（`NEEDS.route`），细节是虚构的：排满 3 周、9 位只找她的流失客在等。它由 Win back 脚本里 11:52 AM 的事件触发，正常速度下要等很久，演示时需要 Speed up。
- 转给 Acer 的事约 1–2 小时模拟时间后自动变成 Done，其中 Marcus T. 那件会教给 agent 一条规则（Memory 的 Taught by Acer）。
- 所有客户名是虚构样例，带 (Sample)。

## 7. 对应代码位置

- `renderDashboard()` 4499；`renderDashHead()` 4382、`dashSummary()` 4399（周报前的三段）、`dashChart()` 4442（周报后的图表）、`renderDashCard()` 4344、`latestLine()` 4328
- Needs you：`NEEDS` 1546、`renderNeeds()` 4153、`raiseNeed()` 2833、`needAct()` 2850、`remember` 2827、`ROUTE_PRESET` 2823
- Handed to your team：`renderTeam()` 4175、`toTeam` 1747、`learnFromOffice()` 2829
- 模拟：`makeSim()` 2382、速度常量 1709–1717、`simApply()` 3403、`simTick()` 3477；跳步坞 Speed up 在 `render()` 3549
- 预设问题 `ASKS` 1640、`chatAsk()` 2884
- CSS：Dashboard 约 484、任务卡 `.ds-card` 503–541、Needs you 和 Team 紧随其后（grep `.ny` / `.ht`）、`.ds-next` 491

## 8. 现状问题与优化线索

- **和 Set up 全开后的那一屏几乎一样**（见 `04`）；这一步自己的新内容只有 Needs you 和 Handed to your team，而它们要等模拟跑一阵才出现。（待用户决定是否合并 2、3 步）
- **没有去 Week 1 的页面内入口**：底部只有灰字 `Your first weekly report comes in a week.`，讲解人要去点右下角的跳步坞。（待用户决定）
- **跳步坞上这一步叫 `3 · Live`**，而页面上的 Live 标记已删。（待用户决定是否改名）
- **没有时钟，但内容依赖“现在几点”**：动态行的时间戳、`Starts today`、`10 today` / `3 left today` / `Done for today`、Handed to your team 的 `today`。加速后动态会走到周二以后（`Tue 3:11 PM`），`today` 变成 `this week`，观众没有时间参照。（待用户决定）
- **到达时没有看点**：三个 0 和五张 `Starts today`，要等或按 Speed up 才有内容。
- **Erika “排满 3 周”和同屏动态对不上**：同一天上午 Win back 的动态是 `Glenn K. · booked Tue 2:00 PM with Erika`，一小时后说她排满 3 周；第一个选项是给她加一个周六。原来与空档日历的矛盾已随空档删除而消失，剩下的是这一处。“3 周排满、9 位在等”是虚构的。（待用户决定：改说法、换美容师，或改 Glenn 的预约）
- Needs you 那一件文字约 50 个词加三个按钮，是这一屏最重的一块；出现时机取决于模拟进度，讲解人不好预期。
- 任务卡的两个数字口径不一（in progress / today · waiting；booked / rated / rebooked / joined），需要讲解才能读懂。
- 动态行是操作日志口吻（`Called, no answer · left voicemail + text`），不是“用商家的话”。
- Rebooking 的成功文案 `rebooked … + 3 more visits` 沿用旧“循环续约”的说法，周报不把这 3 次算进去。（待用户决定）
- 聊天栏展开时任务卡是 2 + 2 + 1；跳步坞压在卡片上。1024 及以下宽度没核对。
