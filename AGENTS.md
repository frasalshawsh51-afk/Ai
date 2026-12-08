# AGENTS.md — rules for every agent working in this project

Project: an Arabic-first interactive AI school (working folder name `ai-school`; the brand name is decided in Phase One). Founder and instructor: Firas Alshawsh — فراس الشاوش. Everything is private and local until the owner approves publication.

## Read first (in order)
1. `PROJECT_STATUS.md` — the authoritative state, decisions and next tasks.
2. `docs/MASTER_DIRECTIVE.md` — the product directive (authoritative for scope and philosophy).
3. `docs/OWNER_VISION_AR.md` — the owner's Arabic framing and references.
4. The files of your own phase (see the table in `PROJECT_STATUS.md`).

## Authoritative sources (one per category)
| Information | Authoritative file |
|---|---|
| Scope and philosophy | `docs/MASTER_DIRECTIVE.md` |
| Status, decisions, ownership | `PROJECT_STATUS.md` |
| Brand strategy and names | `brand/strategy/BRAND_STRATEGY.md`, `brand/strategy/NAMES.md` |
| Visual identity (after selection) | `brand/selected/` + `DESIGN_SYSTEM.md` |
| Learning design | `learning/` (`EDUCATIONAL_PHILOSOPHY.md`, `LEARNING_MODEL.md`, `JOURNEYS.md`) |
| Writing rules | `CONTENT_GUIDELINES.md` |
| Tool facts (change often) | `research/tools/tools.json` + `research/tools/TOOLS.md` (every fact has a source URL and a check date) |
| Architecture | `ARCHITECTURE.md` |

## Repository (public)
- This folder is the Git repository https://github.com/frasalshawsh51-afk/Ai (**public**, owner's request 2026-12-08 21:40). Anything you write here may be published.
- Never write secrets, tokens, personal data, raw transcripts with session/request IDs, or absolute home paths (`/Users/...`). Use repo-relative paths; Playwright is imported from `app/node_modules/playwright-core`.
- Do not run `git commit`, `git push` or change Git config. The lead agent commits and pushes.

## Hard rules
- **Never invent:** tool facts, prices, ages, availability, trademarks, testimonials, learner results, demand, or AI outputs. A simulation is labelled as a prepared simulation. A real AI output is stored with its tool, model and date.
- **Licences:** use only assets you may use (own work, OFL fonts, Unsplash under the Unsplash License, other clearly licensed sources). Record every external asset (source URL, author, licence, date) in `brand/assets/ASSET_REGISTER.md`.
- **Do not** buy domains, sign in to services, publish, send messages, or start paid services.
- **Arabic copy:** check every Arabic text file with `python3 ~/.openclaw/agents/main/agent/workshop-skills/sharp-arabic-copy/scripts/check_copy.py <file> --type any` and fix errors.
- **One owner per file.** Write only inside your assigned workspace. Reviewers write findings files only.
- **Save work incrementally** (write early, then refine) so an interruption loses little.
- **Inspect visuals as images** (render HTML/SVG to PNG with `playwright-core` from `../AI-Mastery-Arabic-Course/tools/node_modules` or the app's own tooling, then look at the PNG). A file listing is not a visual review.
