# 03 · Findings（跳步坞 1 · Findings）

## 1. 阶段目的

客户第一次看到“agent 在我的数据里找到了什么、能帮我做什么”：五件每天自动做的事，加一个本周会过期的机会。

## 2. 进入与离开

- 进入：扫描结束自动进入；跳步坞第 2 个点；`?step=1`。
- 离开：点 `Set up Autopilot →` 进入 Dashboard 的设置清单。

## 3. 屏幕内容

单栏卡片，无左侧导航，无聊天栏。顶栏状态 `Ready to set up`。从上到下：

1. 吉祥物 + 标题 + 副标题。
2. 分组标题（循环图标）+ 右侧 `5 ready to set up`。
3. 五张任务卡：彩色图标块、标题、一行好处；右侧大数字 + 小字；行尾 › 箭头（悬停变成 How it works）。
4. 分组标题（闪电图标）。
5. 特色卡：浅橙渐变底，`This week` 标签；左侧标题和说明，中间 15 个小方格（两排，按天分组，浅灰），右侧绿色大金额。
6. 一行 Protected（可展开）。
7. 底部：一行小字 + 主按钮。

进场动效（只播一次）：卡片自上而下依次淡入，数字从 0 滚动，方格依次出现，约 1.5 秒；之后主按钮脉冲一次。

## 4. 文案原文

- 标题：Based on your data, here’s how I can help
- 副标题：I read your clients, visits and calendar. Click any card to see how it works.
- 分组一：Every day, I can run these for you · 5 ready to set up

| 标题 | 好处 | 数字 | 小字 |
|---|---|---|---|
| Follow up with every new lead | So no inquiry goes cold. | 42 | website leads never got a reply |
| Ask for a review after every visit | More 5-star reviews, with nobody chasing. | ~55 | visits a week to ask |
| Rebook clients when they’re due | Keep your regulars on schedule. | 87 | regulars overdue, nothing booked |
| Win back lapsed clients | Bring back clients you’ve already won once. | 83 | haven’t booked in 60+ days |
| Invite regulars to a recurring schedule | Turn repeat clients into standing appointments. | 172 | regulars not on a recurring schedule |

- 分组二：I also spotted something this week
- 特色卡：This week / 15 grooming slots are still open this week / Thursday has only 2 booked — a normal Thursday is 9. / ~$2,055 / at stake this week
- Protected: 2 clients I’ll never contact · Why（展开：1 whose pets have all passed away · 1 excluded by your tags）
- 底部：Nothing is sent until you turn it on. · **Set up Autopilot →**

流程图浮窗（点任意卡）：名字、一句话目的、横排 4–5 张卡。六个都已打开核对：

- New lead follow-up — Get every prospect to a first appointment：Trigger（New lead）→ Step 1（Same day · within 5 min · Call）→ Day 7（No reply, no booking · Text）→ Day 30（Still no reply · Email）→ Dormant（Holidays and events only）
- Post-visit review — Ask for a rating after every visit：Trigger（Visit checked out · ~55 a week）→ Step 1（2 hours later · Text）→ Rated（4–5 stars · link to your Google review page）→ Day 3（No rating · one reminder）→ Done（Low scores go to your office the same day）
- Due-for-groom rebooking — When a dog is due, someone invites them back：Trigger（Due date, no future booking · 87 overdue）→ Step 1（Due date · Text with 2–3 openings）→ Day 7（No reply · Text, new angle）→ Day 30（Still no reply · Email）→ Dormant（Holidays and events only）
- Win back lapsed clients — Call clients who haven’t booked in 60–365 days：Trigger（60 days without a booking · skips “No show” · 83 waiting）→ Step 1（Up to 10 a day · Call）→ Same day（No answer · Voicemail + text）→ Booked（Straight into the calendar）→ Done（Booked or opted out）
- Recurring schedule invite — Invite regulars to a standing 4-week slot：Trigger（3rd visit, no recurring schedule · 6 ready to invite）→ Day 3（After the visit · Text）→ Day 14（No reply · one reminder）→ Done（Joined or no response）
- Fill 15 open slots — Fill this week’s open slots before they expire：Trigger（Open slots in the next 7 days · 15 open）→ Who（Due regulars and lapsed clients · 99 to call）→ Step 1（Call · text if no answer）→ Booked（Into the open slot）→ Stop（Day is full, or the week ends）

## 5. 交互

| 操作 | 结果 |
|---|---|
| 点六张卡中任一张 | 打开只读流程图浮窗；✕、点外面、Esc 关闭 |
| 点 Why | 展开 / 收起 Protected 的两条原因 |
| 点 Set up Autopilot → | 进入 Dashboard（设置清单），显示导航 |

## 6. 数据与假设

42、87、83、172、15、~$2,055（15 × $137）、16 + 83 = 99、周四 2 / 9 为 KLOS 真实数据；~55 为 8 周 440 次到访的周均；Protected 2 = 1 位宠物全部离世的客户 + 1 位标签排除（数仓里离世宠物共 6 只，只在扫描胶囊里出现）；Recurring 浮窗里的 6 ready to invite 是虚构的。逐项出处见 `数据来源对照.md`。

## 7. 对应代码位置

- `renderFindCard()` 4361、`renderPushCard()` 4379、`runCountUps()` 4399、`renderFindings()` 4421–4461
- 浮窗 `renderFlowPopup()` 4079、`renderFlow()` 3348；Protected `renderProtectedFold()` 3375
- 卡片文案在 `FLOWS[*]`（1460–1703）的 find / card 字段；图标 `ICON` 4337
- CSS 359–437；`#setupBtn` → `openSetup()` 2897

## 8. 现状问题与优化线索

- 这一屏和下一屏（设置清单）内容高度重复：同样五行、同样的数字、同样的机会卡。客户连看两遍同一份清单，区别只是多了 Turn on 按钮。
- 一屏七个数字（五个大数字 + $2,055 + 2），超过“最多 3 个数字”的原则；五个大数字的单位各不相同（线索、次/周、人、人、人），不能横向比较。
- 五个大数字现在都是“在你数据里看到的事实”（原来的 < 2 min 承诺已换成 42 条没人回的线索）。
- **Rebooking 口径变了**：卡片写 87 regulars overdue, nothing booked（已过期没约的常客），但流程图仍是 Due date 触发，两者说的不是同一批人（87 是积压，流程是今后每天到期的人）。（待用户决定）
- Recurring 卡片写 172 位，浮窗里写 6 ready to invite，同一张卡两个数。
- **空档卡没有说打给谁**：原来的理由是“住在路线上的流失客”，现在卡片只讲周四空（2 / 9），名单（16 位到期常客 + 83 位流失客）到下一屏才出现，且这 83 位就是 Win back 的同一批人。（待用户决定）
- 800×600 下首屏看不到 Protected 和主按钮，主按钮要滚动才出现（代码里有 “keep the one primary button in view” 的处理，宽屏效果未核对）。
- 浮窗里的流程图是五张卡，信息密度高；Findings 阶段客户是否需要看到 Day 7 / Day 30 这一层，值得讨论。
- `5 ready to set up` 和按钮 `Set up Autopilot →` 让这一屏像“待办清单”，与标题“here’s how I can help”的语气不完全一致。
- 产品文档第 5 节原有的“默认规则一行（Using your defaults…）”现在不在这一屏，已被对话式设置取代。
