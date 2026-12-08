# NAMES: candidates, three name directions, domain evidence

Owner: `brand-strategy`. Version 1.1, 2026-12-08 20:30 (Asia/Riyadh).
**Change in 1.1:** the recommendation moved from «صنعة» to **«يصير»**. San3a Tech, a maker-education company in Cairo, lists a brand called «San3a Academy» (evidence in §4.1 and §5). Also added §6, the names and words already taken in this space, based on `research/references/COMPETITIVE_LANDSCAPE.md`.
Status: proposals only. **Nothing was bought, reserved or registered.** Trademark availability for every name: **«غير متحقق»**.
Pairs with `CREATIVE_BRIEF.md` (one name direction per creative territory) and `BRAND_STRATEGY.md` (taglines, voice).

---

## 1. Naming criteria (used to screen every candidate)

1. **Arabic first.** The name is an Arabic word with a meaning tied to the philosophy: make first, learn by doing, master step by step.
2. **Easy to say** in Saudi Arabia and understood across the Arab world; a Latin form that non-Arabic speakers can pronounce.
3. **Not tied to «AI».** The school teaches making; AI is the tool of this decade. No «ذكاء», «AI», «GPT» or robot words, so the name survives the next wave of tools.
4. **Works in a sentence.** «تعلّمت في …»، «سجّلت في …»، «جرّب …». Verbs are harder than nouns here.
5. **No bad readings:** no negative dialect meaning, no religious phrase, not a common personal name, no political association.
6. **Distinct from Arabic learning platforms** already in the space (see `research/references/COMPETITIVE_LANDSCAPE.md`).
7. **Ownable online:** a short `.sa` and a workable `.com` or `.school` without paying a reseller.

## 2. Method and evidence rules

| Check | Method | Meaning of the result | When (UTC) |
|---|---|---|---|
| `.com` | Verisign RDAP: `curl https://rdap.verisign.com/com/v1/domain/<name>.com` | HTTP 200 = registered; HTTP 404 = not registered | 2026-12-08T17:03:53Z to 17:04:07Z; 17:06:58Z; 17:10:35Z |
| `.com` details | same RDAP JSON, `events` and registrar entity | registration and expiry dates | 2026-12-08T17:06:58Z |
| `.sa`, `.com.sa`, `.السعودية` | SaudiNIC WHOIS: `whois -h whois.nic.net.sa <domain>` | «No Match for domain» = not registered; «Registrant Name» = registered | 2026-12-08T17:04:34Z to 17:04:55Z; 17:05:29Z to 17:06:22Z; 17:09:40Z to 17:10:35Z |
| `.school`, `.academy`, `.ai` | RDAP at `https://rdap.identitydigital.services/rdap/domain/<domain>` (server taken from the IANA bootstrap file `https://data.iana.org/rdap/dns.json`) | 200 = registered; 404 = not registered | 2026-12-08T17:04:34Z to 17:04:55Z; 17:06:58Z |
| `.app` | RDAP at `https://pubapi.registry.google/rdap/domain/<domain>` (same bootstrap file) | 200 = registered; 404 = not registered | 2026-12-08T17:04:34Z to 17:04:55Z |
| Existing brands | WebSearch (standard) in Arabic and English, plus web_fetch of the pages cited | a match found, or none found in that search | 2026-12-08, 17:03Z to 17:26Z |
| Final re-check of the key domains | same methods | unchanged: yseer.sa, sawwi.sa, san3a.sa and the three `.السعودية` names «No Match»; yseerschool.com, sawwischool.com, alsan3a.com, san3aschool.com 404; yseer.school, sawwi.school, san3a.school 404 | 2026-12-08T17:31:06Z to 17:31:37Z |

Notes on the evidence:
- The first SaudiNIC run returned empty answers for some names (likely rate limiting). Those names were queried again with 4 to 5 second pauses; only answers containing «No Match» or «Registrant Name» are recorded below. An empty answer is never recorded as «not registered».
- «Not registered» describes the registry on that date only. It does not mean the name can be bought: registries can reserve names or price them as premium, and SaudiNIC has eligibility rules for `.sa` (check the current rules at https://nic.sa, reachable 2026-12-08T17:08:03Z; rules not reviewed in this pass).
- Registrant names below come from the public SaudiNIC WHOIS answer and are company names, not private persons.
- Arabic domain names were converted to punycode with Python's IDNA codec: صنعة = `xn--ogbxm5c`, يصير = `xn--wgbh6db`, سوي = `xn--ygb6bg`, السعودية = `xn--mgberp4a5d4ar`.
- A web search that finds nothing is weak evidence: common Arabic words return noisy results. Each «none found» below means «none found in that search», nothing more.

## 3. Long list (20 candidates)

| # | Arabic | Latin | Meaning | Fits | `.com` (RDAP) | `.sa` (WHOIS) | Screen notes | Verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | صَنعة | Sanʿa (san3a) | the craft a person masters; same root as «تصنع» | A | san3a.com registered (since 2026-05-28); sanaa.com registered (since 1997-12-28); **alsan3a.com not registered**; san3aschool.com not registered | **san3a.sa not registered**; alsan3a.sa not registered; sanaa.sa registered («الغرفة التجارية الصناعية بالمنطقة الشرقية») | San3a Tech (Cairo) runs maker spaces and lists a brand «San3a Academy» (§4.1); Latin «Sanaa» is also the capital of Yemen | Direction A, not recommended (§5) |
| 2 | يصير | Yseer | «becomes» in فصحى and «it can be done» in Saudi speech | B | yseer.com registered (since 2022-05-17); **yseerschool.com, yseerapp.com not registered** | **yseer.sa not registered**; yaseer.sa registered («شركة يسير للاستثمار») | Latin looks like «يسّر» Yesser, the former Saudi e-government programme (source in §4.2) | **Direction B, recommended** |
| 3 | سوّي | Sawwi | «make it» in Saudi speech; «سوّى» in فصحى = shaped it and made it right | C | sawwi.com registered (since 2020-06-19); sawwiapp.com registered; **sawwischool.com not registered** | **sawwi.sa not registered**; sawi.sa registered (OMNI MEDIA AND TECH LLC) | no exact match found; similar sounding Sawwagy, Sawwikly, Sawa (§4.3) | **Direction C** |
| 4 | نبني | Nabni | «we build» | C | nabni.com registered (since 2016-06-10); nabnischool.com not registered | nabni.sa registered («شركة نبني لخدمات الأعمال») | a Saudi contractor «Nabny Limited Company» also exists (source in §4.4) | dropped: name already used by Saudi companies |
| 5 | حِرفة | Hirfa | craft, trade | A | registered; hirfaschool.com not registered | hirfa.sa not registered | a fashion app «حرفتي» Herfaty exists (https://apps.apple.com/ae/app/herfaty/id6470136960, search result 2026-12-08); can suggest manual trades | fallback for A |
| 6 | دُربة | Durba | skill gained by practice | A, C | registered | durba.sa not registered | same root as «دروب», a Saudi learning platform; word less known to teenagers (assessment) | reserve |
| 7 | مِراس | Miras | practice, seasoning | A | registered | miras.sa registered (NATIONAL INFO CENTER) | Turkish «miras» = inheritance; «صعب المراس» = hard to deal with | dropped |
| 8 | مَعمل | Maamal | lab; a place of doing | A, B | maamal.com and ma3mal.com registered | maamal.sa and ma3mal.sa not registered | generic word; in the Levant it means «factory»; lab feels scientific | reserve |
| 9 | ورشة | Warsha | workshop | A | registered | warsha.sa registered («شركة حلول التطبيقات لتقنية المعلومات») | in everyday Saudi use often a car repair shop; generic | dropped |
| 10 | وَصف | Wasf | description | B | registered | wasf.sa registered («شركة وكالة وصف») | an agency already uses the name | dropped |
| 11 | خامة | Khama | raw material; raw talent in Gulf speech | C | registered | khama.sa not registered | Latin may be misread as «Kama» | reserve |
| 12 | بالعربي | Bilarabi | «in Arabic»; also «plainly» | B | registered | bilarabi.sa not registered | descriptive phrase, hard to protect (assessment) | dropped |
| 13 | فِراسة | Firasa | keen discernment; echoes the founder's name | any | registered | firasa.sa registered («مكتب فراسة للاستشارات الادارية») | ties the school to one person | dropped |
| 14 | مُسوّدة | Musawada | a draft | C | registered | musawada.sa not registered | long; hard in Latin | dropped |
| 15 | فاصلة | Fasila | comma | B | registered | fasila.sa registered («مؤسسة فاصلة 88») | | dropped |
| 16 | خربشة | Kharbasha | scribble | C | registered | kharbasha.sa not registered | long; hard in Latin; too informal for professionals | dropped |
| 17 | نصنع | Nasna | «we make» | A, C | registered | nasna.sa registered («شركة نصنع للتجارة») | | dropped |
| 18 | تصير | Tseer | «(it) becomes» | B | tseer.com registered | tseer.sa not registered; tseer.school not registered | variant of «يصير» without the Yesser look | variant of B |
| 19 | أصنع | Asna | «I make» | A | registered | asna.sa registered (a technology company) | Latin reads as the name «أسنى» or the town «إسنا» | dropped |
| 20 | إملاء | Imla | dictation | B | registered | imla.sa not registered | recalls rote school dictation; «إملاءات» = imposed demands | dropped |

All 27 short `.com` names tested were registered; the only `.com` names found free are compounds (`alsan3a`, `san3aschool`, `sanaaschool`, `yseerschool`, `yseerapp`, `san3aapp`, `sawwischool`, `nabnischool`, `nabnii`, `hirfaschool`). Full raw results: §8.

---

## 4. Three name directions

### 4.1 Direction A: «صَنعة» Sanʿa (pairs with Territory A, The Open Workshop)

**Meaning and story.** «الصنعة» is the craft a person owns after making things again and again: «صاحب صنعة». The school's central question is «ماذا تريد أن تصنع اليوم؟», and the name comes from the same root. Creators already call their field «صناعة المحتوى». The story in one line: you come to make one thing and leave with a craft.

**Pronunciation.**
- Arabic: «صَنْعَة»، in Saudi speech often «صَنْعه».
- IPA: /ˈsˤan.ʕa/.
- For non-Arabic speakers: «SUN-ah», with a short catch in the throat before the final «ah».
- Latin spellings to choose from: «Sanʿa» (display, accurate), «San3a» (Arabizi, familiar to young Arabs online), «Sanaa» (easy, but identical to the city).

**Fit with the philosophy.** Strong: «تصنع» first (make), «صنعة» later (mastery). It covers every path (images, sites, video, writing, agents) because all of them are «صناعة».

**Distinctiveness.** Low in the learning space. The same name is already used in maker and technical education in the Arab region:
- almentor's partner page: «San3a Tech is a social enterprise with a mission to democratize technical innovation and personalized manufacturing … through its network of fab labs and maker spaces … STEM-based programs tailored for youth» (https://www.almentor.net/en/partners/Sanaa-Tech, fetched 2026-12-08T17:07:08Z).
- The Fab Academy page of its Cairo lab, under the heading «About San3a»: «San3aTech was officially launched in 2016 by young Egyptians to empower the Maker Movement and digital fabrication in the MENA region» and «San3a Tech Owens 4 main brands Fab Lab Egypt, San3a Hub, San3a events and San3a Academy» (quoted as written; https://fabacademy.org/2020/labs/egypt/, a 2020 page, fetched 2026-12-08T17:18:24Z).
- Its live site is titled «San3a Tech | Technology-driven human & technical capacity development» (https://www.san3atech.com/, fetched 2026-12-08T17:18:25Z).
Whether «San3a Academy» is still active was not verified.

**Risks.**
- **High:** confusion with San3a Tech and «San3a Academy»: the same Latin spelling, the same field (technical and maker education) and the same workshop imagery as Territory A. Its Arabic name and trademark registrations were not checked.
- In Latin, «Sanaa» is the capital of Yemen («صنعاء» in Arabic, a different spelling); Latin search results will mix the two.
- In classical criticism «الصنعة» is sometimes set against natural talent and can mean «artifice». Modern everyday use is positive (assessment).
- `.com` short forms are taken.

**Domain evidence.**

| Domain | Result | Method | Time (UTC) |
|---|---|---|---|
| san3a.sa | not registered («No Match») | SaudiNIC WHOIS | 2026-12-08T17:05:29Z to 17:06:22Z |
| san3a.com.sa | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| صنعة.السعودية (`xn--ogbxm5c.xn--mgberp4a5d4ar`) | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| alsan3a.sa | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| alsan3a.com | not registered (404) | Verisign RDAP | 2026-12-08T17:10:35Z |
| san3aschool.com | not registered (404) | Verisign RDAP | 2026-12-08T17:03:53Z to 17:04:07Z |
| san3a.school, sanaa.school, san3a.academy | not registered (404) | Identity Digital RDAP | 2026-12-08T17:04:34Z to 17:04:55Z |
| san3a.com | registered 2026-05-28, expires 2027-05-28, registrar Drop Catch Mining LLC | Verisign RDAP | 2026-12-08T17:06:58Z |
| sanaa.com | registered 1997-12-28 | Verisign RDAP | 2026-12-08T17:06:58Z |
| sanaa.sa | registered («الغرفة التجارية الصناعية بالمنطقة الشرقية») | SaudiNIC WHOIS | 2026-12-08T17:04:34Z |
| san3a.ai, sanaa.ai, san3a.app | registered (200) | Identity Digital / Google RDAP | 2026-12-08T17:04:34Z to 17:04:55Z |

### 4.2 Direction B: «يصير» Yseer (pairs with Territory B, Words Become Things)

**Meaning and story.** In فصحى «صار يصير» means «becomes»: your words become a page, an image, a scene. In Saudi speech «يصير» answers the beginner's real question, «هل أقدر؟», with «يصير». It promises possibility, not ease or expertise, which keeps the brand honest. The story in one line: «كلامك يصير موقع».

**Pronunciation.**
- Arabic: «يَصِير» (فصحى) and «يِصِير» (Saudi speech).
- IPA: /jaˈsˤiːr/.
- For non-Arabic speakers: «yeh-SEER».
- Latin spellings: «Yseer» (short), «Yaseer» (reads like the name «ياسر» and like «يسير»; yaseer.sa is taken).

**Fit with the philosophy.** Strong for natural language and for «technology without intimidation». Weaker for mastery: it says «possible», not «craft».

**Distinctiveness.** High in the learning space. No app, platform or company named «يصير» or «Yseer» was found in three searches (Arabic and English, 2026-12-08). This is weak evidence for the Arabic word because the verb is very common. A search for «"Yseer"» found no brand; its nearest Latin match was the Yser river (https://EN.wikipedia.com/wiki/Yser, search result). In Latin, «Yseer» also looks and sounds close to «Yesser» («يسّر»), the former Saudi e-government programme:
- Arab News reported «the completion of the first phase of the Kingdom's Yesser e-government program» (https://www.arabnews.com/saudi-arabia/celebration-marks-completion-of-yesser-e-government-first-phase-414165, published 2012-06-07, fetched 2026-12-08T17:08:49Z).
- A 2025 paper states: «All Yesser's projects and efforts were transferred to the DGA after its creation by a Saudi Arabian royal decree in March 2021» (https://arxiv.org/html/2508.17912v1, fetched 2026-12-08T17:26Z).
- yesser.gov.sa did not respond from here (curl, 2026-12-08T17:18:26Z).
- yseer.com is registered, but no site answered there (curl, 2026-12-08T17:25Z to 17:26Z).

**Risks.**
- Latin closeness to Yesser (above; the programme now sits within the Digital Government Authority) and to «يسير للاستثمار» (yaseer.sa).
- «ما يصير» is an everyday scolding phrase («that's not acceptable»); a headline could flip it on purpose, but some readers will hear the scold first.
- A verb is awkward as a noun: «سجّلت في يصير» sounds unnatural, so the brand needs a descriptor (options in §5).
- Outside the Gulf, Iraq and the Levant the «doable» sense is weaker; the فصحى sense still works.

**Domain evidence.**

| Domain | Result | Method | Time (UTC) |
|---|---|---|---|
| yseer.sa | not registered («No Match») | SaudiNIC WHOIS | 2026-12-08T17:05:29Z to 17:06:22Z |
| yseer.com.sa | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| يصير.السعودية (`xn--wgbh6db.xn--mgberp4a5d4ar`) | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| yseerschool.com | not registered (404) | Verisign RDAP | 2026-12-08T17:03:53Z to 17:04:07Z |
| yseerapp.com | not registered (404) | Verisign RDAP | 2026-12-08T17:06:58Z |
| yseer.school, yseer.academy | not registered (404) | Identity Digital RDAP | 2026-12-08T17:04:34Z to 17:04:55Z |
| yseer.com | registered 2022-05-17, expires 2029-05-17, registrar GoDaddy.com, LLC | Verisign RDAP | 2026-12-08T17:06:58Z |
| yaseer.sa | registered («شركة يسير للاستثمار») | SaudiNIC WHOIS | 2026-12-08T17:05:29Z to 17:06:22Z |
| yseer.ai, yseer.app | registered (200) | Identity Digital / Google RDAP | 2026-12-08T17:04:34Z to 17:04:55Z |

Variant: «تصير» Tseer avoids the Yesser look (tseer.sa and tseer.school not registered; tseer.com registered), but «تصير» is less idiomatic as «it can be done».

### 4.3 Direction C: «سوّي» Sawwi (pairs with Territory C, Scribble to Shipped)

**Meaning and story.** In Saudi speech «سوّي» means «make it» or «do it». In فصحى «سوّى الشيء» means to shape it and make it even and right. The name holds the whole territory: start rough today, finish well-formed. The shadda «ّ» could become the brand mark: a small sign that doubles a letter, as practice doubles a skill.

**Pronunciation.**
- Arabic: «سَوِّي».
- IPA: /ˈsaw.wi/.
- For non-Arabic speakers: «SAW-wee».
- Latin: «Sawwi»; «Sawi» is shorter but sawi.sa is taken.

**Fit with the philosophy.** Strong for «create first» and for the «Improve It» step. Medium for professional credibility.

**Distinctiveness.** Medium to high: no brand named exactly «Sawwi» or «سوّي» was found in two searches (2026-12-08). Similar-sounding names exist: «Sawwagy», a Saudi app that won a GITEX honour in 2016 (https://www.arabnews.pk/node/1000431, search result 2026-12-08, not fetched); «Sawwikly LLC», a marketing agency (https://techbehemoths.com/company/sawwikly-llc, search result, not fetched); «Sawa App» (App Store, search result).

**Risks.**
- Dialect: natural in the Gulf, Iraq and the Levant («سوّى»); in Egypt and North Africa other verbs are used, though the meaning is understood (assessment).
- Can feel too casual to entrepreneurs and designers.
- Written without the shadda («سوي») it can be read as «سَوِيّ» (sound, normal), which is harmless, and it sits close to «سِوى» (except), which is spelled differently.
- A verb as a noun: «في سوّي» sounds odd; needs a descriptor.

**Domain evidence.**

| Domain | Result | Method | Time (UTC) |
|---|---|---|---|
| sawwi.sa | not registered («No Match») | SaudiNIC WHOIS | 2026-12-08T17:05:29Z to 17:06:22Z |
| sawwi.com.sa | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| سوي.السعودية (`xn--ygb6bg.xn--mgberp4a5d4ar`) | not registered | SaudiNIC WHOIS | 2026-12-08T17:09:40Z to 17:10:35Z |
| sawwischool.com | not registered (404) | Verisign RDAP | 2026-12-08T17:06:58Z |
| sawwi.school, sawwi.academy | not registered (404) | Identity Digital RDAP | 2026-12-08T17:04:34Z to 17:06:58Z |
| sawwi.com | registered 2020-06-19, expires 2027-06-19, registrar Dynadot Inc; the site redirects to a domain-marketplace page (`domains.atom.com/lpd/name/sawwi.com`), so it may be listed for sale (not verified; buying is out of scope) | Verisign RDAP; curl | 2026-12-08T17:06:58Z; 17:25Z to 17:26Z |
| sawwiapp.com | registered (200) | Verisign RDAP | 2026-12-08T17:06:58Z |
| sawwi.ai, sawwi.app | registered (200) | Identity Digital / Google RDAP | 2026-12-08T17:04:34Z to 17:04:55Z |
| sawi.sa | registered (OMNI MEDIA AND TECH LLC) | SaudiNIC WHOIS | 2026-12-08T17:05:29Z to 17:06:22Z |

### 4.4 Why «نبني» was dropped

It was the first pairing for Territory C (the owner's own «خلّنا نبني أول موقع لك»). SaudiNIC WHOIS shows nabni.sa registered to «شركة نبني لخدمات الأعمال» (2026-12-08T17:04:34Z), and a Saudi contractor is listed as «Nabny Limited Company … a national contracting company in Saudi Arabia» (https://sabbar.com/en/jobs/companies/shrka-nbny, fetched 2026-12-08T17:08:49Z). The verb also leads another Arabic AI platform's slogan: «الذكاء الاصطناعي بالعربي: نعلّم، وندرّب، ونبني» (https://arabianaischool.com/, fetched 2026-12-08T17:16:55Z). The phrase stays available as copy: «خلّنا نبني» works as a hook under any name.

---

## 5. Comparison and recommendation

| Criterion | صنعة | يصير | سوّي |
|---|---|---|---|
| Fit with «make, understand, master» | strong (all three) | strong on «make»; «understand» is carried by the line «يصير، وتعرف ليش صار» | strong on «make» and «improve» |
| Covers all paths (images, sites, video, writing, agents) | yes | yes | yes |
| Saudi familiarity | high | high | very high |
| Understood across the Arab world | high (فصحى and everyday) | high in the فصحى sense «becomes»; the «doable» sense is strongest in the Gulf | medium |
| Professional credibility | high | medium to high | medium to low |
| Works as a noun in a sentence | yes («تعلّمت في صنعة») | needs a descriptor | needs a descriptor |
| Collisions found | **high:** San3a Tech (Cairo) and its brand «San3a Academy» in maker and technical education; Sanaa (city) in Latin | Latin look-alikes only: Yesser (a former government programme, now within the DGA) and the Yser river; none in learning | none exact; similar sounds (Sawwagy, Sawwikly, Sawa) |
| Best free domains found | san3a.sa, alsan3a.com, صنعة.السعودية | yseer.sa, yseerschool.com, yseer.school, يصير.السعودية | sawwi.sa, sawwischool.com, sawwi.school, سوي.السعودية |

**Recommendation: Direction B, «يصير» Yseer.** Changed in version 1.1 from «صنعة» (reason below).

Why:
1. **It names the product's real mechanic.** You say what you want in your own words, and it becomes a page, an image or a scene (directive §4).
2. **It answers the beginner's doubt honestly.** «يصير» promises that it can be done, not that it is effortless or that you become an expert overnight (§3: confidence without exaggerated promises).
3. **It travels.** The فصحى sense works across the Arab world, and the everyday sense feels at home in Saudi speech (D3).
4. **The evidence is clean in learning.** No learning brand named «يصير» or «Yseer» was found, and yseer.sa, yseerschool.com, yseer.school and يصير.السعودية are not registered (§4.2).
5. **Its weak side, mastery, can be carried by the line.** The brand line «يصير، وتعرف ليش صار» joins making and understanding (`BRAND_STRATEGY.md` §6).

Conditions before public use:
- A trademark search (§7) finds no conflict for «يصير», «Yseer» or the look-alike «Yesser» in Nice classes 41, 9 and 42.
- A descriptor is chosen, because a verb is awkward as a noun. Options to test: «يصير: اصنع بالذكاء الاصطناعي» or «يصير: مدرسة عربية للصنع بالذكاء الاصطناعي». Never use the exact phrase «مدرسة الذكاء الاصطناعي» (§6).
- The Arabic wordmark leads; «Yseer» is the Latin companion for URLs and handles.

**Why not «صنعة».** It has the best meaning of the three, and that was the reason for the first recommendation. But San3a Tech already uses the name in Arab maker education, with a brand called «San3a Academy» (evidence in §4.1). The Latin name is the same, the field overlaps, and the workshop imagery matches Territory A. That is too close for a new school. Keep it only if trademark searches in Saudi Arabia, in Egypt and in the WIPO Global Brand Database are clear and the owner accepts sharing the name. The word itself stays free to use in copy («الذكاء الاصطناعي أداة، والصنعة لك»).

**Second choice: «سوّي».** It has the cleanest evidence and the strongest Saudi voice, but less professional weight and a narrower reach outside the Gulf. If Territory A wins on visuals, pair it with «يصير» or «سوّي». «حِرفة» stays a reserve that has not been researched in depth.

## 6. Names and words already taken in this space

Source: `research/references/COMPETITIVE_LANDSCAPE.md` §D4 (usage on official pages, 2026-12-08). This is not a trademark search. Do not use these as a name or as the core of one:
- **«مدرسة الذكاء الاصطناعي», «AI School», «ARABIAN AI SCHOOL»:** the name of another Arabic platform. Its page title reads «مدرسة الذكاء الاصطناعي | نعلّم وندرّب ونبني الذكاء الاصطناعي بالعربي» (https://arabianaischool.com/, fetched 2026-12-08T17:16:55Z). The «AI SCHOOL» label in the owner's sketch must stay internal. So must the working name «المدرسة الذكية» in `README.md`, which is generic and was not searched.
- **Platform names in use:** سطر (Satr), طويق (Tuwaiq), رواق (Rwaq), إدراك (Edraak), المنتور (almentor), حسوب (Hsoub), الزيرو (Elzero), دروب (Doroob), معارف (m3aarf), أذكى X (Athka X), هلا (HalaGPT), بيّن (Bayen), AIArab, Arabic.AI.
- **Crowded words:** «أكاديمية», «منصة عربية» and «بالعربي» as the core of a name or slogan. Avoid path, line and hall metaphors (مسار، سطر، دروب، رواق).
- **Slogan patterns already used:**
  - verb triads such as «نعلّم، وندرّب، ونبني» and «نتعلّم، نجرّب، ونبني»;
  - «من الصفر حتى الاحتراف»;
  - «في مكان واحد»;
  - «رحلة» as the lead metaphor;
  - «Learn by doing»;
  - «تعلّم عملي لا نظري».

None of the three name directions uses these words.

## 7. Trademark status «غير متحقق» and how to verify

Nothing here is a trademark clearance. Before any public use, the owner (or an IP agent) should:
1. **SAIP (Saudi Authority for Intellectual Property):** search the trademark register through SAIP's e-services, starting at https://www.saip.gov.sa/en (reachable 2026-12-08T17:08:03Z). The exact search URL was not confirmed in this pass. Search the Arabic word, the Latin spellings (Sanʿa, San3a, Sanaa, Yseer, Yaseer, Yesser, Sawwi, Sawi) and similar-sounding marks.
2. **WIPO Global Brand Database:** https://branddb.wipo.int/en (reachable 2026-12-08T17:08:03Z). It covers international registrations and many national collections. Filter by the Nice classes below.
3. **Nice classes to check** (confirm at https://www.wipo.int/classifications/nice/en/): 41 (education and training), 9 (downloadable software), 42 (software services). The class list is an assessment, not legal advice.
4. **For «صنعة» only:** check Egypt as well, because San3a Tech is based in Cairo, using the WIPO database where Egypt is covered or an Egyptian IP agent. Neither was checked here.
5. **Also check** Saudi commercial registrations for identical trade names, and the app stores and social handles (@san3a, @yseer, @sawwi). None of these was checked here.

## 8. Raw results

**Verisign RDAP, `.com` (2026-12-08T17:03:53Z to 17:04:07Z).** 200 (registered): sanaa, san3a, sanah, sanea, sanaah, yseer, yaseer, nabni, sawwi, sawi, durba, miras, hirfa, warsha, maamal, ma3mal, wasf, khama, bilarabi, firasa, musawada, imla, fasila, kharbasha, asna, nasna. 404 (not registered): yseeer, nabnii, sanaaschool, san3aschool, yseerschool, nabnischool.

**Second run (17:06:58Z).** 200: tseer, sawwiapp. 404: sawwischool, yseerapp, san3aapp, hirfaschool.

**Third run (17:10:35Z).** 404: alsan3a. 200: alsanaa.

**SaudiNIC WHOIS.**
- Not registered: san3a.sa, sanah.sa, sanea.sa, alsan3a.sa, yseer.sa, tseer.sa, sawwi.sa, hirfa.sa, durba.sa, maamal.sa, ma3mal.sa, khama.sa, bilarabi.sa, musawada.sa, kharbasha.sa, imla.sa, san3a.com.sa, yseer.com.sa, sawwi.com.sa, and the three `.السعودية` names above.
- Registered: sanaa.sa, nabni.sa, yaseer.sa, sawi.sa, wasf.sa, warsha.sa, nasna.sa, firasa.sa, fasila.sa, miras.sa, asna.sa (registrants in the long list).

**Identity Digital RDAP (`.school`, `.academy`, `.ai`).** 404: san3a.school, sanaa.school, yseer.school, nabni.school, sawwi.school, san3a.academy, yseer.academy, nabni.academy, sawwi.academy, hirfa.school, durba.school, tseer.school. 200: san3a.ai, sanaa.ai, yseer.ai, nabni.ai, sawwi.ai.

**Google Registry RDAP (`.app`).** 200: san3a.app, yseer.app, nabni.app, sawwi.app.
