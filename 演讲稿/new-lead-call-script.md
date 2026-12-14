# New lead 样例通话脚本（Ryan C. · Cooper）

主 demo 里唯一一通可回听的电话：Autopilot → New lead follow-up → Done → Ryan C. 的抽屉。虚构样例。

- 场景：周二 6:37 PM，Ryan 在网站订到一半离开；6:39 PM Growth Agent 打过去，接通，约上周四 10:30 AM、Taya、Full Groom，用了 $25 新客优惠。
- 时长 65.97 秒（界面显示 1:05）。

| 起始秒 | 说话人 | 内容 |
|---|---|---|
| 0.30 | Growth Agent | Hi, is this Ryan? This is the AI assistant at KLŌS Fine Pet Salon. You just started a booking on our website for Cooper, so I’m calling to help you finish it. Is now a good time? |
| 11.79 | Ryan | Oh, wow, that was quick. Yeah, sure. I got stuck on the form. How much is a full groom for a golden? |
| 19.47 | Growth Agent | For a Golden Retriever Cooper’s size, a Full Groom is $137, and as a new client you get $25 off the first one. |
| 28.75 | Ryan | Okay. And how long does it take? |
| 31.27 | Growth Agent | Plan on about three hours. We groom one dog at a time, and we’ll text you as soon as he’s ready. |
| 37.17 | Ryan | Nice. Can I pick the groomer? |
| 39.61 | Growth Agent | Of course. Taya has Thursday at 10:30, and Gracie has Friday at 2:00. Both are wonderful with big, fluffy coats. |
| 47.41 | Ryan | Let’s do Thursday with Taya. |
| 49.69 | Growth Agent | Done. Cooper is booked with Taya this Thursday at 10:30 for a Full Groom, with your $25 new-client offer applied. I’ll text you a confirmation right now. |
| 60.41 | Ryan | Perfect. Thanks. |
| 62.33 | Growth Agent | Thank you, Ryan. We look forward to meeting Cooper. |

## 现在的音频

本机 macOS `say` 合成：Growth Agent 用 Samantha，Ryan 用 Daniel（英音男声）。本机没有 Premium / Enhanced / Siri 声音，这两个是普通合成声，听得出是机器。逐句生成、句间留 0.4 秒左右停顿，转成 AAC 单声道 16 kHz 约 20 kbps（约 176 KB，base64 约 234 KB）。合成时把 KLŌS 读成 “Close”，金额和时间按口语念（“one hundred thirty-seven dollars”“ten thirty”）。生成脚本是同目录的 `new-lead-call-gen.py`（输出 `call.m4a`、`call.b64`、`lines.json`）。

## 换成真人或更好的 TTS

1. 录好后转成小体积 m4a：`afconvert -f m4af -d aac@16000 -b 20000 -c 1 in.wav call.m4a`，再 `base64 -i call.m4a`。
2. `index.html` 里只改三处，都在 `const CALL_REC` 附近（grep `CALL_AUDIO_LEAD`）：
   - `CALL_AUDIO_LEAD`：整行换成 `'data:audio/mp4;base64,…'`（这一行约 23 万字符，用脚本替换，不要在编辑器里读）。
   - `CALL_REC.lead.dur`：新音频的秒数。
   - `CALL_REC.lead.lines`：每句 `[说话人, 起始秒, 文字]` 的起始秒；改了台词就同时改文字。
3. 如果约的时间、美容师或优惠变了，同步改 `ryanCall`、`ryanText`（grep `const ryanCall`）。
