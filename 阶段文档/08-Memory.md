# 08 · Memory（跳步坞 6 · Memory）

## 1. 阶段目的

让客户看到 agent 记住了什么：它自己学到的、Kevin 教的、团队（Acer）教的。对应“越用越懂你”。

## 2. 进入与离开

- 进入：左侧导航 Memory（主页面任何时候都能进）；聊天里的 `View Memory` 按钮；跳步坞第 7 个点；`?step=6`（落在第 1 周）。
- 离开：这是最后一步，没有后续。点导航回其他页。

## 3. 屏幕内容

单栏，从上到下：

1. 标题 + 副标题。
2. 一个输入框 + `Teach` 按钮，下面 3 个快捷规则 chip。
3. **Learned automatically**：3 行，每行标题、小字来源、右侧标签。
4. **Taught by Kevin**：列表，最新在上。每行一条规则 + 右侧所属任务标签；最后一行是默认规则（标签 Default）。
5. **Taught by Acer**：有内容时出现。

教一条规则后顶部出现一条确认提示（`memToast`，文案未走查）。

## 4. 文案原文

- Memory / What I know about how you run KLŌS Fine Pet Salon. Teach me anything.
- 快捷 chip：Text first, then call · Keep it short and direct · Always offer the client’s usual groomer first
- Learned automatically：
  - Offer morning drop-offs first — Almost every booking on your calendar starts before noon — Schedules
  - Keep every client with the groomer they ask for — From your visit history and tags, like “Doodle” and “4 weeks client” — Client tags
  - Taya and Gracie, your two newest groomers, have the most open time — Their openings are next on my list — Schedules
- Taught by Kevin（走完整条路径后的样子，最新在上；结构来自 2026-12-13 的走查，文字按现行代码替换，未重新整条走）：
  - If a client says their dog was hurt: stop all messages, and Kevin calls them himself — Reviews
  - First contact: Call, then text — Fill 15 open slots
  - Offer: No offer — Fill 15 open slots
  - Order: Biggest gaps first — Fill 15 open slots
  - Who to call: Due regulars and lapsed clients — Fill 15 open slots
  - Don’t quote prices by text — New lead follow-up
  - Book new clients with: Taya and Gracie first — New lead follow-up
  - When they’re ready to book: Book it — New lead follow-up
  - First contact: Call — New lead follow-up
  - Call first, then text · warm tone — Your defaults for every call and text — Default
- Taught by Acer：We groom big dogs — 90 lb is fine — New lead follow-up
- 跳步坞直达时（2026-12-14 走查）Taught by Kevin 只有两行：When a groomer is full and lapsed clients are waiting, add a Saturday for that groomer — Win-back；以及默认规则那一行。

## 5. 交互

| 操作 | 结果 |
|---|---|
| 输入框 + Teach / 回车 | 加一条规则（`applyRule`）；含 text first / short and direct 之类关键词时改默认渠道或语气 |
| 快捷 chip | 等同于输入那句话 |
| 提示上的关闭 | 清除提示 |

列表里的规则不能在这一页删除（任务的 Extra rules 可在设置面板里删）。

## 6. 数据与假设

三条自动学到的规则有真实依据：几乎所有预约都在 12 点前开始；标签 “Doodle”、“4 weeks client” 真实存在；Taya、Gracie 是最新入职的两位。Acer 那条来自 New lead 脚本里 Marcus T. 问 90 磅大型犬的事件。

## 7. 对应代码位置

- `renderMemory()` 5245–5301
- 数据：`LEARNED` 1885、`QUICK_RULES` 1890、`OFFICE_RULE` 1852；`state.taught`（2753，说明在其上方）
- 写入：`applyRule()` 3026、`addRule` 3023、`setOpt()` 3040（对话里的每个回答）、`remember` 3202（Needs you 的决定）、`learnFromOffice()` 3204
- 表单 `#memForm`（submit 处理在 5505 起）

## 8. 现状问题与优化线索

- **Taught by Kevin 被设置项刷屏**：对话里每答一个问题就记一行（`First contact: Call`、`Offer: No offer` ……），走完两段对话就有 8 行，全是推荐的默认值。真正由店长“教”的只有 `Don’t quote prices by text` 和 Needs you 的决定，被埋在中间。
- 同一页在两条路径下内容差别很大：实际走下来约 10 行，跳步坞直达只有 2 行。讲解人如果用跳步坞演示，这一页很空。
- 列表行的写法不统一：有的是一句完整规则，有的是 `设置名: 值`。
- 这一页是纯列表，没有任何图形，放在全片最后，收尾偏弱；也没有“结束”或“回到开头”的引导。
- 输入框的作用和聊天栏里的输入是同一件事，两个入口。
- 第二条 Learned 说 Keep every client with the groomer they ask for，但 Needs you 的选项里有 Offer them Taya instead，空档外呼也把 Karen（平时找 Erika）匹配给了 Gracie。
- 快捷 chip 改的是“全局默认渠道和语气”（`state.channel` / `state.tone`），而每项任务又各有自己的 First contact 设置，两者的关系界面上没有说明。
