# 08 · Memory（跳步坞 5 · Memory）

## 1. 阶段目的

收尾：agent 记得它学到的和你教的；你可以用自己的话加一条规则，它会先把话问清楚（并指出你没想到的地方），再把规则挂到对应的任务下面。

## 2. 进入与离开

- 进入：左侧导航 Memory；跳步坞第 6 个点；`?step=5`；处理完 Needs you 后聊天里的 `View Memory`。
- 离开：导航或跳步坞；保存规则后的 `See it on Win back lapsed clients →` 跳到 Autopilot 页 Win back 详情。
- 只要在 Memory 页，跳步坞就显示 `5 · Memory`（不管当时开了几项）。

## 3. 屏幕内容

单栏，从上到下：

1. 标题 + 副标题。
2. 输入框（占位 `Tell me a rule in your own words…`）+ `Teach` 按钮；下面一排胶囊：第一个是示例 `Try: “…”`，后面 3 个快捷规则。
3. 保存后在这里出现一条绿色提示条（可关）。
4. **Learned automatically**：3 行，每行标题、小字来源、右侧标签。
5. **Taught by Kevin**：最新在上。每行一条规则 + 右侧所属任务标签；谈出来的规则多一行副文案（当前是否生效）；最后一行是默认规则（标签 `Default`）。
6. **Taught by Acer**：有内容时出现。

## 4. 文案原文

- 标题：Memory / What I know about how you run KLŌS Fine Pet Salon. Teach me anything.
- 胶囊：`Try: “When my schedule is really full for the next month, stop winning back lapsed clients.”` · `Text first, then call` · `Keep it short and direct` · `Always offer the client’s usual groomer first`
- Learned automatically：
  - Offer morning drop-offs first — Almost every booking on your calendar starts before noon · `Schedules`
  - Keep every client with the groomer they ask for — From your visit history and tags, like “Doodle” and “4 weeks client” · `Client tags`
  - Taya and Gracie, your two newest groomers, have the most open time — New clients are offered their openings first · `Schedules`
- Taught by Kevin（`?step=5` 或从 Week 1 过来时）：
  - When a groomer is full and lapsed clients are waiting, add a Saturday for that groomer · `Win-back`
  - Call first, then text · warm tone — Your defaults for every call and text · `Default`
- Taught by Acer：We groom big dogs — 90 lb is fine · `New lead follow-up`

**加规则对话**（示例句触发；聊天栏自动展开；每轮一个问题，第一个选项带 `Recommended`）

1. Happy to. One catch first: **your clients book late** — half of them book 3 days out or less, and 4 days ahead a day is only about 44% booked. So “the next month” never looks full, even in your best weeks. / I’d look at the **next 2 weeks** against how booked you usually are this far ahead. How much busier than usual is “really full”?
   → `20% busier than usual` / `10% busier` / `50% busier — only when slammed`　确认：Got it — 20% ahead of your usual pace is the line.
2. When you hit that, do I stop everything, or just stop starting new conversations? A few lapsed clients will be mid-conversation with me.
   → `Stop new outreach only` / `Stop everything`　确认：Good — anyone already talking to me still gets an answer.
3. And when it calms down — do I start again on my own, or check with you first?
   → `Resume on your own` / `Ask me first`　确认：Will do — I’ll pick it back up as soon as you drop under the line.
4. Last one. Should the same go for the other tasks that fill your calendar? I’d keep it to **Win back**: new leads go cold within hours, and regulars who are due are the ones you can’t afford to skip. Lapsed clients can wait a few weeks.
   → `Only Win back` / `Rebooking and Recurring too`　确认：Agreed.

**复述**：Here’s the rule as I understand it: / **When** the next 2 weeks are booked 20%+ ahead of your usual pace / **Then** I stop starting new Win back conversations — open ones get finished. Resumes on its own when you drop back under. / Right now you’re at 71% of your usual pace, so nothing changes today. → `Save rule` / `Change something`

**保存后**

- 聊天：Saved. Not active right now — the next 2 weeks are at 71% of your usual pace. I’ll tell you in your weekly report whenever it kicks in. + `See it on Win back lapsed clients →`
- 绿色提示条：Rule saved — it’s on Win back lapsed clients. · `See it on Win back lapsed clients →`
- Taught by Kevin 第一行：When the next 2 weeks are booked 20%+ ahead of your usual pace, stop starting new Win back conversations — open ones get finished. Resumes on its own when you drop back under. / 副行 Not active right now — the next 2 weeks are at 71% of your usual pace / 标签 `Win back lapsed clients`
- Win back 任务详情顶部出现 `Your rules` 卡（见 `09`）。

**普通规则**（不匹配对话条件的任何一句话）：直接存成一条，提示条 `Saved: “…”`；从聊天栏里输入时 agent 回 Got it, I’ll remember that. You can see it in Memory.

## 5. 交互

| 操作 | 结果 |
|---|---|
| 点 `Try: “…”` 胶囊 | 把示例句填进输入框，不提交 |
| 输入框 + `Teach` / 回车 | 文本同时含（full / busy / booked / packed / slammed）和（win back / winning back / lapsed / inactive）→ 聊天栏展开，进入四问对话；否则直接存成普通规则 |
| 聊天栏输入框里打同样的话 | 同上 |
| 对话中的选项按钮 | 进入下一问；对话中打字会得到 Pick whichever option is closest — you can still change it before I save anything. |
| `Change something` | 从第 1 问重来 |
| `Save rule` | 保存；再走一遍对话会替换这条规则，不会出现两条 |
| 快捷规则胶囊 | 等同于输入那句话；含 text first / short and direct 之类关键词时改全局默认渠道或语气 |
| 提示条的 ✕ | 关闭提示 |

规则的保留：切导航、点跳步坞 1–5 都保留；跳到第 0 步或刷新后清空。列表里的规则不能在这一页删除（任务的 Extra rules 可在设置面板里删）。

第 4 问选 `Rebooking and Recurring too` 时，规则标签是 `3 tasks`，同一张卡也出现在另外两项任务下面（按代码，未逐个点）。

## 6. 数据与假设

- 三条自动学到的规则有真实依据：几乎所有预约都在 12 点前开始；标签 “Doodle”、“4 weeks client” 真实存在；Taya、Gracie 是最新入职的两位。
- Acer 那条来自 New lead 脚本里 Marcus T. 问 90 磅大型犬的事件；Kevin 的 Saturday 那条来自 Erika 的 Needs you 决定（跳步直达时按预置已选）。
- 加规则对话：提前量中位数 3 天、提前 4 天时一天只约上约 44% 是 KLOS 的真实口径；**71%（未来两周相对往常同提前量的预约进度）和 10% / 20% / 50% 三个阈值是造的**，页面其他地方没有与之对应或矛盾的数字。都在 `RULE_TALK`。
- 规则只是展示：不会真的暂停 Win back 的模拟（当前 71% 本来也不触发）。

## 7. 对应代码位置

- `renderMemory()` 4417（`taughtRow` 4419；输入框 `#memInput`、表单 `#memForm`、`data-fillrule` / `data-quickrule` 胶囊）；submit 处理 4613
- 数据：`LEARNED` 1595、`RULE_TALK` 1603、`QUICK_RULES` 1637、`OFFICE_RULE` 1565；`state.taught`
- 规则对话：`ruleFrom()` 2603、`ruleTalkStart()` 2618、`ruleTalkAsk()` 2625、`ruleTalkSum()` 2633、`ruleTalkSave()` 2640、`needsTalk` 2652；`state.chat.talk`；`chatSubmit()` 2870
- 写入：`applyRule()` 2586、`addRule` 2583、`rulesOf` 2582、`setOpt()` 2675（设置对话里的每个回答）、`remember` 2827（Needs you 的决定）、`learnFromOffice()` 2829
- 跳步保留规则：`jumpToStep()` 2498 里的 `mine`
- CSS `.toast-msg` 768

## 8. 现状问题与优化线索

- **规则只是展示**：保存后不会真的暂停 Win back；也没有办法演示“触发后是什么样”（71% 低于阈值）。（待用户决定是否需要一个已触发的状态）
- **阈值的说法不够直白**：“比往常同提前量多订 20%”（20% ahead of your usual pace）需要解释；71% 是造的。是否换成真实数，或换成更直白的口径（如“未来 7 天空位少于 N 个”），未定。（待用户决定）
- **Taught by Kevin 被设置项刷屏**（已验证）：设置对话里每答一个问题就记一行（`First contact: Call`、`When they’re ready to book: Book it`、`Book new clients with: Taya and Gracie first`），细聊一项就多 3 行，都是推荐的默认值；真正“教”的 `Don’t quote prices by text` 混在其中。
- **两条路径下内容不同**：从欢迎页一路点下来（且不经跳步坞）会有上面那些设置行；用跳步坞到 Week 1 再进 Memory，设置行和设置对话里顺口加的规则（如 `Don’t quote prices by text`）都被重置，只剩 Saturday 那条和默认规则（在 Memory 里谈出来的规则不受跳步影响）。讲解人按现在的路线（必须用跳步坞进 Week 1）看到的是后者。
- 列表行写法不统一：有的是完整规则，有的是 `设置名: 值`。
- 两条“满了怎么办”的规则并存：Saturday 那条是单个美容师满，新规则是全店档期满。不矛盾，讲解时要区分。
- 第二条 Learned 说 Keep every client with the groomer they ask for，而 Erika 那件 Needs you 的选项里有 `Offer them Taya instead`。
- 任务卡（Dashboard / Set up）上不显示规则，只在任务详情和 Memory 里显示。
- 输入框和聊天栏输入是同一件事的两个入口。
- 快捷规则改的是全局默认渠道和语气，而每项任务各有自己的 First contact 设置，两者关系界面上没有说明。
- 这一步是全片最后一屏，保存规则后没有结束语或回到开头的引导。
- 未逐个点的路径：`Change something` 重走、`Ask me first`、`Stop everything`、`10%` / `50%`、`Rebooking and Recurring too`。1024 及以下宽度没看。
