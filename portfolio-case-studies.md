# Portfolio — Case Study Copy
歐洲求職用,定位 **product / founder-y role**。四篇結構統一:Background → Strategy → Detail → Result。
語氣:產品口吻、不 dramatic。賣點是「看到問題 → 設計 → 自己把整個 stack 做完 → 快速上線」的 end-to-end ownership,不是純 UI designer。公司名一律中性 "my team / the team"。
每篇都要有一句把「範圍 vs 時間 / 自主運行」講白(force-multiplier 訊號)。Detail 講「決策與取捨」,不是 feature list。

---

## SECTION: What I've built with AI
*(三張卡的短文案,卡面用)*

| 卡 | 標題 | 描述(兩行) |
|---|------|------|
| 1 | **AI Interview Workbench** | Recording in, structured evaluation out. Designed, built, and shipped solo — now used by every team. |
| 2 | **Personal Investing Back-Office** | Two self-hosted bots for running my own money: one consolidates assets scattered across banks, the other reads whether a stock I hold is turning bullish or bearish. Both I just ask. |
| 3 | **Europe Jobs Board** | A job monitor I built so my partner could chase work abroad without quitting his day job: it scans 8 job sites across Europe daily and sharpens itself from the jobs he waves off. |

---

## 1. AI Interview Workbench
*Turning interview recordings into structured hiring evaluations — designed, built, and shipped solo, end to end.*
`Product Design · Frontend · Deployment (solo) · 2026`

**Background**
Our hiring platform allowed one evaluator per interview — but two of us were always in the room. Every session ended with a manual handoff: emailing recordings, sharing memos, reconstructing each other's notes before either of us could write a word. The evaluation form made it worse, so we'd both independently built the *same* workaround — upload the recording to NotebookLM with our HR format, open a separate GPT session to draft the behavioural answers, then copy everything back by hand. Five interviews a week, same friction every time. When two people invent the identical hack, that's a product waiting to be built. I built it.

**Strategy**
The key decision was what *not* to build. I deliberately didn't create a new AI interface for people to learn — we already knew what a good evaluation looked like: two specific forms, fixed fields, consistent language. So I made the AI's output land *inside the artifact people already trusted*, not beside it. The AI does the transcription, analysis, and first draft; the interviewer opens a near-complete evaluation and makes it theirs. And I scoped it to the whole chain — the two-interviewer coordination and the per-role context overhead, not just the writing — because patching one link would have left the workaround alive.

**Detail**
- **Match the output, not add an interface.** The generated evaluation maps field-for-field onto the two forms the team already used — adoption cost was effectively zero.
- **Role context, set up once.** Each job function links to its live JD, so the AI knows the role without anyone writing a prompt. Configure once, runs for every future interview.
- **Bias excluded by design.** Scoring draws only from the recording, the candidate's own behavioural examples, and job-fit notes. Background, education, and referrals never enter the input.

**Result**
What started as a tool for the design team — where I was running up to five interviews a week — spread by word of mouth to every function in the company. It cut write-up time by ~80% per interview; a one-hour recording turns around in ~20 seconds. Built and shipped solo, design through deployment.

*Metric cards:* `~80% — Write-up time cut` · `Every team — Adoption` · `Design→Deploy — Solo` · `Live — Status`

---

## 2. A Personal Investing Back-Office
*Two bots for running my own money: one that consolidates assets scattered across banks, and one that reads whether a stock I'm holding is turning bullish or bearish. Both self-hosted, both things I just ask.*
`Product Design · Full-stack · Automation (solo) · 2026`

**Background**
My money was spread across several banks and brokerages, and seeing the whole picture meant logging into each one and doing the math in my head — I never had a single, honest view of what I actually held or how I was doing. The second chore was just as manual: once I owned a stock, the real question was whether I should still be holding it — was it turning bullish or bearish right now? Answering that meant pulling the same pile of indicators every time. Two recurring problems, both screaming to be automated. So I built a bot for each and run them 24/7 on a home server.

**Strategy**
The decision was to build my own back-office rather than trust an app, and to keep each bot answering exactly one question I actually ask. The tracker's job is a single honest number: pull holdings from every bank and account into one view, across currencies, and never flatter it. The analysis bot's job is a verdict, not a dashboard — given a stock I hold, read the signals that genuinely move it (who's accumulating versus distributing, margin, moving averages, strength relative to the market) and come back with bullish or bearish, hold or exit. In both cases I'd rather ask a question in plain language than read another table.

**Detail**
- **One honest number across every bank.** The tracker consolidates holdings scattered across banks and brokerages, values them at live market prices, and normalizes multiple currencies to TWD at live exchange rates — labeled "approximate," because rates drift and claiming precision would be a lie — showing realized vs. unrealized P&L at a glance.
- **A bullish-or-bearish read on demand.** Ask the analysis bot about a stock I hold and it pulls the signals that matter — big-holder accumulation vs. retail, margin, moving averages, strength relative to the market — and returns a plain-language verdict: hold, reduce, or exit.
- **Talk to it, don't log in.** Both run as Discord bots I @-mention — "where do I stand?" / "is this still a hold?" — unattended 24/7 on a home server, redeployed with one command. Infrastructure I own end to end, no subscriptions.

**Result**
The tracker replaced five bank logins with one glance — it's my actual daily financial dashboard. The analysis bot turned a stack of indicators into a single question I can ask in plain language, so deciding whether to hold or sell takes a sentence instead of an evening. Together they're a personal back-office I built instead of bought, because the tools that existed couldn't see across my banks or answer the one question I cared about.

*Metric cards:* `Every bank — One view` · `24/7 — Self-hosted` · `Multi-currency — P&L` · `Bullish/Bearish — On demand`

---

## 3. Europe Jobs Board
*A job monitor I built to help my partner find work abroad — quietly scanning dozens of European markets so he doesn't have to. Solo, with AI as my force multiplier.*
`Full-stack · Data pipeline · Automation (solo) · 2026`

**Background**
My partner and I are in our thirties and want to spend these years living and working abroad — ideally somewhere in Europe. But "Europe" isn't one job market; it's dozens, each with its own sites, languages, and hiring norms. Checking LinkedIn and every national board by hand would have cost hours a week — hours my partner didn't have, since the search sat on top of a full-time job. So instead of him doing the searching, I built something to do the watching: a job monitor that scans the sources for us and surfaces what's actually out there, country by country.

**Strategy**
The core decision was to flip the work from *searching* to *monitoring*. A person can't realistically re-check dozens of job sites across a dozen countries every day; a system can. So I built one that runs the searches on a schedule and brings the results to us — and made it sharper over time with a simple feedback loop: when my partner waves off a job, one click logs why, and I retune the searches from those reasons each week. The goal was simple: turn an impossible daily chore into a short list he could act on between meetings.

**Detail**
- **A monitor that does the watching.** Scrapers check eight sources across European markets every weekday — including VPN-gated ones like Germany's StepStone — and the board updates itself, with its own alert if a sync ever fails. My partner stopped checking sites; the sites started reporting to him.
- **A filter that learns from "no."** Any bad match is one click from a reason — picked or typed in — and those reasons cluster *by country*, because a dealbreaker in one market is normal in another (an undisclosed salary is routine in the Nordics; a missing EU work permit isn't). I review the patterns weekly to retune each market's searches, so the list gets quieter as it learns what to stop surfacing.
- **Application drafts from the listing itself.** Every job wants the CV and cover letter tweaked to fit, which is the part that quietly eats an evening — so I built an AI step that reads a listing's details and generates a tailored CV and cover-letter draft on the spot, turning the worst part of applying into something to refine rather than write from scratch.
- **Built to fit a working life.** Multi-user accounts, saved favorites, document storage, and per-application status tracking — so the hunt slots into the cracks of a full-time job instead of demanding a free evening.

**Result**
My partner opens it every morning — it's the default starting point now, a short list with coffee instead of a night lost to a dozen open tabs. It's live, multi-user, and still scanning every weekday — a full product I built solo, end to end, with AI as the force multiplier that let one person ship the pipeline, the monitor, and the loop that keeps it sharp.

*Metric cards:* `8 sources — Across Europe` · `Daily — Self-monitoring` · `End-to-end — Solo` · `Live — In daily use`

---

## 4. Spellbook *(獨立 craft case study,非 AI 區)*
*A pocket spellbook that carried my nephews through their first day in the Wizarding World — in three languages, shipped in a day.*
`Product Design · PM · iOS Dev (solo) · 2026 · ~1 day`

> IP 注意:作品集標 personal / concept project(粉絲創作、非商業)。

**Background**
This one started with my two nephews, 5 and 7. We were taking them to The Wizarding World of Harry Potter at Universal Studios Japan for the first time, and the whole park is built around interactive spell-casting — you buy an interactive wand, then perform the right wand movement and incantation at marked spots to trigger a real effect. But the signs at each casting spot are only in Japanese and English, and they'd only ever read and watched Harry Potter in Chinese. I didn't want them following the crowd and half-getting it. I wanted them to really cast — and have a day they'd never forget: where each spell is, how to say and do it, and which movie it's from. So I built them a guide: a pocket spellbook that answers those three questions at a glance, in their hands before the trip.

**Strategy**
The park only gives you a paper map, and it's not very clear — so it's easy to walk right past a casting spot without knowing it's there. The core decision was to collapse everything you need at a spot — what to say, how to move the wand, where you are, which scene it's from — onto a single glanceable screen, so a first-timer never has to break the moment to look something up. That led to two more decisions. First, the wand motion was the real problem — the effect only fires when you trace the right path, and that's the one thing a paper sign can't teach — so each spell animates the movement for them to copy. Second, I didn't want it to feel like a plain lookup app. The whole park is about feeling like you're inside the story, so saying the spell out loud, the matching movie scene, the music, and the atmosphere were all in the plan from the start, not added at the end — speaking the incantation isn't really about translation, it's part of the magic.

**Detail**
- **A map so nothing gets missed.** Every spell is pinned to its real park coordinates — the single consolidated guide the park's own signage never gives you — so the group could clear each casting spot in order instead of stumbling onto them by luck.
- **Trace the motion, feel the scene.** The effect only fires when the wand traces the right path, so each spell animates the actual motion alongside the incantation — the part a static sign can't teach — wrapped in the matching movie scene, ambient music, and a dark atmospheric feel. The deliberate line between an app you consult and one that feels like it belongs in the Wizarding World.
- **Three languages, said out loud.** Each spell shows Chinese, Japanese, and English side by side with romanized pronunciation — so my nephews could say the incantation, not just read a sign in two languages they didn't speak, and feel like they were really casting it.
- **Watch the real scene, then cast it.** Each spell names the movie moment it's from and jumps straight to that scene on YouTube — so my nephews could watch the spell in the film, then turn around and cast it themselves.
- **One person, one day, the whole stack.** A SwiftUI iOS 17 app — tri-language cards, the coordinate-keyed spell map with movie cross-references, SpellCard and WandMotion animations, MusicPlayer integration, all on a custom typography system — designed, built, and shipped solo with AI-assisted development, concept to field-tested in about a day.

**Result**
Tested for real at USJ — my nephews loved it, and the whole family used it to find every casting spot without missing one. The proof that a complete, polished product can go from idea to your nephews' hands in a single day.

*Metric cards:* `~1 day — Concept to shipped` · `3 languages — ZH/JA/EN` · `Design→iOS — Solo` · `Field-tested — Status`
