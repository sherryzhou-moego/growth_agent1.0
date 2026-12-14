# Kevin 版 Set up · 原型执行方案

2026-12-14。依据 `Kevin版-自定义项方案.md`（先读它的第 0–3 节和 3.7）。本文件是给执行 session 的说明：做什么、文案原文、做到什么算完。

## 1. 产出和边界

- **只新建** `设置-场景化/kevin版.html`（独立单文件原型，界面英文）和 `设置-场景化/kevin版-说明.md`（怎么打开、和主 demo 的差别、哪些是假设）。
- 不改主 demo `index.html`，不改 `设置-场景化/` 下已有文件，不改阶段文档、产品文档、演讲稿，不 git commit。用户看过原型认可后才谈落地。
- 版式和组件沿用 `设置-场景化/index.html`（顶部五个任务页签 + 居中设置面板；面板结构：标题 → 横排流程卡 → Settings 行 → Extra rules → 示例话术 → 灰字护栏 → Not now / Turn on），从它复制样式起步，不要重新设计视觉。配色、字体、分段开关都用它现有的。
- 在面板右侧加一栏聊天（参考主 demo Set up 步打开聊天栏时的样子，用 grep 找 `renderChat`，不要整读主 demo）。
- 用量不超过 400k token；约 300k 时把进度写进 `kevin版-说明.md` 末尾的"交接"一节再停。

## 2. 默认采用的未决选择

用户还没逐条表态，原型先按方案的推荐做，全部写进说明文件的"假设"一节：

1. 页签顺序和默认选中：Rebooking → Win back → New lead → Recurring → Review。
2. Win back 默认文字优先。
3. 重叠的 workflow 按"并存，Agent 接在后面"展示；184 位按"邮件 + 取狗时补同意"展示。这两条没有产品依据。
4. 低分默认给 Kevin。Jason 的老客默认介绍 Diver。

## 3. 面板结构（五个任务相同）

从上到下：

1. 标题和一句目的。
2. 流程卡（横排，随设置变）。
3. **Settings**：主推行，每任务 1–2 行，见第 4 节。
4. **Skip**：一行预填胶囊（可点 ✕ 删）+ 输入框 `Skip someone in your own words — like "Anyone who complained in the last 3 months"` + Add。下面一行灰字：`Skipped clients aren't forgotten — when one is due, I tell you.`
5. **Your words**：
   - 标题行 `Your words` · 右侧灰字 `Learned from 4 of your messages`
   - 四个来源胶囊（当前任务用到的那条高亮）：`Time to Plan Your Next CoatCare Visit` · `“A little longer than usual”` · `Open Tuesday text, Nov 14` · `Welcome + CoatCare intake form`
   - 按钮 `Add another message of yours`：点开一个文本框和 `Learn from this`；提交后来源数变 5，出现一个新胶囊，示例话术换成第二个版本并短暂高亮（每个任务准备两版话术即可，不需要真的生成）。文本框占位里放一条可直接用的示例：`Paste a text or email you've sent — I'll pick up how you say things.`
   - 示例话术：标题写清场景和样例客人（带 (Sample)），话术里用 CoatCare、companion。
6. **Set from your data**：默认收起的一行 `N more set from your data ▾`，展开是只读的名字 + 值（第 4 节各任务的"收起"项）。
7. 灰字护栏（全局，五个面板同文）：`I start conversations Mon–Sat, 9 AM–7 PM · replies go out any time · one contact per client every 7 days · every message has an opt-out · AI calls say they're AI.` 右侧一个链接 `Quiet hours and pause dates`：点开小浮层，两行——`Quiet hours`：`Sundays` · `Before 9 AM, after 7 PM`（胶囊，可删）；`Pause dates`：`Dec 24–26`（预填）+ `Add dates`。浮层底部灰字：`Only for conversations I start. If someone writes in, I answer.`
8. `Nothing is sent until you turn it on.` · `Not now` / `Turn on`。Turn on 之后面板顶部出现绿色 `Running` 胶囊即可，不需要实时卡。

## 4. 各任务内容（● 为默认；行名和选项用原文）

### Due-for-groom rebooking

| 行 | 选项 |
|---|---|
| Pick up from your Rebook reminder | ● After it — replies and no booking in 5 days / Only clients it can't reach / Replace it |
| 184 clients it can't text | ● Email + ask consent at pick-up / Call list for Acer / Leave them |

- 流程卡：`Trigger` Your Rebook reminder sent → `Reply` I answer and book → `5 days, no booking` Text in your words → `Can't be texted (184)` Email · Acer asks at pick-up → `Done`。第一行选 `Only clients it can't reach` 时去掉中间两张；第二行选 `Leave them` 时去掉 184 那张。
- Skip 预填：`Already on a recurring schedule (25)` · `In your Rebook flow right now (3)`
- 话术 A（来源 `Time to Plan Your Next CoatCare Visit`）：`Text, 5 days after your reminder · example for Dana K. · Biscuit (Sample)` “Hi Dana, it’s the AI assistant at KLŌS Fine Pet Salon. Biscuit is due for his next CoatCare visit this week. Erika has Thursday at 10:30 AM or Friday at 1:00 PM — would either work for you and your companion?”
- 收起：Offer first — Your lightest days · Due date — Each client's own rhythm · Their usual groomer first。

### Win back lapsed clients

| 行 | 选项 |
|---|---|
| Jason's former clients (11) | ● Introduce Diver / Introduce Taya or Gracie / Leave them to me |
| First contact | ● Text or email / Call / Call list for you and Acer |

- 选 `Leave them to me` 时：Skip 行多一个胶囊 `Jason's former clients (11)`，话术样例换成非 Jason 的客人。
- 流程卡：`Trigger` After your Lapsed Clients message · 7 days, no booking → `Step 1` Text or email, in your words → `No reply` Call → `Booked` → `Done`。
- Skip 预填：`Marked inactive in July (126)` · `In your Lapsed flow right now (5)`
- 话术 A（来源 `“A little longer than usual”`）：`Text · example for Alicia W. · Milo (Sample) · Jason's client` “Hi Alicia, it’s the AI assistant at KLŌS Fine Pet Salon. It’s been a little longer than usual since Milo’s last CoatCare appointment. Jason is no longer with us, and Diver would love to look after Milo — he has Wednesday at 11:00 AM. Shall I hold it for you?”
- 收起：Welcome-back offer — None (13 came back without one) · Pace — 5 clients a day · Lapsed — 60 to 365 days (83)。

### New lead follow-up

| 行 | 选项 |
|---|---|
| Leads after 5 PM and on Sundays | ● Reply and offer times / Reply, Acer books at 9 AM / Wait until morning |
| Book new clients with | ● Taya and Gracie first / Earliest opening / Let them choose |

- 流程卡、话术 A 直接用 `设置-场景化/index.html` 里 New lead 的那套（周五 6:38 PM、Megan P. / Waffles）。
- Skip 预填：`Got your Abandoned Booking message today`
- 收起：First reply — Text within 5 min · Your $25 offer — Only if they ask about price · Follow up — Day 2 and Day 7 · Your CoatCare intake form — Goes out as usual。

### Recurring schedule invite

| 行 | 选项 |
|---|---|
| Who invites your most frequent clients (40) | ● You or Acer at pick-up / I text them / Both |
| Before adding a standing spot to Erika | ● Ask me first / Up to half her week / No limit |

- 流程卡：`Trigger` 3rd visit, no standing slot → `In today` I tell you who and what to offer → `Left without one` Text → `Joined` → `Done`。
- 这个面板的"话术"换成给 Kevin 的提示卡：`Today's note for you and Acer · example` “In today at 2:00 PM: Brett S. with Juno (Sample) — 22 visits this year, nothing booked ahead. Offer every 2 weeks with Erika, Tuesdays at 10 AM.” 选 `I text them` 时换回一条短信话术。
- Skip 预填：`2 or more no-shows`
- 收起：Rhythm — Each client's own, from your “4 weeks client” tags · Same groomer, same day and time · Invite after — 3rd visit。

### Post-visit review

| 行 | 选项 |
|---|---|
| If someone isn't happy | ● You, the same day — I don't reply / Acer |

- 流程卡：`Trigger` Visit checked out → `Ask` 2 hours after pick-up → `Happy` Google → `Not happy` You → `Done`。
- Skip 预填：`First visits — your Post first visit message covers them` · `Visits with a complaint note or refund`
- 话术 A：`Text, 2 hours after pick-up · example for Priya N. · Olive (Sample)` “Hi Priya, it’s the AI assistant at KLŌS Fine Pet Salon. How did Taya do with Olive today? Reply with 1 to 5 — we read every one.”
- 收起：Send happy clients to — Google · Regulars — Once every 6 months · Reminder — Once, on Day 3。

每个任务的话术 B（Add another 之后用）：在 A 的基础上换开头为 `Good morning! We wanted to reach out personally —`，其余保持，体现"学了他 11 月那条的语气"。

## 5. 聊天栏

只为 Rebooking 写完整对话，其余四个页签显示一句 `Everything here is set from your data. Change anything, or turn it on.` 加 `Turn on` 胶囊。

Rebooking 对话（选项带 `Recommended` 的是第一个；每答一问，面板对应行同步高亮；面板里改了，聊天不用反向同步）：

1. `Let's set up Due-for-groom rebooking. First, one question I'll only ask once.`
2. `You sent 1,109 texts yourself in the last 8 weeks. I'll take the routine ones. Which conversations should still come to you?` 胶囊：`Try: “Anything about price, a complaint, or a dog that got hurt. And anyone who asks for me.”` / `Just complaints` / `Nothing — Acer first`；也可在输入框里打字，任何输入都按第一个胶囊处理。
   回：`Got it. Those come to you with the thread and a draft reply — not to Acer. Everything else I answer, day or night.`
3. `Your Rebook reminder reached 321 clients in 8 weeks, and 32 of 131 booked off the email. I'd leave it running. Where do I pick up?` → 面板第一行的三个选项。推荐项回：`Good — your reminder goes first. I take the replies, and anyone still not booked 5 days later.`
4. `184 clients never got that reminder — they haven't agreed to marketing texts. What should I do with them?` → 面板第二行的三个选项。推荐项回：`OK — I'll email them, and give Acer a short list each morning of who to ask at pick-up.`
5. 小结：`Here's the plan: your Rebook reminder keeps running · I answer replies and follow up after 5 days · the 184 get an email and a consent ask at pick-up · price, complaints and injuries come to you. Everything else is set from your data — it's all in the panel.` → `Turn on` / `Change something`
6. Turn on 后：`Due-for-groom rebooking is on. Next: Win back lapsed clients?`（点了切到 Win back 页签）

## 6. 做到什么算完

- 五个页签都能切换，每个面板第 3 节的 8 个部分齐全；分段开关可点，流程卡和话术按第 4 节写明的联动变化。
- Skip 可删可加；Your words 的 Add another 走得通；Quiet hours 浮层能开关。
- Rebooking 的聊天六步走得通，和面板同步。
- 在内置浏览器里验证：本目录起 `python3 -m http.server <端口> --bind 127.0.0.1`（`file://` 打不开），1280 和 1440 宽各看一遍，五个页签都点过，控制台无报错，用完关掉服务。
- `kevin版-说明.md`：打开方式、和 `设置-场景化/index.html` 的差别、第 2 节的假设、虚构内容清单（样例客人、话术、`Dec 24–26`、Skip 里的 `2 or more no-shows` 人数未知、"Learned from 4" 的四个来源名是按数据里的消息样本起的）、没验证的东西。

## 7. 数字出处（都来自 `/Users/moego/Downloads/klos_growth_agent_demo_data.json`，只读，不必再查）

1,109 条（`operations.first_line`）· 321、131 → 32（WF05、rebook email）· 184（`blocked_sends`）· 83、126、Jason 11、13 无折扣回来（`lapsed`）· 28 / 67（`leads.after_hours_share`）· 40 位 4 周以内、22 次（`regulars`、数据说明例子 3）· 25 位已在循环预约 · 标签人数 3 和 5（`tags_guardrails.tags`）。
