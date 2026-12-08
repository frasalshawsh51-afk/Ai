# دليل الأدوات / Tool guide (initial set)

تاريخ التحقق: 2026-12-08 (توقيت الرياض). Checked on 2026-12-08 (Asia/Riyadh), Saudi Arabia first.

- المرجع التفصيلي لكل معلومة مع رابطها وحالتها: `research/tools/tools.json` (14 أداة). Full facts, URLs and per-field status: `tools.json`.
- أي الملفات تقرؤها كل أداة تلقائيًا: `research/tools/INSTRUCTION_FILES.md`. Instruction-file discovery: `INSTRUCTION_FILES.md`.
- سجلات الأدلة والاقتباسات: `research/tools/notes/`. Evidence logs with quotes: `notes/`.

> الأسعار والأعمار والتوفّر تتغيّر كثيرًا، فاعرض تاريخ التحقق بجانبها دائمًا. Prices, ages and availability change often: always show the check date next to them, and link to the official page.

**حالة المعلومة / Status:**
- «مؤكّد» verified: صفحة رسمية قرأناها اليوم.
- «جزئي» partial: مصدر رسمي غير مباشر، مثل نسخة مؤرشفة أو استنتاج.
- «غير مؤكّد» needs-verification: لم نجد مصدرًا رسميًا.

Across all 14 records: 193 fields or items verified, 42 partial, 9 needs-verification.

---

## 1. أي أداة لأي مهمة؟ / Which tool for which job

| المهمة / Job | ابدأ بـ / Start with | البديل / Alternative | انتبه / Watch out |
|---|---|---|---|
| أول محادثة مع الذكاء الاصطناعي / First AI conversation | ChatGPT | Claude (18+) | راجع كل ناتج قبل استخدامه |
| كتابة المحتوى ووصف المشروع / Content and project briefs | ChatGPT | Claude | لا تنسب نص الذكاء الاصطناعي لإنسان |
| كتابة ملفات تعليمات المشروع / Writing project instruction files | ChatGPT أو Claude | مشاريع ChatGPT أو Claude | كل أداة تقرأ ملفاتها فقط |
| صورة فوتوغرافية حقيقية / Real photo | Unsplash | لا يوجد | تجنّب الوجوه الواضحة والشعارات في العمل التجاري |
| توليد صورة / Generate an image | ChatGPT Images | Adobe Firefly | ضع النص العربي خارج الصورة المولّدة |
| ألوان الهوية / Brand colours | Coolors | لا يوجد | افحص تباين النص والخلفية |
| خط عربي / Arabic typeface | Google Fonts | لا يوجد | 54 عائلة عربية فقط |
| مراجع لمواقع / Website references | Land-book | لا يوجد | استلهم ولا تنسخ |
| بناء موقع / Build a website | Claude Code | OpenAI Codex | ابدأ بوضع الموافقة اليدوية |
| نشر موقع ثابت / Publish a static site | Netlify Drop | لا يوجد | كل نشر يستهلك 15 من 300 رصيد شهري |
| لقطة فيديو بالذكاء الاصطناعي / AI video clip | Adobe Firefly | Higgsfield (18+) | سجّل اسم النموذج الذي استخدمته |
| مونتاج ونصوص وترجمة / Edit, titles, captions | CapCut | لا يوجد | موسيقى مكتبة CapCut ليست للعمل التجاري |
| وكيل ينفّذ مهمة / An agent doing a task | OpenClaw | لا يوجد | مجلد تدريبي ووضع «Ask me» |

### الأدوات والمسارات / Tools × learning paths

| Tool | ai-foundations | images | websites | project-context | references | video | content | agents | complete-project |
|---|---|---|---|---|---|---|---|---|---|
| ChatGPT | ● | ● | | ● | | | ● | | ● |
| ChatGPT Images | | ● | | | ● | ● | | | ● |
| Claude | ● | | | ● | | | ● | | ● |
| Claude Code | | | ● | ● | | | | | ● |
| OpenAI Codex | | | ● | ● | | | | | ● |
| OpenClaw | | | | ● | | | | ● | |
| Higgsfield | | ● | | | | ● | | | ● |
| Adobe Firefly | | ● | | | | ● | | | ● |
| CapCut | | | | | | ● | | | ● |
| Unsplash | | ● | ● | | ● | | | | ● |
| Coolors | | ● | ● | ● | | | | | ● |
| Google Fonts | | ● | ● | ● | | | | | ● |
| Land-book | | | ● | | ● | | | | ● |
| Netlify Drop | | | ● | | | | | | ● |

Path ids map to directive sections §10–§18 (`tools.json → path_ids`). The learning-design track may rename them.

---

## 2. مسار المبتدئ حسب الوجهة / Recommended beginner path per destination

### الصور / Images
1. اختر صورة مرجعية من Unsplash، وسجّل اسم المصوّر ورابط الصورة.
2. اختر 5 ألوان في Coolors، وافحص التباين.
3. ولّد الصورة في ChatGPT Images، وغيّر شيئًا واحدًا في كل طلب.
4. اختر خطًا عربيًا من Google Fonts للعنوان، وأضف العنوان خارج الصورة المولّدة.
5. اختياري: جرّب الطلب نفسه في Adobe Firefly وقارن النتيجتين.

English: Unsplash reference → Coolors palette → ChatGPT Images (one change per request) → Arabic title in a Google Font, added outside the generated image → optional Firefly comparison. Gap: the directory has no verified image editor for adding Arabic text yet (see §5).

### المواقع / Websites
1. اكتب وصف مشروعك مع ChatGPT أو Claude، واحفظه في PROJECT_BRIEF.md.
2. اختر 3 مواقع من Land-book، وصف ما يعجبك فيها بكلماتك.
3. اكتب ألوانك من Coolors وخطوطك من Google Fonts في DESIGN_SYSTEM.md.
4. ابنِ الصفحة بـ Claude Code (18+ واشتراك مدفوع) أو OpenAI Codex (حساب ChatGPT).
5. انشر المجلد بسحبه إلى Netlify Drop، وافتح الرابط من جوالك.

English: brief (ChatGPT/Claude) → 3 references in your own words (Land-book) → DESIGN_SYSTEM.md (Coolors + Google Fonts) → build (Claude Code, or Codex) → publish (Netlify Drop). Learners under 18 use Codex, not Claude Code. Free and Go users get Codex in the ChatGPT desktop app; whether they can use the CLI is not confirmed.

### الفيديو / Video
1. اكتب لوحة قصة من 3 لقطات مع ChatGPT أو Claude.
2. جهّز صور اللقطات من ChatGPT Images أو من تصويرك.
3. حوّل صورة إلى لقطة مدتها 5 ثوانٍ في Adobe Firefly. Higgsfield لمن عمره 18 فأكثر فقط.
4. ركّب الفيديو في CapCut بصوتك، وأضف العنوان العربي.

English: storyboard → frames → 5-second clip (Firefly; Higgsfield for adults only) → edit in CapCut with your own voice. Never use CapCut library music in commercial work.

### المحتوى / Content
1. اكتب فكرتك بالعربية في ChatGPT أو Claude، واطلب أسئلة توضّحها.
2. أنشئ مشروعًا في ChatGPT Projects أو Claude Projects، واكتب في تعليماته الجمهور والنبرة.
3. راجع كل معلومة قبل النشر.

English: draft in Arabic → put audience and tone in project instructions so every chat follows them → fact-check before publishing. Choose the prompt language per task; English is not always better (directive §16).

### الوكلاء / Agents
1. تعلّم ملفات التعليمات أولًا مع Claude Code أو Codex.
2. شغّل OpenClaw بوكيل تدريبي مجلده فيه ملاحظات خيالية.
3. امنع الأوامر والويب والرسائل، واستخدم وضع «Ask me»، وراجع كل نتيجة بنفسك.

English: instruction files first (Claude Code/Codex) → OpenClaw training agent with fictional notes, commands/web/messages blocked, «Ask me» mode, human review. The default OpenClaw install is powerful (full tools, no exec prompts), so the restricted setup is required.

---

## 3. العمر والحساب والتكلفة / Age, account and cost

| Tool | العمر / Age | الحساب / Account | البداية المجانية / Free start | الحد الأدنى / Minimum for main use | السعودية / Saudi | Status |
|---|---|---|---|---|---|---|
| ChatGPT | 13+، ودون 18 بإذن وليّ الأمر | التجربة بلا حساب؛ الحفظ يحتاج حسابًا | نعم | Free | متاح | verified |
| ChatGPT Images | 13+، ودون 18 بإذن وليّ الأمر | قد يُطلب الدخول | نعم، بعدد محدود | Free | متاح | verified |
| Claude | 18+ | نعم | نعم | Free | متاح | verified |
| Claude Code | 18+ | نعم، باشتراك مدفوع | لا | Pro: 20$ شهريًا (89.99 ريالًا في App Store) | متاح | verified |
| OpenAI Codex | 13+، ودون 18 بإذن وليّ الأمر | حساب ChatGPT | نعم، تطبيق الكمبيوتر | Free (desktop) · Plus للطرفية | متاح | partial |
| OpenClaw | حسب مزوّد النموذج | لا حساب للبرنامج؛ يحتاج مزوّد نموذج | البرنامج مجاني | اشتراك أو مفتاح API من المزوّد | حسب المزوّد | partial |
| Higgsfield | 18+ | نعم للتوليد | خطة بلا رصيد شهري | Starter: 19$ شهريًا (سعر أمريكي) | غير مذكور | partial |
| Adobe Firefly | 13+ لحساب Adobe، والقاصر بموافقة وليّ الأمر | Adobe ID | نعم، توليد يومي محدود | Standard: 43.07 ريالًا شهريًا | غير مستثناة | partial |
| CapCut | 13+، ودون 18 بموافقة وليّ الأمر | للمواد داخل التطبيق | نعم | Free | متاح | verified |
| Unsplash | 13+ | لا للتصفح | نعم | Free | متاح | verified |
| Coolors | أكثر من 14، والقاصر بإشراف | لا للبدء | نعم | Free | غير مذكور | verified |
| Google Fonts | لا شرط | لا | نعم | Free | متاح | verified |
| Land-book | 16+ للحساب | لا للتصفح | نعم، محدود | Free | غير مذكور | partial |
| Netlify Drop | 13+ | لا للنشر الأول؛ نعم لحفظ الموقع | نعم، 300 رصيد شهريًا | Free | غير مذكور | verified |

Notes for the table:
- **Teens (13–17):** ChatGPT, ChatGPT Images and Codex need a parent's or guardian's permission. CapCut needs guardian consent. Firefly needs consent below legal age. Coolors allows over-14s under adult supervision. Unsplash and Netlify are 13+. Land-book accounts are 16+, so younger learners browse with the teacher. **Claude, Claude Code and Higgsfield are 18+.** OpenClaw follows the age rule of whichever model provider is connected.
- **App-store ratings differ from the terms.** Examples: ChatGPT is 13+ on the Saudi App Store but 12+ on Google Play; Firefly is 3+ on Google Play while Adobe IDs need 13+. The terms are the rule to follow.
- **Prices:** USD prices exclude tax unless stated. Saudi App Store prices are in SAR and can differ from web prices. Where the status is not verified, the product should show «راجع الصفحة الرسمية» instead of a number.
- **Saudi «غير مذكور»** means the vendor publishes no country list and names no restriction for Saudi Arabia. It does not mean the tool is blocked.

---

## 4. مفاجآت مهمة / Key surprises for the course team

1. **Claude Code now reads `AGENTS.md`**, but only when there is no `CLAUDE.md` in the start folder or above (v2.1.277+). With both files, put `@AGENTS.md` inside `CLAUDE.md`. Writing «read AGENTS.md» in words does not load it. This project's own `ai-school/CLAUDE.md` does exactly that; a one-line `@AGENTS.md` import would fix it (lead's decision; outside this track's write scope).
2. **Codex ignores `CLAUDE.md`** unless it is added to `project_doc_fallback_filenames`. It reads AGENTS files once per session, so restart Codex after editing.
3. **Claude has no Arabic interface**, and its iOS app is rated 18+ in Saudi Arabia. You can still chat with it in Arabic. ChatGPT's iOS app lists Arabic among its languages.
4. **Higgsfield is adults-only (18+) and web-only.** It has no official app, so any «Higgsfield» app is a copy. It may train its models on users' uploads and results.
5. **ChatGPT works without an account** in supported countries, but chats are not saved. Pro now has three tiers ($100 / $200 / $500).
6. **Netlify Free is credit-based.** About 20 deploys a month fit in 300 credits. When credits run out, every site on the account goes offline until the reset. New teams' sites start private.
7. **Vercel's free plan is non-commercial only, and GitHub Pages bans business use.** That is why Netlify Drop was picked for freelancers.
8. **The Unsplash Terms ban using its images in AI datasets or training.** Free photos carry no guarantee of model or property releases.
9. **CapCut has two price lists.** On the web a Saudi visitor sees Pro at SAR 79.99 a month; in the iOS app Pro is SAR 59.99 and Standard SAR 29.99.
10. **OpenClaw no longer reads `TOOLS.md` or `HEARTBEAT.md`.** Sub-agents receive only `AGENTS.md`.

---

## 5. ما زال غير مؤكّد / Everything still unknown

**Cross-cutting**
- No verified tool in this set for adding Arabic text to an image. Canva was not verified in earlier research. Choose and verify one before the images path is built.
- Arabic text quality inside AI-generated images (ChatGPT Images, Firefly) is not documented by any vendor.
- Netlify, Coolors, Land-book and Higgsfield do not mention Saudi Arabia (no country list); sign-up and payment from Saudi Arabia were not tested.

**Per tool**
- **ChatGPT:** web prices in SAR (chatgpt.com/pricing loads them by script); a second «ChatGPT Plus» App Store item at SAR 899.99 with no billing period; the Windows minimum for the new desktop app; free-tier numbers (not published).
- **ChatGPT Images:** list of available aspect ratios.
- **Claude:** web price in SAR and VAT; Team and Enterprise prices; Google Play rating.
- **Claude Code:** API (Console) prices; exact desktop labels (screenshot before recording).
- **OpenAI Codex:** whether Free and Go users can use the CLI and IDE extension; an official undo command (teach Git instead); desktop permission-menu labels; Plus price in SAR on the web.
- **OpenClaw:** a minimum age for the software itself (none found; absence is not proof).
- **Higgsfield:** SAR price; Arabic interface; one help FAQ says «plans are paid» while a Free plan is listed.
- **Adobe Firefly:** adobe.com and helpx.adobe.com returned 403. Prices, credits, age and country facts come from Adobe's content origin, Adobe's price service and archive copies. To confirm in a browser: SAR prices; Pro credits (4,000 or 7,000); the Firefly Video Model's maximum clip length; whether Arabic prompts are «explicitly supported»; which video model a first-time user gets by default.
- **CapCut:** free-plan export resolution; desktop OS minimums (page text looks old); Saudi-dialect caption accuracy; which tier the iOS yearly item belongs to.
- **Unsplash:** whether uploading an Unsplash photo to an AI tool as a reference counts as «AI datasets or training» (not stated; safest is to describe the reference or use your own photo); whether log-in is required before a free download; Unsplash+ monthly price ($10 or $12) and SAR price; Terms update date; Android app.
- **Google Fonts:** Apache and Ubuntu Font Licence texts were not reviewed in detail.
- **Coolors:** which export formats are free; Arabic interface.
- **Land-book:** the live site blocked automated tools, so every fact comes from archive copies (Oct–Dec 2026). Open the pricing and Terms pages by hand from Saudi Arabia before publishing.
- **Netlify Drop:** the claim window (1 hour) is stated in the CLI doc and Netlify's blog, not in the Drop guide; the live Drop page was not opened.
- **Instruction files:** see `INSTRUCTION_FILES.md` §8. Open questions include Codex's 32 KiB cap (per file or combined), whether ChatGPT project files are read in full, and Claude Code's version dependence (v2.1.277+).

---

## 6. كيف تحدّث هذا الدليل / How to update

1. غيّر المعلومة في `tools.json` أولًا، مع الرابط وتاريخ التحقق والحالة. Edit `tools.json` first (value, URL, date, status).
2. لا تكتب «مؤكّد» دون صفحة رسمية قرأتها. Never mark verified without an official page you read.
3. حدّث هذا الملف إذا تغيّر اختيار أو عمر أو سعر. Update this file when a pick, age or price changes.
4. افحص النص العربي بالأمر: `python3 ~/.openclaw/agents/main/agent/workshop-skills/sharp-arabic-copy/scripts/check_copy.py research/tools/TOOLS.md --type any`
