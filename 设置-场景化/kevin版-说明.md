# Kevin 版 Set up 原型 · 说明

2026-12-14。原型文件 `kevin版.html`，按 `Kevin版-执行方案.md` 做，依据是 `Kevin版-自定义项方案.md`。只是设计探索，没有改主 demo、阶段文档、产品文档和演讲稿。

## 1. 怎么打开

内置浏览器打不开 `file://`。在 `growth-agent-demo-v2/` 目录起服务，用完关掉：

```bash
python3 -m http.server 8791 --bind 127.0.0.1
```

访问 `http://127.0.0.1:8791/设置-场景化/kevin版.html`。直接在系统浏览器里双击打开也可以。

建议的走法：停在 Rebooking 页签，在右侧聊天栏依次答三问（第一问可以打字）→ 看面板对应行高亮 → `Turn on` → 点 `Win back lapsed clients` 胶囊跳到下一个页签。面板里的 Skip、Your words、`N more set from your data`、右下角 `Quiet hours and pause dates` 都可以点。

## 2. 和 `设置-场景化/index.html` 的差别

| | `index.html`（旧） | `kevin版.html` |
|---|---|---|
| 页签顺序 | New lead 在前 | Rebooking → Win back → New lead → Recurring → Review |
| Settings | 每任务 4–5 行通用参数 | 每任务 1–2 行"划线"的问题，其余收进 `N more set from your data` |
| Extra rules | 一组自由规则 | 换成 **Skip**：预填胶囊可删，可用一句话加，下面写明"跳过不等于忘掉" |
| 话术 | 只有示例 | 一条示例话术，右侧灰字 `Written from your past messages`；`+ Add your own` 可以加一条自己的，两条单选（第三轮简化，见第 8 节） |
| 护栏 | 一行灰字 | 灰字改写（主动联系的时段和回复分开说）+ `Quiet hours and pause dates` 浮层 |
| 聊天 | 没有 | 右侧 380px 聊天栏；Rebooking 有完整六步对话并同步面板 |
| 打开后 | 页签上 `● on` | 另加面板标题旁绿色 `Running` |

## 3. 采用的假设（用户还没逐条表态）

1. 页签顺序和默认选中：Rebooking → Win back → New lead → Recurring → Review。
2. Win back 默认文字优先，没回再打电话。
3. 重叠的 workflow 按"并存，Agent 接在后面"展示；184 位按"邮件 + 取狗时补同意"展示。**这两条没有产品依据**（Agent 能否接手 workflow 发出后的回复、未同意营销短信的客人能否用邮件触达，都未确认）。
4. 低分默认给 Kevin；Jason 的老客默认介绍 Diver。

## 4. 规格没写、我自己定的

和规格不一致的只有第 1 条，其余是补空白。

1. **Recurring 的流程卡**：规格里默认项的卡是 `Left without one → Text`，这样默认项和 `Both` 没有区别。改成默认项 `Left without one → Back on your list next visit`，选 `Both` 才是 `Text`；选 `I text them` 时去掉 `In today`，换成 `After the visit → Text`。
2. Rebooking 选 `Replace it`：Trigger 卡变成 `Due, nothing booked · Text in your words`，话术标题变成 `Text, when the dog is due`。选 `Call list for Acer`：184 那张卡写 `On Acer’s call list each morning`。
3. Rebooking 选 `Only clients it can’t reach` 时话术标题换成邮件；再配 `Call list for Acer` 或 `Leave them` 时 Agent 不发消息，话术位置换成一张灰色说明卡。
4. Win back 的 `First contact` 三个选项各自的流程卡和话术标题；`Introduce Taya or Gracie` 的话术里用 Taya；选 `Leave them to me` 时流程卡末张写 `Jason’s 11 wait for you`，Skip 里多出的胶囊点 ✕ 等于把这一行改回 `Introduce Diver`。
5. New lead 新增的两个选项（`Wait until morning`、`Let them choose`）的流程卡和话术。
6. Recurring 第二行（Erika 的档）体现在 `Joined` 卡上；Review 的那一行体现在 `Not happy` 卡上（You / Acer）。各任务 `Done` 卡下面的小字是我补的。
7. （第三轮已删除来源胶囊，本条作废）来源胶囊高亮：Rebooking 和 Recurring 用第 1 条，Win back 第 2 条，New lead 和 Review 第 4 条。Recurring 和 Review 其实没有直接对应的来源，是凑的。
8. 加自己的话术（现在是 `+ Add your own`，见第 8 节）：学到的内容五个面板共用；加了一个 `Use an example` 按钮，方便演示时不用打字。给 Kevin 的提示卡（Recurring 默认项）没法换开头，学完后在末尾加一句 `Say it your way: …`。
9. 聊天里"哪些对话交回给你"的回答在 Settings 最上面有一行只读的 `Conversations that come to you`（第二轮补的，见第 7 节）。后两个胶囊的回话、非推荐选项的回话、小结随选择变化的写法都是我补的。
10. 聊天输入框：第一问任何输入按第一个胶囊处理（规格）；第二、三问打字只提示去点选项；其它页签打字只回一句提示。面板里直接点 `Turn on` 时聊天直接跳到"已打开"那句。打开后的 `Next: …?` 五个任务都有（规格只写了 Rebooking → Win back）。
11. 删掉 Quiet hours 的胶囊时，护栏灰字里的 `Mon–Sat` / `9 AM–7 PM` 跟着变；Pause dates 不进护栏文字。
12. `Not now`、右上角 ✕、打开后的 `Done` 都是跳到下一个页签（沿用旧原型）。
13. 聊天栏头像用了一个简单的星形图标，没有搬主 demo 的吉祥物 SVG。

## 5. 虚构内容

- 样例客人和话术：Dana K. / Biscuit、Alicia W. / Milo、Renee L. / Poppy、Megan P. / Waffles、Brett S. / Juno、Priya N. / Olive，以及所有时间档（Thursday 10:30 AM 等）。Brett 的"22 次"取自数据说明里的例子，名字是虚构的。
- `Dec 24–26` 的暂停日期。
- Skip 里的 `2 or more no-shows`：人数未知，所以没写数字。`Got your Abandoned Booking message today`、Review 的两条也没有人数。
- `Use an example` 填入的那条消息，和学完后的开头 `Good morning! We wanted to reach out personally —`。
- "5 天没约上再跟进"的 5 天、"7 天没约上"的 7 天是方案里定的数，不是数据。

真实数字（1,109、321、131 → 32、184、83、126、Jason 11、13、40、22、25、标签人数 3 和 5）出处见执行方案第 7 节，本次没有重新核对。

## 6. 验证了什么、没验证什么

验证过（内置浏览器，本地 http 服务，控制台无报错）：

- 1280 宽：Rebooking 聊天全程（第一问打字、第三问选非推荐项、`Change something`、`Turn on`、跳到 Win back）；五个页签每一行设置的每个选项，流程卡和话术按预期变；Skip 删和加；`N more` 展开；Quiet hours 浮层开、删、加日期、关；Add another 到"Learned from 5"。
- 1440 宽：Rebooking 聊天按推荐项走完六步，五个页签切换，浮层打开，截图看过布局。

- 第二轮（见第 7 节）：1280 宽下五个页签的 `Review the list` 各点了一遍，聊天胶囊宽度正常。

没验证：

- 第二轮的改动没有在 1440 宽下重看。

- 交互是用脚本触发点击验证的，真实鼠标只看了截图，没有逐个手点；键盘操作只做了 Esc 关浮层的代码，没有实测。
- 低于 1280 宽、手机宽度没看；聊天栏固定 380px，不会收起。
- 字体 Manrope 从 Google Fonts 加载，断网时会退回系统字体。

## 7. 第二轮改动（2026-12-14，用户追加）

1. **Skip 加 `Review the list`**（五个面板都有）。按钮在输入框下面，旁边灰字是人数；点开在面板内展开名单：搜索框（按客人名或宠物名过滤）、每行客人 · 宠物 (Sample) + 一条相关信息 + `Skip`，底部 `Showing 10 of 83` 和那句"跳过不等于忘掉"。
   - 点 `Skip`：该行变灰显示 `Skipped · Undo`；Skip 胶囊里多一个 `N clients you picked`（点 ✕ 全部恢复）；按钮旁人数减少（83 → 82）。
   - 已被规则胶囊覆盖的人直接显示为灰色并写原因（如 `Skipped · in your Lapsed flow`），没有 Skip 按钮；删掉那个胶囊，这一行就恢复。Win back 选 `Leave them to me` 时，三位 Jason 的客人同步变灰（`Skipped · Jason’s former clients`）。
   - 人数：Win back 83、Recurring 40 来自数据；Rebooking `16 clients`、New lead `9 leads this week`、Review `55 visits this week` 是发起 session 给的口径（说是主 demo 现有口径），**我没有去主 demo 里核对**。
   - 自己定的：按钮旁的人数只减手动剔除的人，不减规则胶囊覆盖的人（否则 126 位 7 月停用的客人会把 83 减成负数）；用一句话加的自定义规则不会让名单里的人变灰（原型不解析那句话）；New lead 只造了 8 行（共 9 条），其余各 10 行；New lead 和 Review 的名单底部仍写 `Skipped clients…`，没有按 leads / visits 改词。
   - 虚构：名单里所有客人、宠物、日期、次数、美容师都是虚构的。部分名字与话术样例一致（Dana K.、Alicia W.、Renee L.、Megan P.、Brett S.、Priya N.）。
2. **`Conversations that come to you`**：Settings 最上面一行只读，五个面板同文。默认 `Price, complaints, an injured dog, anyone who asks for you`；聊天里选 `Just complaints` 变 `Complaints only`，选 `Nothing — Acer first` 变 `Nothing — Acer first`，回答时高亮。面板里不能直接改，只能在聊天里答。
3. **New lead 下班后话术的 B 版**：周五 6:38 PM 的两条（`Reply and offer times`、`Reply, Acer books at 9 AM`）学完后开头是 `Good evening — we wanted to reach out personally. It’s the AI assistant…`；`Wait until morning`（周六 9:00 AM）仍是 `Good morning!`。

## 8. 第三轮改动（2026-12-14，用户觉得 Your words 太复杂）

- 去掉四个来源胶囊、`Learned from 4 of your messages` 和 `Your words` 小标题。这一区现在的标题就是场景说明那行（如 `Text, 5 days after your reminder · example for Dana K. · Biscuit (Sample)`），右侧小灰字 `Written from your past messages`，下面一条话术，没有单选圆点。
- 话术下方 `+ Add your own`：点开文本框（占位 `Write or paste how you'd say it — I'll learn from it.`），按钮 `Learn` / `Cancel` / `Use an example`。点 Learn 后显示约 1 秒 `Learning…`，然后出现第二条。
- 两条时排成上下两张可单选的卡：左侧圆点，选中的是橙色左边线 + `In use`，另一条灰。第一条标 `From your past messages`，新加的标 `From what you just added` 并带 ✕；新加的默认选中，可点回第一条；删掉后回到只有一条。
- 改设置时两条话术一起变，第二条仍是"在第一条基础上换开头"。
- **只能加一条**：没有第三版话术，加过一条后 `+ Add your own` 隐藏，删掉才再出现。
- 自己定的：
  - 加的那条和选中哪条，五个面板共用（在一个页签加了，其余页签也是两条）。
  - 话术位置显示的是给 Kevin 或 Acer 的提示卡、而且没有第二版时（Rebooking 的"不发消息"说明、Win back 选 `Call list for you and Acer`），即使加过也只显示一条，右侧灰字也不显示。Recurring 默认项的提示卡有第二版（末尾多一句 `Say it your way: …`），照常两条。
  - 选中哪一条不影响别处（聊天和流程卡不变）。
- 验证：1280 宽下五个页签各走了一遍加一条 → 切回第一条 → 改一个设置看两条都变 → 删除，控制台无报错。1440 宽没有重看。上面"提示卡不显示右侧灰字"是验证之后才改的一行，没有再开浏览器看。

## 9. 第四轮改动（2026-12-14，设置项改成"系统会怎么显示"的写法）

**规则**：行名是稳定的条件或对象，2–4 个词，不含数字和人名；选项每个 1–3 个词、最多 3 个、第一个是默认；会变的数字和人名只出现在行名右边的灰色小"实时值"、聊天里 agent 的问句、示例话术里。第 2、4、7 节里提到的旧行名和旧选项以本节为准。

| 任务 | 行名 [实时值] | 选项（● 默认） |
|---|---|---|
| 全局 | `Hand back to me` | 可删的小胶囊 `Price` `Complaints` `Injuries` `Asks for me`，随聊天回答变；全删或选 `Nothing — Acer first` 时显示 `Front desk first` |
| Rebooking | `Your Rebook reminder` [`321 reached`] | ● After it / Only who it misses / Replace it |
| | `Can't be texted` [`184 now`] | ● Email / Call list / Skip |
| Win back | `Groomer left` [`11 now`] | ● Introduce new / Leave to me |
| | `First contact` | ● Text / Call / Call list |
| New lead | `After hours` [`42% of leads`] | ● Reply now / Next morning |
| | `New clients go to` [`now: Taya, Gracie`] | ● Least booked / Earliest / Their choice |
| Recurring | `Frequent clients` [`40 now`] | ● At pick-up / Text / Both |
| | `Nearly full groomers` [`now: Erika`] | ● Ask me / Half their week / No limit |
| Review | `Unhappy clients` | ● Me / Front desk |

- 删掉的选项连同分支一起删了：Win back 的 `Introduce Taya or Gracie`、New lead 的 `Reply, Acer books at 9 AM`。
- Skip 预填胶囊改成"短标签 · 实时数"：`On recurring · 25`、`In your Rebook flow · 3`、`Marked inactive · 126`、`In your Lapsed flow · 5`、`Got your booking text today`、`2+ no-shows`、`First visits`、`Complaint or refund`。Win back 选 `Leave to me` 时多出的胶囊是 `Groomer left · 11`。
- `N more set from your data` 展开的名字和值都压到 1–3 个词（如 `Offer first · Lightest days`、`Offer · Only if asked`、`Pace · 5 a day`）。
- 流程卡里的数字和人名也拿掉了：`Can't be texted` + 实时值 `184`，下面写 `Email · ask at pick-up`；`Not happy → You / Front desk`；`Joined → Nearly full groomer: I ask you` 等。
- 聊天里 Rebooking 的问句没变，选项胶囊的文字跟面板新选项一致。小结里"交回给你"那一段现在按面板上的胶囊生成。

**LIVE 值的口径**（代码里的 `LIVE_SETS`，行名和选项不引用它）：

| 键 | 本周 | 模拟下周 | 出处 |
|---|---|---|---|
| reached（Rebook reminder 触达） | 321 | 334 | 数据 |
| cant（收不到短信） | 184 | 171 | 数据 |
| afterPct（下班后线索占比） | 42% | 39% | 数据 28 / 67 = 41.8% |
| newTo（新客先给谁） | Taya, Gracie | Gracie, Taya | 推断：未来 14 天预约最少的两位 |
| left（离职美容师的老客） | 11 | 9 | 数据 |
| frequent（4 周以内的常客） | 40 | 43 | 数据 |
| full（快排满的美容师） | Erika | Erika, Diver | 推断：Erika 占未来 77 单里的 41 单 |
| recurring / rebookFlow / inactive / lapsedFlow | 25 / 3 / 126 / 5 | 27 / 0 / 126 / 4 | 数据 |
| 名单人数 due / lapsed / leads / visits | 16 / 83 / 9 / 55 | 14 / 80 / 11 / 52 | 83 来自数据；16、9、55 未核对 |

"模拟下周"一列全部是虚构的。

**`Simulate next week` 是原型工具**，在最上方深色工具条右侧，不是产品的一部分。点一下所有实时值换成下周那组并短暂高亮，再点变回。实时值为 0 的设置行和 Skip 胶囊整行隐藏：下周那组里 `In your Rebook flow` 是 0，可以看到这个胶囊消失。

**自己定的**：

- `Hand back to me` 的胶囊在面板里只能删，不能加；想加回来要在聊天里重新答（聊天走过那一问之后就加不回来了）。
- Skip 胶囊因实时值为 0 被隐藏时，它在名单里对应的灰色行也恢复成可选。
- 聊天气泡里的数字（321、184 等）是写死的，点 `Simulate next week` 不会跟着变。
- 示例话术和名单里仍有人名（规则允许），名单里灰色行的原因写成 `groomer left`，不写 Jason。

**验证**：1280 和 1440 宽下，本周和模拟下周两组值，五个页签的每个设置行都在一行内不换行；`Leave to me` 的名单联动、删 `Hand back to me` 胶囊、聊天回答改胶囊、聊天选项文字都看过；控制台无报错。没有重跑第二、三轮的全部检查（名单的剔除 / Undo / 搜索、加一条话术），那部分代码这一轮没有改逻辑。

## 10. 第五轮改动（2026-12-14）

- 去掉 `N more set from your data` 一整块（收起行和展开的只读列表），五个面板都去掉，对应的数据、样式和点击处理一并删了。面板现在从上到下是：流程卡 → Settings → Skip → 示例话术 → 护栏。前面各节提到这一块的地方（第 1 节的走法、第 2 节的对比表、第 6 节、第 9 节的"收起项压到 1–3 个词"）都已作废。
- 那些"按数据定好"的项（先约哪天、节奏、折扣、跟进日等）现在在面板里看不到，只剩聊天里一句话带过。
- 聊天小结末句改成 `Everything else is set from your data.`。其它页签那句 `Everything here is set from your data. Change anything, or turn it on.` 没有"都在面板里"的说法，没动。
- 验证：五个页签各看了一眼，没有这一块；Rebooking 聊天走到小结和 Turn on；控制台无报错。

## 11. 第六轮改动（2026-12-14，话术可以连续加）

- 加成功一条之后 `+ Add your own` 仍然在，可以继续加。**最多 4 条（1 条默认 + 3 条新加），到 4 条时按钮才隐藏**，删掉一条又出现。第 8 节里"只能加一条"作废。
- 每次新加的那条默认选中、带 ✕、标 `From what you just added`；第一条始终在、不可删。删掉当前选中的那条时，选中回到第一条。
- 三版新加的话术都只换开头，后面的正文和默认那条一样，所以改设置时所有条目一起变：
  - 第 1 版：`Good morning! We wanted to reach out personally — it's the AI assistant at KLŌS Fine Pet Salon.`（New lead 周五 6:38 PM 那条是 `Good evening — we wanted to reach out personally. It's …`）
  - 第 2 版（更短更直接）：`Hi Dana — AI assistant at KLŌS Fine Pet Salon here, keeping it short.`
  - 第 3 版（更正式）：`Hello Dana, this is the AI assistant at KLŌS Fine Pet Salon, writing on behalf of the whole team.`
  - 第 2、3 版不带问候时间，所以下班后那条不会出现和时间不搭的问候。三版都保留 AI 助手自我介绍，CoatCare、companion 在正文里。
- 加的顺序固定：先出第 1 版，再第 2、第 3 版；删掉某一版后再加，补的是空出来的那一版，不管贴进去的是什么内容（原型不真的学习）。
- 给 Kevin / Acer 的提示卡：Recurring 默认项的那张补了三版（末尾分别多一句 `Say it your way…` / `Short version…` / `Formal version…`）；Rebooking 的"不发消息"说明和 Win back 的 `Call list` 提示补不出，仍然只显示一条，但加的条数照常计入（切回发消息的选项就能看到）。
- 加了几条、选中哪条，五个面板共用（沿用第 8 节的做法）。所以"其余页签各加两条"实际是在 Rebooking 加完后，到其余四个页签看到同样的条数。
- 验证：Rebooking 连加三条（按钮在第三条后隐藏）→ 切到第二条 → 删中间一条（按钮重新出现）→ 改设置看所有条目一起变 → 删掉选中的那条（回到第一条）→ 再加一条；其余四个页签各看了三条的状态，New lead 两个时段、Recurring 两种形态、Win back 的 `Call list` 都看过；控制台无报错。只读了页面文本，没有截图看四条并排时的高度。

## 交接

2026-12-14：用户决定把 Skip 区和话术区落地到主 demo，其余不落地。**本 session 没有做这一步，主 demo `index.html` 没有动过**（上下文已到约 275k / 400k，不够稳妥做完）。落地要点写在共享笔记目录的 `kevin版-落地主demo-要点.md`，由另开的 session 接手。

**Skip 和话术区已于 2026-12-14 落地主 demo，其余未落地。**落地后的样子、与本原型的差别见 `阶段文档/04-设置Autopilot.md` 第 4 节和第 8 节（主要差别：胶囊和名单按主 demo 的任务和样例客人重配、多数胶囊不带数字、没有名单搜索、没有实时值和 Jason / Hand back 的联动；Win back 原设置行 `Skip tags` 变成 `No-show tag` 胶囊）。

原型本身已完成，无剩余事项。若要落地到主 demo，先让用户确认第 3 节的假设、第 4 节第 1 条、第 7 节里三个没核对的人数，以及第 9 节里两个推断的实时值（`New clients go to`、`Nearly full groomers`）。
