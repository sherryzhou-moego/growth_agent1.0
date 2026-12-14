# Set up 给 Kevin 哪些自定义项 · 方案

2026-12-14。只是方案，未做原型，未改 demo。数据出处写 `klos_growth_agent_demo_data.json` 的字段路径；每个判断标注【数据】【页面】【推断】；触及未定产品能力的标【需确认】并给替代。

## 0. 结论

1. **Set up 对 Kevin 不是"配置"，是"划线"。** Findings 的交接表说了"你的 workflow 到哪停、我从哪接"；Set up 就是让他逐行确认这条线：我从哪里接、什么留给你、什么时候交回给你。凡是他在 workflow 编辑器里今天就能设的（先电话还是短信、第几天跟进、几点发）一律定好收起，不在演示里出现。
2. **现场细讲的任务从 New lead 换成 Due-for-groom rebooking。** 它对着他最大的 workflow（WF05，8 周 321 人），卡上的数字就是 184，三项设置正好是"接在你后面 / 你够不着的人 / 交回给你"。
3. **加一个只问一次的全局问题，让他用自己的话答：哪些对话要交回给他本人。** 这是全场最能让他觉得"我仍然说了算"的一刻，也是 workflow 完全做不到的事。
4. **他 11 月 14 日的打法不放进 Set up，留给 Memory 步**，替换现在"档期满时暂停 Win back"的示例。Set up 管"线划在哪"，Memory 管"他自己发明的打法"，两步不重复。
5. **Win back 默认改成先发文字（用他的话），AI 外呼退到"没回再打"。** 他自己的邮件 36 → 13（36%），demo 里 AI 外呼 50 → 8（16%）【数据 + 页面】，拿更差的数字当主角会被他当场比下去。

## 1. 判断标准

Kevin 会拿每一行设置和自己的 workflow 配置比。一项设置要过下面四关里至少两关，且第 4 关必过，才进主推：

| # | 标准 | 他心里的话 | 反例（淘汰） |
|---|---|---|---|
| 1 | **承接**：接在他已有的东西后面，点名他的 workflow、标签、折扣、话术，不让他重配 | "它读过我搭的东西" | First contact: Call / Text |
| 2 | **判断**：要看日历、看回复内容、看这位客人是谁才能做的事，workflow 的触发条件写不出来 | "这个我搭不出来" | Follow up: Day 7 / Day 30 |
| 3 | **留给他**：明确哪些人、哪些对话归他本人；Agent 只提醒和起草 | "我还是老板" | Calls a day: 10 / 20 |
| 4 | **看得见**：选完之后，示例话术当场变；实时卡、周报或 Memory 里有一行对应它 | "它真的照做了" | Reminder: Once / None |

另外两条筛法：数据已经有答案的不问（如在线预约 169/169 自动接受，`leads.online_booking_requests_8w`）；Live 步要用来演示 Needs you 的事不提前问（Erika 排满怎么办）。

## 2. 全局：只问一次、用自己的话答

第一次点 Turn on 时，聊天先问这一句，之后四个任务不再问：

> **You sent 1,109 texts yourself in the last 8 weeks. I'll take the routine ones. Which conversations should still come to you?**
> 胶囊（可点，也可以直接打字）：`Try: "Anything about price, a complaint, or a dog that got hurt. And anyone who asks for me."` · `Just complaints` · `Nothing — Acer first`
> 回：Got it. Those come to you with the thread and a draft reply — not to Acer. Everything else I answer, day or night.

- **为什么打动他**：他一个人发的短信比两位前台加起来还多（1,109 vs 644 + 285），联系过 455 位活跃客户里的 410 位【数据 `operations.first_line`】。他不是有一份 VIP 名单，他是什么都自己回。所以该问的不是"哪些人留给你"，而是"哪些对话留给你"。workflow 只管发，没有"回复之后"这一段。
- **数据**：下班后客户短信回复中位数 940 分钟，周日 1,494 分钟；34% 的客户短信在营业时间外进来【`leads.first_response.all_inbound_client_texts`、`leads.after_hours_share.inbound_client_texts`】。
- **改变什么、哪里看得见**：决定什么进 Needs you、什么进 Handed to your team。顺带解决现行文档里的矛盾（旧价格 Nancy、狗受伤 Tom 现在交给 Acer，和 Needs you 的定义有张力，`产品文档.md` 第 8 节）【页面】。后面的屏：Memory 的 Taught by Kevin 第一行；周报 `N conversations came back to you`。
- **【需确认】** Agent 能否接手他 workflow 发出后的回复和普通来信。若不能：这句改成只管 Agent 自己发起的对话，开场数字改成不提 1,109（"When someone replies to me…"），冲击力减半。
- "亲手回复是他的骄傲"是【推断】，你比我了解他，见第 6 节问题 7。

## 3. 逐任务

每项格式：问句和选项（● 为默认）→ 为什么 → 依据 → 看得见 → 需确认。

### 3.1 Due-for-groom rebooking（现场细讲）

**① 和 WF05 的关系**
> Your Rebook reminder reached 321 clients in 8 weeks, and 32 of 131 booked off the email. I'd leave it running. Where do I pick up?
> ● `After it — replies, and anyone still not booked 5 days later` / `Only the clients it can't reach` / `Replace it`

- 为什么：先承认他的东西有效（标准 1），再接他够不着的"回复之后"（标准 2）。他最怕的是又一个重复发消息的东西，第一问就把这个顾虑拿掉。
- 依据：`operations.existing_automation`（WF05 321）、`lapsed.outreach_history.campaigns`（rebook email 131 → 32）。5 天是我定的数【推断】。
- 看得见：流程图 Trigger 卡变成 `Your Rebook reminder sent · 5 days, no booking`；周报 `Before` 一行写他的 workflow 而不是"没人管"。
- 【需确认】并存 / 去重 / 关掉未定；接手回复未定。若不能做：只留第二个选项（按标签 `rebook-flow-in-progress` 排除，只管它发不到的人），不提"回复"。

**② 发不到的 184 人**
> 184 clients never got that reminder — they haven't agreed to marketing texts. What should I do with them?
> ● `Email them, and Acer asks for text consent at pick-up` / `Give Acer a call list` / `Leave them`

- 为什么：直接打在痛处。workflow 显示在跑，对这些人是空转，而且不会告诉他（410 条未发）。"在取狗时补同意"是 workflow 做不到的，因为它不知道谁今天到店。
- 依据：`lapsed.outreach_history.blocked_sends`（410 条 / 184 人；邮件 176 封 / 51 人）；`tags_guardrails.opted_out`（179 位未同意营销短信，47 位两个渠道都没有）。
- 看得见：卡上的 184 就是它；任务详情多一个名单；周报一行 `184 → N can now get your reminders`。这是五个任务里唯一能让卡上那个数字逐周变小的设置。
- 【需确认】未同意营销短信的客人能否用邮件触达（另有 67 位也没同意营销邮件）；到期提醒算营销还是服务通知。若不能做：默认改成 `List them for Acer every Monday`，与 Findings 现在的 `I list them for you` 一致。

**③ 交回**：用第 2 节的全局回答，这里不再问，只在小结里复述一句：`Price, complaints, an injured dog → you.`

**定好收起**：Offer first — Your lightest days（12 月 17 日只约 2 单【`capacity`】，打法留给 Memory）；Due date — each client's own rhythm；Wording — from your "Time to Plan Your Next CoatCare Visit"。

### 3.2 New lead follow-up（点一项）

**① 下班后**
> 28 of your last 67 website leads came in after 5 PM or on a Sunday. Should I answer those right away?
> ● `Yes — reply and offer times` / `Reply, but booking waits for Acer at 9 AM` / `Leave them for the morning`

- 为什么：WF01 Abandoned Booking 能发一条，但对方回了"周四有空吗"它接不住。这是"回复之后"在新客上的版本。
- 依据：`leads.after_hours_share`（22 + 6 = 28，41.8%）；`leads.first_response.website_leads.median_minutes` = 443。
- 看得见：示例话术换成周五 6:38 PM 那条；实时卡的时间戳；数据条里 `answered in under 2 min · it used to take 7 h 23 min` 已经有【页面】。
- 【需确认】护栏 `9 AM–7 PM only` 是否只限主动联系。若不改护栏：默认只能是第三项，这一问失去意义，换成 ②。

**② 新客给谁**
> Erika's name is on 41 of your next 77 appointments. Who should new clients go to?
> ● `Taya and Gracie first` / `Earliest opening` / `Let them choose`

- 为什么：要看日历才能答，workflow 写不出（标准 2）；是他的人和产能决定（标准 3）。现行 demo 已有，保留并把依据说出来。
- 依据：`capacity.future_bookings_by_groomer_next_14d`（41 / 15 / 11 / 10）。注意是名义数，单子常在到店前改派【数据说明第 5 条】，文案只能说 "Erika's name is on…"。
- 看得见：话术里 `with Taya`；Memory 的 Learned automatically 第三行已有【页面】。

**定好收起**：First reply — Text within 5 min；Your $25 offer — only if they ask about price（他已有 NEW25FG，用过 7 次【`operations.offers`】）；Follow up — Day 2 and Day 7（约上的线索中位 2.5 天到店）；Your Abandoned Booking message goes first, I wait a day【需确认】；Your CoatCare intake form goes out as usual【需确认】。

### 3.3 Win back lapsed clients（点一项：Jason）

**① Jason 的 11 位**
> 11 of them always saw Jason, and 8 have been gone over six months. What should I tell them?
> ● `Introduce Diver by name` / `Introduce Taya or Gracie` / `Leave these 11 to me`

- 为什么：WF06 给所有流失客发同一条（从名字推断，【需在他账号里核实】）；"你原来的美容师不在了"这种话模板里没法写。第三个选项把最敏感的一批留给他本人（标准 3）。
- 依据：`lapsed.by_usual_groomer`（Jason S.：11，d181_365 = 8，历史消费 $4,805）。默认推 Diver 是【推断】（合伙人、资深）；推 Taya / Gracie 则和"喂饱新人"一致，由你定。
- 看得见：示例话术的样例客人换成 Jason 的老客；任务详情名单分出 `Jason's clients · 11`；周报 `2 of Jason's 11 are back`。Findings 已经承诺了 `I introduce a new one`，现在后面的屏里没有【页面，`产品文档.md` 第 8 节】，这一项正好补上。
- 不依赖未定能力。

**② 怎么开口**
> Your own emails brought back 13 of 36. I'd write first, in your words, and call only the ones who stay quiet.
> ● `Text or email first` / `A call from me first` / `Call list for you and Acer`

- 为什么：承接他验证过的方法；高端店对 AI 外呼敏感【推断】。
- 依据：`lapsed.outreach_history.campaigns`（邮件 36 → 13，短信 11 → 4；无对照组，文案只说 booked）。
- 看得见：整条主线（卡上 `10 today`、周报 `50 called → 8 booked`）都要跟着改成 contacted，改动量大。
- 【需确认】你是否仍要 AI 外呼当主角（见第 6 节问题 4）；AI 外呼的同意要求。若保留外呼为主角：默认仍是第二项，但这一问必须留着，让他自己能选回文字。

**③ 和 WF06 的关系**：默认 `After your Lapsed Clients message — 7 days, no booking`，不现场问，面板里一行可见。【需确认】同 3.1 ①；替代是按标签 `lapsed-flow-in-progress` 排除。

**定好收起**：Welcome-back offer — None（那 13 位没有折扣就回来了，口头一句"不替你让不必要的利"）；Skip — the 126 you marked inactive in July【数据说明第 7 条】；节奏 5 位 / 天（83 人的池子不需要问）。
**不放进 Set up**：Erika 的 44 位流失客、她排满怎么办。这是 Live 步唯一的 Needs you，提前问掉就没戏了。

### 3.4 Recurring schedule invite（点一项：谁来邀请）

**① 最好的常客谁开口**
> 40 of your regulars come every 4 weeks or less. One has been in 22 times this year with nothing booked ahead. Who should invite them?
> ● `You or Acer at pick-up — I tell you who's in today and what to offer` / `I text them` / `Both — I text if they leave without one`

- 为什么：这是他 11 个 workflow 里没有的一项，容易被听成"又多一条自动消息"。默认把开口的人留给他（标准 3），Agent 只负责知道今天谁来、该给哪个档（标准 2）。并且绕开同意问题：那位来了 22 次的客人没同意营销短信，短信邀请根本发不到。
- 依据：`regulars.interval_bands`（40 / 70 / 62）、`regulars.with_no_future_appointment` = 129；数据说明"例子 3"。他会更愿意当面开口是【推断】。
- 看得见：Handed to your team 里每天一行 `In today: … · offer every 2 weeks with Erika, Tue 10 AM`；周报 `Invited at pick-up: 4 · joined: 2`。
- 不依赖未定能力（当面邀请不涉及营销同意）。

**② Erika 的档**
> Standing spots lock up a groomer's week. Before I add one to Erika's?
> ● `Ask me first` / `Up to half her week` / `No limit`

- 为什么：人和产能是他的决定；workflow 不看日历。
- 依据：同 3.2 ②。"一半"是旧方案定的数，没有数据支撑，所以默认改成问他。
- 看得见：Needs you 里一条 `Standing spot on Erika's Tuesdays?`。注意和 Live 步的 Erika 排满是同一个人，两件事要讲成一件（她是瓶颈），否则显得重复。

**定好收起**：Rhythm — each client's own（他自己已经在用 `4 weeks client`、`6 Weeks Client`、`2 weeks client` 标签【`tags_guardrails.tags`】，说一句"我沿用你的标签"；同时修掉现行 demo 里 4-week 和 Brett 的 5 周对不上的问题【页面】）；Same groomer, same day and time；Invite after the 3rd visit。

### 3.5 Post-visit review（不细讲，按默认开）

这是最容易被说"我已经有了"的一项，也是最没有差异的一项。诚实的讲法：Review Booster 从 6 月 9 日起没有记录，这一项是把它重新接上，不是新发明。只留两行可见：

**① 不满意的客人**
> 88 of your last 89 ratings were five stars. If someone isn't happy, who hears first?
> ● `You, the same day — I don't reply` / `Acer`

- 依据：`visits_reviews.reviews_8w.notes`。看得见：Needs you / 周报。和现行 demo 冲突：默认是 Acer，Tom H. 的一星交给了 Acer【页面】，要一起改或保持现状。

**② 首次到店**：默认 `First-timers get your Post first visit message — I ask everyone else`，一行可见不问。【需确认】WF04 实际发什么；替代就是这个默认（Agent 自己排除首次到店，不需要集成）。

**定好收起**：Send happy clients to — Google；Regulars — once every 6 months；Ask — 2 hours after pick-up；Skip visits with a complaint note or refund。
可选加分项（【推断】，没把握就不放）：`Ask Taya's and Gracie's clients first, and name the groomer` — 帮两位新人攒口碑。

### 3.6 不是开关的两件事

- **用他的话**：不做成 Voice 开关。在每条示例话术上方加一行出处：`In your words · from your "Time to Plan Your Next CoatCare Visit"`，话术里出现 CoatCare、companion【`operations.message_samples`】。比任何开关都更像"它懂我这家店"。
- **7 天一次的上限**：旧方案写"把你的 workflow、Coat & Collar 通讯和手动群发都算进去"。通讯每周发给约 380 人【`operations.existing_automation`】，算进去的话 Agent 对八成客人永远发不了。建议口径：算 workflow 和群发，不算通讯。【需确认】

### 3.7 用户补充的三个场景（2026-12-14 讨论后加入）

吸引力排序 3 > 1 > 2。前两个他在 workflow 里有对应物（筛选条件、发送时间），要升级才超过 workflow。

- **Your words（自己加 template，AI 学习）——主推，五个任务面板共用**。workflow 的模板原样发给所有人；这里模板是样本，Agent 学语气后按人改写，回复也用同一种语气。不从空白开始：面板里先列 Agent 已经读过的他的消息（`Time to Plan Your Next CoatCare Visit`、`a little longer than usual`、11 月 14 日那条、Welcome + intake form【`operations.message_samples`、`lapsed.outreach_history.campaigns`】），下面才是 `Add another message of yours`。贴进一条，示例话术当场变。取代 3.6 里"话术上方一行出处"的做法。【需确认】Agent 能否读他 workflow 的模板；退订语和 AI 声明不被改写。
- **Skip（剔除名单）——每个任务一行 + 一份全局名单**。Agent 先提名（预填胶囊，可删）；可以用一句话加（`Anyone who complained in the last 3 months`）；剔除不等于忘掉，到期时提醒他本人（`Yours to text: 3 due this week`）。取代各任务里零散的 Skip 默认项和 Jason 一问里的 `Leave these 11 to me`（选它等于把 11 位加进 Skip）。
- **Quiet hours / Pause dates（不触发时段）——全局一行，收起，不现场讲**。按营业时间预填；必须写成"只限我主动联系，别人来找我随时回"，否则和下班后回线索冲突；对他有用的是日期（`Pause dates`，如圣诞那周）。并入护栏。

## 4. 与 `方案.md` 逐项对照

| 任务 | 旧行 | 处理 | 理由 |
|---|---|---|---|
| New lead | Leads after 5 PM and on Sundays | 保留，主推 | 四关全过 |
| | Book new clients with | 保留，主推 | 要看日历 |
| | Your $25 new-client offer | 收起 | 他已经在线上挂着这个码，问"何时提"不新鲜 |
| | Price questions | 并入全局"交回"问题 | 报价是交回的一种，不该每个任务问一遍 |
| | First contact: Text / Call | 收起 | 他会拿来和 workflow 比的典型参数 |
| Review | Send happy clients to | 收起 | 通用参数 |
| | Low scores go to | 保留，改写成"我不回复" | 留给他 |
| | Ask your regulars | 收起 | 数据已有答案 |
| | Ask（时机） | 收起 | 通用参数 |
| | — | 新增：首次到店归 WF04 | 回答"这我已经有了" |
| Rebooking | Reach out（提前 5 天） | 删；时机改成相对他的提醒 | "5 天"没有数据支撑，且和 WF05 的时机打架 |
| | Offer first: lightest days | 收起；打法移到 Memory | 避免和 Memory 步重复 |
| | Usual groomer is booked up | 删出 Set up | 留给 Live 的 Needs you |
| | Clients who can't get marketing texts | 保留，主推；默认加"取狗时补同意" | 唯一能让 184 变小的设置 |
| | — | 新增：Where do I pick up（WF05） | 重度用户的第一问 |
| Win back | First contact | 保留，主推 | 用他验证过的方法 |
| | Jason's former clients (11) | 保留，主推；选项改成选介绍谁 | Findings 已承诺 |
| | Welcome-back offer | 收起 | 数据已有答案（无折扣也回来） |
| | Clients a day | 删 | 83 人不需要问 |
| | — | 新增（收起可见）：接在 WF06 之后 | 与 Rebooking 同一逻辑 |
| Recurring | Invite after | 收起 | 通用参数 |
| | Offer: their own rhythm | 收起，改成"沿用你的标签" | 承接 |
| | Invite: at pick-up, then text | 改写成"谁来邀请最好的常客" | 从渠道问题变成归属问题 |
| | Standing spots per groomer | 改写，默认 Ask me first | "一半"没有依据 |
| 预置 Extra rule | 每任务一条与 workflow 去重 | 升级成各任务的第一行 | 对他这是最重要的决定，不是脚注 |
| 护栏 | 7 天上限含通讯 | 改 | 见 3.6 |
| 全局 | — | 新增：交回问题（自己的话） | 见第 2 节 |

21 行里：主推保留 6，收起 9，删或移出 4，改写 2；新增 4。主推项全场共 9 个（Rebooking 2、New lead 2、Win back 2、Recurring 2、Review 1）加 1 个全局问题。

## 5. 演示编排

顺序和时间（Set up 一步约 2 分钟）：

1. **Rebooking 先开，细讲（约 60 秒）**。点 Turn on → 全局交回问题（他用自己的话答，或点示例胶囊）→ ① 接在 WF05 后面 → ② 184 人 → Turn on。讲解词的落点："你的提醒我不动。我做它做不到的两件事。"
2. **Win back（约 20 秒）**。Turn on，不走问答，只在面板里指一下 `Jason's former clients (11)` 那一行，点成 `Leave these 11 to me` 再点回来，让他看到话术跟着变，然后 Turn on。
3. **New lead（约 15 秒）**。面板里指一下下班后那一行和周五 6:38 PM 的示例话术，Turn on。
4. **Recurring（约 15 秒）**。指一下默认是"你或 Acer 当面邀请"，一句话："这一项你没有 workflow，所以开口的人我留给你。"
5. **Review（5 秒）**。直接默认开。"这一项是把 6 月停掉的重新接上。"

要改的现状【页面】：现在"下一张"的焦点按固定顺序落在 New lead，细聊也只为 New lead 准备；换成 Rebooking 先开需要改焦点顺序和对话内容（做原型时处理）。

自己的话和开关的分工：

| 位置 | 形式 | 内容 | 轮数 |
|---|---|---|---|
| Set up 全局问题 | 自己的话（有示例胶囊兜底） | 哪些对话交回给他 | 1 轮，直接存 |
| Set up 各任务 | 分段开关 | 线划在哪 | 每任务最多 2 问 |
| Memory | 自己的话 + Agent 追问 | 他 11 月 14 日的打法："某天偏空时，发给那周到期的常客" | 3–4 轮，复述成 When → Then |

Memory 换成这个示例的理由：Agent 可以回 "I found it — Nov 14, 33 clients, 13 booked"【`lapsed.outreach_history.campaigns`】，现有的"你们订得晚，所以不能按空位数判断"的洞察照样用得上（偏空要和往常同一提前量比）；而现在的示例里 71% 和阈值是造的【`产品文档.md` 第 7 节】。这是 always-on 的一条规则，不是把 short-term 加回来。

## 6. 需要你表态或向产品确认（按影响排序）

| # | 问题 | 谁定 | 影响 |
|---|---|---|---|
| 1 | 任务开启后重叠的 workflow：并存并接在后面、只管它够不着的人、还是替换 | 产品 | 决定 Rebooking、Win back、Review 的第一行能不能这么问；不能则全部退成"按标签排除" |
| 2 | Agent 能否接手他 workflow 发出后的回复和普通来信 | 产品 | 决定全局交回问题和"回复之后"整条卖点；不能则只讲 Agent 自己发起的对话 |
| 3 | 184 / 179 位：能否邮件触达、到期提醒算营销还是服务、前台补同意在产品里怎么落 | 产品 + 法务 | 决定 3.1 ② 的默认是"邮件 + 补同意"还是"列名单" |
| 4 | Win back 是否改成文字优先、AI 外呼退后；主线 `50 called → 8 booked` 跟着改 | 你 | 改动量最大的一项 |
| 5 | 细讲的任务换成 Rebooking、开启顺序调整；Memory 示例换成 11 月 14 日的打法 | 你 | 影响演讲稿和原型 |
| 6 | 7 天上限的口径（算 workflow 和群发，不算通讯） | 产品 | 影响护栏文案 |
| 7 | "亲手回复是他的骄傲"和"他更愿意当面邀请常客"是推断。你对 Kevin 的了解支持吗？他是想少回一点，还是不想放手？ | 你 | 决定全局问题和 Recurring ① 的默认值朝哪边 |
| 8 | 护栏 `9 AM–7 PM only` 是否只限主动联系 | 产品 | 不改则 New lead ① 不成立 |
| 9 | 低分默认给 Kevin 还是 Acer（现行 demo 是 Acer） | 你 | 小，但和 Tom H. 的故事连着 |
| 10 | Jason 的老客默认介绍 Diver 还是 Taya / Gracie | 你或直接留给 Kevin 现场选 | 小 |

给 Kevin 看之前还要在他账号里核实：WF01、WF04、WF06 实际发什么；`KLOS Circle`、`Generous` 标签的含义（数仓里人数为 0，只是下限）——如果 KLOS Circle 是他的 VIP 名单，Recurring ① 可以直接点名它。

## 7. 本次没做的

没有原型；没有核对任务详情、周报里每一行"看得见"的落点现在是否存在（第 3 节里写的周报行、名单分组大多是需要新增的，不是现状）；JSON 的 `samples` 没有逐条看。
