# AUDIENCE: four short personas

Owner: `brand-strategy`. Version 1, 2026-12-08 20:32 (Asia/Riyadh).
Basis: directive §5 (target audience) and §30 (emotional arc), the owner's vision, and verified tool facts in `research/tools/tools.json` (snapshot read 2026-12-08 20:12).

**Read this first.** No interviews, surveys or user tests have been done for this project. Every persona is a fictional, reasoned sketch. Each statement is tagged:
- **[directive]**: stated in `docs/MASTER_DIRECTIVE.md` or the owner's vision;
- **[verified]**: a fact with a source;
- **[assumption]**: our hypothesis, to be tested before it drives a big decision.

Names are fictional. Arabic lines in quotes are imagined inner thoughts, written in the dialect people think in; they are not real quotes.

---

## 1. Reem, 15: the complete beginner

| | |
|---|---|
| Who | A secondary-school student in a Saudi city who has never coded or designed and is curious about AI. The age comes from the directive's readability rule. **[directive]** |
| Wants to make | Something she can show friends: a poster for her school club, a page about a hobby, a short video. **[assumption]** |
| Inner voice | «أبي أسوي شي حلو أوريه صحباتي، بس ما أعرف من وين أبدأ.» |
| Fears | Being told it is too hard; English-heavy screens; needing a card or an account; looking silly. **[assumption]** |
| Context | Short sessions after school; no payment card of her own. **[assumption]** |
| Devices | Mostly a phone; sometimes a shared family or school computer. **[assumption]** |
| Tool limits | Claude and Claude Code: 18+ (Anthropic consumer terms). Higgsfield: 18+. ChatGPT, ChatGPT Images and OpenAI Codex: 13+, and under 18 needs a parent's or guardian's permission. Unsplash: 13+. All **[verified]** in `research/tools/tools.json`, with sources there (for example https://www.anthropic.com/legal/consumer-terms and https://openai.com/policies/row-terms-of-use/). |
| Needs from us | A first result in minutes without an account; local simulations and prepared exercises instead of tools she may not use (§5) **[directive]**; a tone that is friendly without being childish **[assumption]**. |
| Likely first choice | «ما أعرف من وين أبدأ» or images and identity. **[assumption]** |
| Success at 5 minutes | She has a poster she made from her own sentence and can save it. |
| What loses her | A long intro, a login wall, a tool she is not allowed to use. **[assumption]** |

## 2. Abu Fahad, 42: the small-business owner

| | |
|---|---|
| Who | Owns a small café in Riyadh with a few staff and runs the marketing himself. **[assumption]** |
| Wants to make | A one-page site or menu page, promotional images with readable Arabic text, a consistent look. **[assumption]** |
| Inner voice | «أبي صفحة لمحلي وصور للعروض، بدون ما أدفع لكل مصمم كل مرة.» |
| Fears | Paying for the wrong subscription; jargon; results that look fake or cheap; courses that over-promise; losing a week. **[assumption]** |
| Context | Very little free time, learning in short bursts between work; judges by business value; prefers clear costs before starting. **[assumption]** |
| Devices | Phone first; a laptop for longer tasks. **[assumption]** |
| Needs from us | Business-shaped projects (the coffee-shop example in §11) **[directive]**; one recommended tool with its cost stated only once verified; a checklist to judge a result or a freelancer's work. **[assumption]** |
| Likely first choice | Websites («ابنِ موقعك بلغتك») or images. **[assumption]** |
| Success at 5 minutes | A first version of his café page on screen, built from his own description. |
| What loses him | Theory first, vague promises, a tool tour with no result. **[assumption]** |

## 3. Nouf, 27: the freelancer and content creator

| | |
|---|---|
| Who | Writes and designs social content for small brands as a freelancer; edits short videos. **[assumption]** |
| Wants to make | Faster deliveries and new services to sell: landing pages, brand kits, short promotional videos. **[assumption]** |
| Inner voice | «أبي أسلّم أسرع وأضيف خدمات جديدة، بس ما أبي شغلي يطلع شبه الكل.» |
| Fears | Generic AI-looking work; licence problems with images; tool overload; falling behind other creators. **[assumption]** |
| Context | Juggles several clients; learns from short videos and posts; likely already tried a chat assistant. **[assumption]** |
| Devices | Laptop for production, phone for everything else. **[assumption]** |
| Needs from us | Repeatable workflows and editable prompts (§20) **[directive]**; quality checklists; clear licence rules for images (§11, §21) **[directive]**; Arabic typography on images done right. **[assumption]** |
| Likely first choice | Video («من الفكرة إلى المشهد») or content writing. **[assumption]** |
| Success at 5 minutes | A storyboard or caption set she would actually send to a client, plus the prompt she can reuse. |
| What loses her | Beginner hand-holding with no professional depth; claims she cannot verify. **[assumption]** |

## 4. Sultan, 31: the designer

| | |
|---|---|
| Who | A brand and interface designer with strong visual skills who does not code. **[assumption]** |
| Wants to make | Working websites from his own designs without waiting for a developer; AI agents that follow his design rules. **[assumption]** |
| Inner voice | «أصمّم كويس، بس كل مرة أحتاج مبرمج عشان التصميم يصير موقع.» |
| Fears | Losing quality and control; broken Arabic typography in AI output; code he cannot fix; a school whose own design looks amateur. **[assumption]** |
| Context | Desk-based work; a high visual bar; judges the school by its craft within seconds. **[assumption]** |
| Devices | Desktop or laptop first; checks results on a phone. **[assumption]** |
| Needs from us | Project context files such as `DESIGN_SYSTEM.md` and `CLAUDE.md` (§13) **[directive]**; visual references used well (§14) **[directive]**; a coding-agent workflow with previews and safe changes (§12) **[directive]**; a polished identity. **[assumption]** |
| Likely first choice | Websites, then project rules and Markdown. **[assumption]** |
| Success at 5 minutes | Sees how a one-page design rule file changes what an agent builds (prepared simulation, labelled). |
| What loses him | Clumsy visuals, toy examples, or hiding the advanced layer. **[assumption]** |

---

## 5. What the four share, and what it means for the brand

| Pattern | Meaning for the brand and product |
|---|---|
| They come for a result, not for knowledge about AI. **[directive: owner's vision]** | Lead with made things; the hero is «ماذا تريد أن تصنع اليوم؟». |
| Their main fear is wasted time or money. **[assumption]** | Say once and clearly whether a tool needs an account or a paid plan; never hide it. |
| They think in their own dialect and read فصحى easily. **[assumption]** | D3: light Saudi phrasing in hooks, simple فصحى in explanations. |
| Two of them (Reem, Abu Fahad) start on a phone. **[assumption]** | Mobile first for the homepage and the first lesson. |
| Two of them (Nouf, Sultan) judge the visual quality first. **[assumption]** | «Simple» must still look professional; the brand cannot look like a children's app. |
| The youngest cannot use several key tools. **[verified]** | Every first lesson must work with local simulations and prepared exercises. |

## 6. Questions to validate (before they drive big decisions)

1. Which device do first-time visitors use? Measure with privacy-respecting analytics after launch, or ask in early interviews.
2. Does light Saudi phrasing feel friendly or unprofessional to the business owner and the designer?
3. Which destination do people pick first when the five are shown together?
4. Can a first-time visitor reach a first result in about five minutes (directive §28 target)? Test with real beginners; do not claim it until tested.
5. Does the name direction (see `brand/strategy/NAMES.md`) read clearly to all four?
