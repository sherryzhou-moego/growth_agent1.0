# 09 · Autopilot 页与任务详情（无独立跳步，贯穿 04–08）

## 1. 阶段目的

回答客户的追问：“这项任务到底在干什么？现在有谁在里面？它跟他们说了什么？它守哪些规则？”

## 2. 进入与离开

- 进入：左侧导航 Autopilot；Dashboard / Set up 上点任意任务卡；周报小卡里的 `See everyone →`；Needs you 的对象名；Memory 保存规则后的 `See it on Win back lapsed clients →`。
- 离开：左侧导航或跳步坞。

## 3. 屏幕内容

页面底色是白色（和其它页一样）。整页不用“框套框”，靠三层底色分层：白色页面 → 暖灰面板（步骤卡、People 列名行、提示条、`Your rules` 卡）→ 更深一档的灰（Trigger 卡、未选中页签）；只有 People 表保留 1px 外框。标题 `Autopilot`，副标题 `Everything Growth Agent runs for you.`

**顶部页签**：一行五个胶囊，1280 宽排一行。页签没有描边，未选中是灰底。运行中的任务：名字 + 此刻进行中的人数（选中的页签是橙色实心；有人等老板处理时人数变琥珀）。未运行：名字前一个点——空心 = Not on yet，实心灰 = Paused。

**详情**（没有外框、阴影和内边距，直接排在页签下面），从上到下：

1. 任务名（20px）+ 状态胶囊（绿点 `Running` / 灰点 `Paused` / 空心点 `Not on yet`）+ 一句目的；右侧 `Settings` 和开关（`On`）。
2. **Your rules**（只在该任务有规则时出现）：每条规则一张灰卡，右上 `Added by you`。在 Memory 里谈出来的规则分 When / Then 两行，底部一行当前状态；设置对话里顺口加的规则显示原话。
3. **流程图**：每一步一张无描边的卡，图标块按步骤内容自动取（电话 / 短信 / 邮件 / 休眠 / 对勾），右上角是此刻的人数和说明（`here now`、`waiting`、`left today`、`waiting on a reply`）。此刻有人的步骤整张卡是浅橙底（图标块白底橙图标）；没人的是暖灰底，人数显示浅灰的 `0`。Trigger 是更深一档灰底的“入口”卡。步骤之间是细线。点一张卡可把名单筛到这一步。
4. **People 名单**：页签 `In progress (n)` · `With a person (n)`（有才出现）· `Done (n)`；右上 `Sort: Latest activity ▾`（Latest activity / Name A–Z / Step / Next action）。每行：头像、客户 · 宠物 (Sample)、步骤胶囊（灰）或结果胶囊、最新一条（时间加粗）、下一步。最多列 8 行，之后 `+N more`；Win back 末尾有 `N more waiting their turn`。约上的行左侧一条绿线；刚变动的行闪一下浅橙。
5. 底部一条暖灰底提示条（纯文本，没有链接）：运行中第 0 周 `Starts today.` / `Started Monday. First results come in your weekly report.`，第 1 周是本周结果（`This week: …`）。未开启和暂停时没有这一条。
（页脚原有的一行灰字护栏说明已删；护栏只在设置面板的 `Always on: …` 里。）

没有 Live 横条、时钟、Demo speed，也没有 Protected 一行。

**客户抽屉**（点名单行）：头像和名字、所属任务、状态一行（如 `With Acer since Sun 8:40 PM`）；客户信息几行（Pet、Last visit、Groomer / Schedule、Lives in、Prefers 等）；`In this task` 时间线，最新一条默认展开，可看短信气泡、通话要点、Details。

**颜色规则**（全站共用组件都遵守）

- 橙色只表示“现在在哪”：当前页签、各任务此刻的人数、此刻有人的步骤、当前选中的步骤筛选、刚变动的行或卡、数字跳动。
- 绿色只表示“成了 / 在运行”：`Running` 状态点、`On` 开关、`Booked` 等成功结果、行左侧绿线、动态里的绿点。
- 其余灰阶：步骤胶囊、`Paused` / `Not on yet`、`Opted out` 等其他结果、`Your rules` 卡、`Added by you`、底部说明。
- 两个例外：琥珀 = Needs you；蓝灰 = 在团队手里（`With Acer`）。品牌橙主按钮不受约束。
- 共用范围：流程卡（Findings 浮窗、设置面板、本页；前两处没有人数，都是暖灰底无描边）、状态胶囊（本页标题旁、Dashboard / Set up 任务卡）、事件高亮（名单行和 Dashboard 任务卡）。任务识别色（橙 / 金 / 绿 / 紫 / 灰蓝图标块）只在 Findings 和任务卡上保留。

## 4. 文案原文

**第 0 周（Live 步，加速一段时间后）**

- 页签：New lead follow-up 3 · Post-visit review 1 · Due-for-groom rebooking 2 · Win back lapsed clients 1 · Recurring schedule invite 5（人数随模拟变化）
- New lead follow-up · Running · Get every prospect to a first appointment · Settings · On
  - Your rules：“Don’t quote prices by text” · Added by you（只有设置对话里加过才有）
  - 流程：Trigger（New lead）→ Step 1（Same day · within 5 min · Call · `3 here now`）→ Day 7（No reply, no booking · Text · `0`）→ Day 30（Still no reply · Email · `0`）→ Dormant（Holidays and events only · `0`）
  - In progress (3) · Done (2)；行示例：`Troy N. · Sunny (Sample) · Step 1 · Mon 11:16 AM · Called, no answer · left voicemail + text · Text on Day 7 · Mon`
- Win back lapsed clients · Running · Call clients who haven’t booked in 60–365 days
  - 流程：Trigger（60 days without a booking · skips “No show” · `N waiting`；`· skips “No show”` 跟设置面板 Skip 区的 `No-show tag` 胶囊走，删掉胶囊就不显示）→ Step 1（Up to 10 a day · Call · `N left today` / `Done for today`）→ Same day（No answer · Voicemail + text · `N waiting on a reply`）→ Booked（Straight into the calendar）→ Done（Booked or opted out）
  - 行示例：`Zach T. · Mia (Sample) · Same day · 4:15 PM · Called, no answer · left voicemail + text · Call again · in 7 days`；末尾 `42 more waiting their turn`
- 底部：Started Monday. First results come in your weekly report.
- （页脚护栏行已删）

**第 1 周**

- 页签：New lead 13 · Review 7 · Rebooking 18 · Win back 32 · Recurring 4（刚到达时，随模拟变化）
- Win back：Trigger `23 waiting` · Step 1 `6 left today` · Same day `26 waiting on a reply`；In progress (32) · Done (28)；行示例 `Jill N. · Oreo (Sample) · Same day · Sat 11:10 AM · Called, no answer · left voicemail + text · Call again · Sat`；`Kevin Y. · Trixie (Sample) · Step 1 · Waiting their turn · Call · Today 10:15 AM`
- Win back 的 Your rules（在 Memory 保存规则后）：When the next 2 weeks are booked 20%+ ahead of your usual pace / Then stop starting new Win back conversations — open ones get finished. Resumes on its own when you drop back under. / Added by you / Not active right now — the next 2 weeks are at 71% of your usual pace
- Post-visit review：Trigger（Visit checked out · `~55 a week`）→ Step 1（2 hours later · Text · `5 here now`）→ Rated → Day 3（No rating · one reminder · `2 here now`）→ Done（Low scores go to your office the same day）；In progress (7) · With a person (1) · Done (47)；With a person：`Tom H. · Rex (Sample) · With Acer · Sun 8:40 PM · Rated 1 star · says Rex was hurt · sent to Acer`；底部 `This week: 21 rated · 2 low scores handed off`
- Due-for-groom rebooking：here now 8 / 6 / 3 / 2；In progress (19) · With a person (1) · Done (3)；With a person：`Nancy R. · Daisy (Sample) · With Acer · Sun 4:20 PM · Asked to keep the old price · sent to Acer`；底部 `This week: 10 came due · 6 rebooked`
- Tom 和 Nancy 的抽屉内容见 `07` 第 4 节。

**设置面板**（点右上角 `Settings`，唯一入口；已开启时底部是 `Changes apply from the next contact.` · `Done`）：内容同 `04` 第 4 节。Review 的面板：Send happy clients to（Google / Facebook）· Low scores go to（Acer (office) / Kevin）· Ask（2 hours after the visit / Next morning）· Reminder（Once, on Day 3 / None）· Skip（`First visits` · `Complaint or refund`，见 `04` 第 4 节）· Extra rules · 话术（默认一条，可 `+ Add your own`，见 `04` 第 4 节）`Text, 2 hours after the visit · example for Priya S. · Nala (Sample)`：“Hi Priya, hope Nala is settling back in at home. How did we do today? Reply with a number from 1 (not good) to 5 (great).”

New lead 和 Recurring 的第 1 周详情、暂停态和未开启态本轮没有重新点开。

## 5. 交互

| 操作 | 结果 |
|---|---|
| 点页签 | 切到该任务 |
| 任务开关 | 首次开启走对话（同 `04`）；之后直接开 / 停 |
| `Settings` | 打开设置面板；改动从下一次联系起生效 |
| 点流程图卡 | 名单筛到这一步（橙色描边），再点取消 |
| 名单页签、排序 | 切换名单；按任务各自记住 |
| 点名单行 | 打开 / 关闭客户抽屉；Esc 关闭 |
| 抽屉里的时间线条目 | 展开 / 收起内容 |
| With a person 里的 Erika’s calendar（第 0 周，未决定时） | 抽屉里有三个选项按钮，与 Dashboard 的 Needs you 同步 |

加速只在跳步坞（`⏩ Speed up`）。

## 6. 数据与假设

- 每项任务两套数据：`fresh`（第 0 周刚开启）和 `running`（第 1 周）。所有名字都是虚构样例，带 (Sample)，互不重名。
- 转给 Acer 的事约 1–2 小时模拟时间后自动变成 `Handled by Acer`；Tom 和 Nancy 两件在第 1 周保持 `With Acer`（未关闭）。
- 样例客户的居住城市是 Alpharetta 一带，虚构；美容师只用 Erika / Taya / Gracie / Diver。
- 名单是抽样：Review、Rebooking、Win back 的 Done 页签只列部分人，汇总数靠 `doneTotal` 补足；New lead 的名单和汇总一致（9 进 3 约上）。
- Your rules 里的规则只是展示，不改变模拟（见 `08`）。

## 7. 对应代码位置

- 页面：`renderApList()` 4367、`renderAutopilot()` 4384、`taskDetail()` 4332（含 `rules` part）、`renderTaskRules()` 2655
- 详情组件（2960–3512）：`getSim()` 3020、`queueOf()` 3049、`taskRows()` 3144、`renderPersonLine()` 3182、`taskParts()` 3201、`patch()` 3242、`renderTaskDrawer()` 3298、`apView()` 3369、`taskStats()` 3393
- 流程图：`renderFlow()` 2930、`FLOW_ICO` 2914、`flowIcon()` 2922；状态 `flowStatus()` 2407
- 数据：`TASK_DATA` 1760 起，说明注释 1682–1707；结局 `OUTCOME` 1729
- CSS：状态胶囊 `.tag.st` 245、流程卡 637–660（`.flow-card.has` 647）、Autopilot 732–783（`.ap-tab` 738、`.ap-detail` 756、`.ap-rule` 765）、任务详情 / 名单 / 抽屉 784–893（`.pp-panel` 793）

## 8. 现状问题与优化线索

- 这一页是全片控件最多的地方：页签、开关、流程图筛选、三个名单页签、四种排序、多列表格、抽屉。简洁原则在这里让位给了“能回答任何追问”。演示时是否主动进来讲，决定了这里要保留多少。
- 页签、流程图、名单页签、Dashboard 任务卡上的人数是四种不同的计数（进行中 / here now / today · waiting / done），彼此对得上但需要解释。
- **没有时钟，文案却依赖“现在”**：`Started Monday`、`Call · Today 10:15 AM`、`6 left today`、名单里只写时刻不写星期的行（`4:15 PM`）与写了星期的行（`Sat 11:10 AM`）并存。（待用户决定）
- **规则只是展示**：Win back 挂着“档期满就暂停”的规则，但不会真的暂停。（待用户决定）
- **Reviews 第 1 周**：底部写 `2 low scores handed off`，With a person 里还有 Tom 的 1 星，没算进去；`Low scores go to` 设成 Kevin 时 Tom 一行显示 `With Kevin` 而文字仍是 `sent to Acer`（已验证，见 `07`）。
- **Erika**：第 0 周 Win back 名单里 Glenn K. 约到 `Tue 2:00 PM with Erika`，随后 Erika’s calendar 说她排满 3 周（见 `05`）。
- Rebooking 名单里约上的行写 `rebooked … + 3 more visits`，汇总只算 1 单。（Rebooking 口径待用户决定）
- Win back 抽屉里的历史是虚构的；Taya 2026-06 才入职，个别样例的到访次数和她的在职时间对不上，细看会露馅。
- **本页样式在文档同步期间被另一个 session 连续改了三轮**（底色改回白色 → 去掉框套框改分层底色 → People 表外框留下）。上面第 3 节是按那个 session 的记录和当前 CSS 写的，没有重新截图；未开启态、暂停态、`Your rules`、Findings 浮窗和设置面板里的步骤卡在新样式下都没人看过。
- 聊天栏打开时页面变窄，页签会折成两行、流程卡横向滚动；1024 及以下宽度没核对。
- 通话中的行（绿色波形）这套 live call 残留代码已清掉（`callPill`、`ps.call`、`event.call`、`.pp-call`、`.pp-live`、`.pp-row.calling`）；现在名单里和电话有关的只有第 9 节的录音回听。
- 结构变型的探索在 `autopilot-变型/`（未落地）。

## 9. 样例：打通并约上的电话（Ryan C. · Cooper，可回听）

New lead 名单里唯一一例“电话打通、当场约上”的客户，用来讲三件事：下班后也接得住（6:37 PM 进来，2 分钟后打过去）、会对话、把新客排给有档的 Taya。

- **样例客户**（虚构）：Ryan C. · Cooper (Sample)，Golden Retriever，Alpharetta。`Asked for: Full groom · website form, left half-way`，`Came in: Tuesday 6:37 PM, after hours`（第 1 周是 `Last Tuesday …`）。他替换了原来的 Calvin S. · Ruby（同样是周二约上的那一位），所以第 1 周仍是 9 进 3 约上、$411。
- **时间线**：Tue 6:37 PM `New lead · website form, left half-way` → Tue 6:39 PM `Called · answered · booked Thu 10:30 AM with Taya`。第 0 周脚本里这两条在周二，所以 `?step=3`（周三下午）时已经发生；`?step=4` 在 Done 里。
- **名单行**：`Ryan C. · Cooper (Sample) · Booked · Tue 6:39 PM · Called · answered · booked Thu 10:30 AM with Taya ▶ 1:05`。`▶ 1:05` 是灰色小胶囊（`.pp-rec`）。Done 页签按 Latest activity 排序时，有录音的行排第一。
- **抽屉**：那条通话记录默认展开，从上到下是 `Call summary`（Picked up 2 minutes after he left the booking form / Booked Thu 10:30 AM with Taya · Full Groom / $25 new-client offer applied · $137 before the offer / Confirmation text sent）→ 播放器（播放 / 暂停、可拖动进度条、`0:00 / 1:05`）和逐句文字稿（`Growth Agent` / `Ryan`，播放时当前句浅橙底并跟随滚动，点某一句从那句开始播）→ 确认短信气泡。播放器是深灰色，只有当前句用橙色。不自动播放；关抽屉、收起这条记录、切页或切步骤都会停。
- **演示点击路径**：`?step=3` 时 Dashboard 的 New lead 任务卡最新动态就是这一条 → 点任务卡进 Autopilot 页 → `Done (3)` → 第一行 Ryan C. → 点播放键（共 4 次点击）。`?step=4` 时：左侧 Autopilot → New lead follow-up → `Done (5)` → 第一行 → 播放。
- **通话文字稿原文**（65.97 秒）：

- **Growth Agent**：Hi, is this Ryan? This is the AI assistant at KLŌS Fine Pet Salon. You just started a booking on our website for Cooper, so I’m calling to help you finish it. Is now a good time?
- **Ryan**：Oh, wow, that was quick. Yeah, sure. I got stuck on the form. How much is a full groom for a golden?
- **Growth Agent**：For a Golden Retriever Cooper’s size, a Full Groom is $137, and as a new client you get $25 off the first one.
- **Ryan**：Okay. And how long does it take?
- **Growth Agent**：Plan on about three hours. We groom one dog at a time, and we’ll text you as soon as he’s ready.
- **Ryan**：Nice. Can I pick the groomer?
- **Growth Agent**：Of course. Taya has Thursday at 10:30, and Gracie has Friday at 2:00. Both are wonderful with big, fluffy coats.
- **Ryan**：Let’s do Thursday with Taya.
- **Growth Agent**：Done. Cooper is booked with Taya this Thursday at 10:30 for a Full Groom, with your $25 new-client offer applied. I’ll text you a confirmation right now.
- **Ryan**：Perfect. Thanks.
- **Growth Agent**：Thank you, Ryan. We look forward to meeting Cooper.

- **音频来源**：本机 macOS `say` 合成（Growth Agent = Samantha，Ryan = Daniel），不是真人，也没有用旧版 Four Pretty Paws 的录音。普通合成声，机械感明显。脚本、逐句时间戳和替换方法在 `演讲稿/new-lead-call-script.md`；换音频只改 `CALL_AUDIO_LEAD`、`CALL_REC.lead.dur` 和 `CALL_REC.lead.lines` 的起始秒。
- **跟随设置**：`First contact` 设成 Text 时，这一条变成 `Replied · booked Thu 10:30 AM with Taya`（短信往来，没有录音）。录音内容是固定的：默认设置之外（不开新客优惠、不优先 Taya / Gracie）时，录音里仍会说 $25 和 Taya。
- **连带变化**：第 0 周周中（`?step=3`）New lead 约上数从 1 变 2（Becca + Ryan），Done (2) → Done (3)，Dashboard 的约上数和金额各多一单（+$137）。第 1 周数字不变。
- **代码**：数据 `ryan`、`ryanCall`、`ryanText`（`TASK_DATA.lead` 前）；录音 `CALL_AUDIO_LEAD`、`CALL_REC`（`TASK_DATA` 前）；历史 body part `['rec', id]`；播放器 `recPlayer()`、`recSync()`、`renderCallRec()`、`recMark()`（`renderEntryBody()` 前）；排序 `hasRec`（`taskRows()`）；点击 `[data-recplay]` / `[data-recline]` / `[data-recseek]`；CSS `.pp-rec`、`.call-rec`、`.cr-*`。
- **没核实**：“after hours”——KLOS 的营业时间文档里没有，6:37 PM 是否算下班后需要确认；“about three hours”、$137 作为 Golden 的 Full Groom 报价、Gracie 周五 2:00 的空档都是虚构；KLŌS 的读音按 “Close” 合成。

