# 09 · Autopilot 页与任务详情（无独立跳步，贯穿 04–07）

不是跳步坞上的一步，但演示中随时会进来：从 What’s running 的任务卡、`See everyone →`、`See how it works →`、Needs you 的对象名，或左侧导航。06 的现场外呼也发生在这一页。

## 1. 阶段目的

回答客户的追问：“这项任务到底在干什么？现在有谁在里面？它跟他们说了什么？”

## 2. 进入与离开

- 进入：左侧导航 Autopilot；Dashboard 上任何指向任务或 job 的链接。
- 离开：左侧导航。窄屏（≤1100px）是单列，先列表后详情，选中后自动滚到详情。

## 3. 屏幕内容

标题 `Autopilot`，副标题 `Everything Growth Agent runs for you.`

**顶部页签**（2026-12-14 起替换了左侧列表，详情占满整宽）：第一行五项任务，每个页签是名字 + 进行中人数（有人等老板处理时人数变琥珀色；没开启或暂停时显示 Not on yet / Paused）；第二行是空档 job，闪电图标 + 名字 + 进度（如 `4 / 15`）或状态。`Always running`、`Short-term jobs` 两个组名和卡上的 Running 胶囊不再出现。代码：`renderApList()`，CSS `.ap-tab*`。下面“左侧列表”一段是替换前的旧描述。

**左侧列表（旧）**，两组：

- `Always running` · You set these once. — 五张卡：名字、状态胶囊（Not on yet / Running / Paused）、人数（如 `2 in progress`、`Done for today · 73 waiting`）；有人在等人处理时多一个琥珀小数字。
- `Short-term jobs` · Openings I spot. Run once, with your OK. — job 卡：闪电图标、状态（Waiting for you / Running / Paused / Done · 9 filled / Skipped / Approved · starts next Monday）、迷你方格和 `2 / 15`。

**右侧详情**（任务和 job 共用一套）：名字、状态、目的、右上角开关（任务）或按钮（job）→（job 才有）空档日历 → 流程图 → 实时条（Live / Paused / Caught up · 时钟 · Demo speed · Speed up）→ People 名单 →（第 1 周）本周结果 → 底部 Protected 和节奏说明。

People 名单：页签 `In progress (n)` · `With a person (n)` · `Done (n)`；右上角 `Sort: Latest activity ▾`（Latest activity / Name A–Z / Step / Next action）；列 Client · Step · Latest · Next（job 多一列 Slot）；最多列 8 行，之后 `+N more`，Win back 和 job 末尾有 `N more waiting their turn`。

客户抽屉：头像和名字、所属任务、状态；客户信息几行（Pet、Last visit、History、Lives in、Matched slot、Prefers 等）；`In this task` 时间线，每条可展开看短信气泡、通话要点或录音。

## 4. 文案原文

第 0 周左侧列表（2026-12-14 走查，Live 阶段）：New lead follow-up · Running · 2 in progress / Post-visit review · Running · 2 in progress / Due-for-groom rebooking · Running · 3 in progress / Win back lapsed clients · Running · 3 left today · 73 waiting / Recurring schedule invite · Running · 6 in progress / Fill 15 open slots · Waiting for you · 0 / 15

第 1 周左侧列表（人数取自 Dashboard 任务卡，列表本身未重新走查）：New lead 13 in progress / Review 8 in progress（琥珀 1）/ Rebooking 19 in progress（琥珀 1）/ Win back 10 today · 23 waiting / Recurring 5 in progress / Fill 15 open slots · Done · 9 filled / Fill Taya and Gracie’s open days · Waiting for you（批准后 Approved · starts next Monday）

空档 job 第 1 周详情（按代码，未重新走查）：9 of 15 filled · $1,233；图例 Booked / Passed；People · In progress (0) · Done (31)；行示例 `Yvonne T. · Pippa (Sample) · Booked · Called · answered · booked Tue 3:00 PM with Diver · Diver · Tue PM`、`Craig S. · Bo (Sample) · Opted out · Called · answered · asked not to be called again`。

第 0 周已走查的详情和抽屉（2026-12-14）：

- Win back 详情：Call clients who haven’t booked in 60–365 days；流程图 Trigger（60 days without a booking · skips “No show” · 73 waiting）→ Step 1（Up to 10 a day · Call · Done for today）→ Same day（No answer · Voicemail + text）→ Booked（Straight into the calendar）→ Done（Booked or opted out）；名单行示例：Sam D. · Minnie — Booked — 10:40 AM · Called · answered · booked Thu 9:30 AM with Taya；Patty R. · Loki — Booked — 10:31 AM · Replied YES · booked Wed 11:00 AM with Diver；Earl W. · Bubba — Opted out；Lou G. · Pebbles — Not now；Joan C. · Misty — Handled by Acer。
- 抽屉 · Sam D.：Pet Minnie · Toy Poodle / Last visit 4 months ago with Taya / History 10 visits · used to come every 5 weeks / Lives in Milton / Prefers Call；Call summary：Answered right away · Said she had been meaning to call · Offered Taya · Thursday 9:30 AM; she took it · Booked Thu 9:30 AM · $137 · confirmation text sent。
- 抽屉 · Joan C.：Handled by Acer. Nothing else to do.；12:15 PM Acer called her back · answered her questions；11:05 AM Called · answered · wants to talk to a person · sent to Acer。
- 抽屉 · Erika’s calendar（Needs you，不是客户）：见 05。
- 第 1 周 New lead 详情：流程图 here now 为 Step 1 5 · Day 7 3 · Day 30 2 · Dormant 3；People · In progress (13) · Done (5)；底部 This week: 9 new leads · 3 booked。Rebooking 详情：here now 8 / 6 / 3 / 2；In progress (19) · With a person (1，Nancy R.) · Done (3)；底部 This week: 10 came due · 6 rebooked。

底部：I stop calling for a slot the moment it’s booked. / Protected: 2 clients never contacted · Why（展开：1 whose pets have all passed away · 1 excluded by your tags） / One contact per client every 7 days · 9 AM–7 PM only · every message has an opt-out.

Review 和 Recurring 两项的详情、名单和抽屉**未逐项走查**，内容在 `TASK_DATA`。

## 5. 交互

| 操作 | 结果 |
|---|---|
| 点左侧列表项 | 右侧切到该任务或 job |
| 任务开关 | 首次开启走对话（同 04）；之后直接开 / 停 |
| `Settings` / `Change how this works →` | 打开设置面板 / 重新进入对话（依据代码 `data-settings`、`data-howwork`，未实际点） |
| 点流程图卡 | 名单筛选到这一步，再点取消 |
| 页签、排序 | 切换名单；按任务各自记住 |
| 点名单行 | 打开 / 关闭客户抽屉；Esc 关闭 |
| 抽屉里的时间线条目 | 展开 / 收起内容 |
| With a person 里 Needs you 的人 | 抽屉里有选项按钮，与 Dashboard 同步 |

## 6. 数据与假设

每项任务两套数据：`fresh`（第 0 周刚开启）和 `running`（第 1 周）。所有名字都是虚构样例，带 (Sample)，互不重名。转给 Acer 的事约 1–2 小时模拟时间后自动变成 `Handled by Acer`。样例客户的居住城市是 Alpharetta 一带（Milton、Roswell、Johns Creek、Norcross、Cumming、Suwanee、Duluth），虚构；美容师只用 Erika / Taya / Gracie / Diver。名单是抽样：Review、Rebooking、Win back 的 Done 页签只列出部分人，汇总数靠 `doneTotal` 补足；New lead 的名单和汇总一致（9 进 3 约上）。

## 7. 对应代码位置

- 页面：`renderApList()` 5172、`renderAutopilot()` 5205–5244、`taskDetail()` 4961、`jobDetail()` 5120
- 详情组件（3387–3986）：`taskRows()` 3573、`renderPersonLine()` 3611、`taskParts()` 3631、`patch()` 3690（增量更新，避免闪烁）、`renderTaskDrawer()` 3747、`apView()` 3818、`jobView()` 3827、`queueOf()` 3478
- 数据：`TASK_DATA` 2028–2686，说明注释 1948–1974
- CSS：Autopilot 759–790、任务详情 882–945、抽屉 946–998

## 8. 现状问题与优化线索

- 这一页是全片控件最多的地方：两组列表、开关、流程图筛选、实时条、三个页签、四种排序、五列表格、抽屉。产品文档第 3 节的简洁原则在这里让位给了“能回答任何追问”。
- 左侧列表、流程图、名单页签、Dashboard 任务卡上的人数是四种不同的计数（in progress / here now / today · waiting / done），彼此对得上但需要解释。
- `With a person` 里混着两种事（With Acer 和 Needs you），只靠胶囊颜色区分。
- 第 1 周 job 的 Done 有 31 人，报告里说 9 filled；31 这个数（联系到的人）在别处没有出现过。
- Rebooking 名单里约上的行写 `rebooked … + 3 more visits`，但汇总只算 1 单；抽屉和短信里 Nancy 的事叫 renew / renewal（她是循环客户），同一任务里 rebook 和 renew 两个词并存。（Rebooking 口径待用户决定）
- Win back 抽屉里的 Last visit 4 months ago with Taya 之类的历史是虚构的；Taya 2026-06 才入职，个别样例的“10 visits”和她的在职时间对不上，细看会露馅。
- Short-term jobs 这个组名是界面上唯一保留 “job” 说法的地方，其他地方叫 opening。
- 演示时是否需要主动进这一页讲五项任务的明细，还是只在外呼时路过，决定了这里要保留多少。
