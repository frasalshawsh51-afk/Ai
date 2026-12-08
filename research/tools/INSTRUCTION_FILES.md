# INSTRUCTION_FILES.md — which files each AI tool reads on its own

Checked on **2026-12-08** (Asia/Riyadh). Official vendor sources only; every row below has a URL. Status: **verified** (official page read today) · **partial** (official but indirect or incomplete) · **needs-verification** (not confirmed).

Evidence logs with exact quotes: `research/tools/notes/instruction-files-web.md` (Claude Code, Codex, ChatGPT Projects, Claude Projects) and `research/tools/notes/openclaw-local-docs.md` (OpenClaw docs shipped with build 2026.12.1).

These rules change often. Claude Code changed its AGENTS.md behaviour recently (v2.1.277), so re-check before recording a lesson.

---

## 0. Two kinds of Markdown file

1. **An instruction file that a tool recognises.** The tool loads it into the AI's context at a defined moment, such as session start or when it touches a folder. You don't have to ask. Examples: `CLAUDE.md` for Claude Code, `AGENTS.md` for Codex and OpenClaw, and the project instructions box in ChatGPT and Claude Projects.
2. **An ordinary Markdown document.** Examples: `README.md`, `PROJECT_BRIEF.md`, `DESIGN_SYSTEM.md`, `PROJECT_STATUS.md`, a requirements file. The AI sees it only when one of these happens:
   - you ask it to open the file;
   - you attach or upload it;
   - a recognised instruction file imports it with a syntax the tool supports (Claude Code: `@path`);
   - the agent decides on its own to open it while working.

Two warnings, both from official docs:
- **Writing "read file X" in words does not load the file.** Claude Code's docs: "A `CLAUDE.md` that tells Claude in words to read `AGENTS.md`: Claude sees `AGENTS.md` only if it decides to open the file." (https://code.claude.com/docs/en/memory, verified)
- **Recognised instruction files are guidance, not enforcement.** Claude Code: "They aren't enforced configuration." Codex: pair AGENTS.md "with infrastructure that enforces those rules". OpenClaw: the `## Tools` section of AGENTS.md "does not control tool availability; it is only guidance." Permissions, sandboxes and tool policies do the enforcing.

---

## 1. The answer in one table

| Tool | Read automatically | When | NOT read automatically | How to check what loaded | Status |
|---|---|---|---|---|---|
| **Claude Code** (CLI, IDE, Desktop "Code" tab) | Managed-policy `CLAUDE.md`; `~/.claude/CLAUDE.md`; `CLAUDE.md`, `.claude/CLAUDE.md` and `CLAUDE.local.md` in the start folder **and every parent folder**; `.claude/rules/*.md` without `paths`; files pulled in with `@path` imports; the first 200 lines / 25 KB of auto-memory `MEMORY.md`. `AGENTS.md` is read **only when no CLAUDE.md exists** in the start folder or above (v2.1.277+, default setting). | At launch. `CLAUDE.md` in **sub**folders and path-scoped rules load on demand, when Claude reads, writes or edits a file there. | `AGENTS.md` when a `CLAUDE.md` exists, unless it is imported with `@AGENTS.md` or the setting is changed. `AGENTS.local.md`, `AGENTS.override.md`, `.agents/`. Any other Markdown unless imported or opened. `CLAUDE.md` of `--add-dir` folders (off by default). | `/context all` (list "Memory files"), `/memory` | verified |
| **OpenAI Codex** (CLI, IDE extension, ChatGPT desktop app) | `~/.codex/AGENTS.override.md`, else `~/.codex/AGENTS.md`; then **one file per folder** from the project root (Git root) **down to** the current folder: `AGENTS.override.md`, else `AGENTS.md`, else a name listed in `project_doc_fallback_filenames`. | Once at the start of each run or session (first turn). Edits need a restart or a new run. | `CLAUDE.md` and any other name not on the fallback list. AGENTS files in folders **below** the current folder. Content beyond the 32 KiB default cap (`project_doc_max_bytes`). | Ask Codex to summarise its current instructions, or write a TUI log: `codex -c log_dir=./.codex-log` | verified (desktop app: partial) |
| **ChatGPT Projects** (web, desktop, mobile) | **Project instructions** in every chat of the project; inside the project they override your account custom instructions. **Project files** are available to every chat in the project. | Every chat in the project, including chats moved into it later. Files are consulted when relevant; OpenAI does not say they are read in full each time. | Files on your computer you did not upload. Account custom instructions inside Enterprise/Edu and shared projects. Memory from outside the project, if project-only memory is chosen. | Read the project's instructions and files panel | verified (file reading depth: needs-verification) |
| **Claude Projects** (claude.ai web, desktop, mobile) | **Project instructions** in every chat of the project. **Project knowledge** (uploaded files) is available to every chat of the project. | Every new chat in the project. Knowledge is processed in context while it fits; on paid plans RAG search switches on automatically near the context limit. | The project's name and description. Other chats in the same project, unless their content is added to knowledge. Files on your computer that you did not upload. | Read the project's instructions and knowledge panel | verified |
| **OpenClaw** | From the agent's workspace: `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, `BOOTSTRAP.md` (brand-new workspace only), `MEMORY.md` (when present). | At session start. Sub-agent sessions get `AGENTS.md` only. A session that runs in another folder also gets **that folder's** `AGENTS.md`. | Daily notes `memory/YYYY-MM-DD.md` (read on demand; exception: bare `/new` or `/reset`). `CLAUDE.md`. `README.md` and other Markdown. `TOOLS.md` and `HEARTBEAT.md` (retired). | `/context list`, `/context detail` | verified |

---

## 2. Claude Code — CLAUDE.md, rules, imports and AGENTS.md

Main page: https://code.claude.com/docs/en/memory ("How Claude remembers your project"), checked 2026-12-08. Commands: https://code.claude.com/docs/en/commands. Desktop: https://code.claude.com/docs/en/desktop.

**Locations and scope (all verified):**

| Scope | Location | Who it applies to |
|---|---|---|
| Managed policy | macOS `/Library/Application Support/ClaudeCode/CLAUDE.md`; Linux/WSL `/etc/claude-code/CLAUDE.md`; Windows `C:\Program Files\ClaudeCode\CLAUDE.md` (or the `claudeMd` key in managed settings) | Everyone in an organisation; cannot be excluded |
| User | `~/.claude/CLAUDE.md` (plus `~/.claude/rules/`) | You, in all projects |
| Project | `./CLAUDE.md` or `./.claude/CLAUDE.md` (plus `.claude/rules/*.md`) | Everyone who uses the project (shared through Git) |
| Local | `./CLAUDE.local.md` | You only, this project (add it to `.gitignore`) |

**Discovery and order (verified):**
- "Claude reads them at the start of every session."
- Parent folders: Claude Code "loads `CLAUDE.md` and `CLAUDE.local.md` from your current working directory and every directory above it", ordered "from the filesystem root down to your working directory".
- Sub-folders are not loaded at launch. Claude Code loads each one "once Claude reads, writes, or edits another file in that subdirectory".
- Load order runs from broadest to most specific: managed → user → project → local. "All discovered files are concatenated into context rather than overriding each other". When two instructions contradict each other, "Claude may pick one arbitrarily". Avoid contradictions instead of relying on order.
- `.claude/rules/*.md`: rules without `paths` frontmatter load at launch with the same priority as `.claude/CLAUDE.md`. Path-scoped rules load only when Claude uses Read, Write or Edit on a matching file. User rules load before project rules.
- After `/compact`, the project-root `CLAUDE.md` is re-read from disk. Nested ones reload on demand.

**Imports (verified):**
- `@path/to/file` inside a CLAUDE.md pulls that file in. Relative paths resolve from the importing file. Absolute paths are allowed. The maximum depth is "four hops".
- Imports inside code spans and fenced code blocks are ignored.
- The first time Claude Code meets imports from outside the working folder in a project, it shows an approval dialog. If you decline, they stay disabled.
- Imports do not save context: "imported files load together with the CLAUDE.md that imports them."
- HTML block comments (`<!-- ... -->`) in CLAUDE.md are stripped before injection.

**AGENTS.md (verified, new behaviour):**
- "By default, Claude reads `AGENTS.md` only when you have no `CLAUDE.md` in your working directory or above it." This requires Claude Code v2.1.277 or later.
- `~/.claude/CLAUDE.md`, the managed CLAUDE.md and `.claude/rules/` "don't count". They do not block AGENTS.md.
- Never read: `AGENTS.local.md`, `AGENTS.override.md`, anything under `.agents/`.
- Setting "Project instructions" in `/config`: `claude-md-or-agents-md` (default), `claude-md-and-agents-md`, `claude-md`, `managed-only`.
- The docs recommend that a project which needs both files put an `@AGENTS.md` import in a `CLAUDE.md` next to it. If you don't need Claude-specific content, a symlink (`ln -s AGENTS.md CLAUDE.md`) also works.
- Older guidance said Claude Code ignores AGENTS.md. That is now out of date.
- **When AGENTS.md support is unavailable** (verified; re-read directly from https://code.claude.com/docs/en/memory.md on 2026-12-08). In these sessions Claude reads CLAUDE.md files only:
  - Claude Code versions before v2.1.277;
  - the built-in plugin that reads AGENTS.md has been disabled with `/plugin`;
  - in some cases, the first session after upgrading from v2.1.276 or earlier (AGENTS.md is read from the next session on);
  - before v2.1.281, some sessions such as those on Amazon Bedrock or with telemetry disabled.
  In any of these sessions the documented fix is to import AGENTS.md from a CLAUDE.md.
- Keeping a `CLAUDE.md` that contains `@AGENTS.md` "never makes Claude read `AGENTS.md` twice". A `SessionStart` hook that prints AGENTS.md should be removed, because it adds a second copy.

**Commands (verified):**
- `/init` generates a starting CLAUDE.md. If one exists, it "suggests improvements rather than overwriting it". It can also fold in other tools' rule files; for AGENTS.md this only happens with `CLAUDE_CODE_NEW_INIT=1`.
- `/memory` lets you edit CLAUDE.md files, turn auto memory on or off, and view auto-memory entries. It also shows whether AGENTS.md was read.
- `/context all` lists loaded files under "Memory files".

**Auto memory (verified):** on by default in local sessions, stored at `~/.claude/projects/<project>/memory/`. Only the first 200 lines or 25 KB of its `MEMORY.md` load at session start. Topic files are read on demand.

**Size (verified):** target under 200 lines per CLAUDE.md. Files over 4 MiB are skipped. `claudeMdExcludes` skips files by path or glob (managed files cannot be excluded).

**Surfaces (verified):** "In the Claude Desktop app, Claude Code is the **Code** tab", and "The CLI and Desktop share configuration and project memory via CLAUDE.md files." (https://code.claude.com/docs/en/desktop)

**Answer:** read automatically: every CLAUDE.md / CLAUDE.local.md from the start folder up to the root, user and managed files, non-path rules, imports and the auto-memory index, all at launch. Sub-folder CLAUDE.md files and path rules load automatically when Claude works there. AGENTS.md loads automatically only when no CLAUDE.md exists. Everything else is ordinary Markdown.

---

## 3. OpenAI Codex — AGENTS.md

Main page: https://learn.chatgpt.com/docs/agent-configuration/agents-md ("Custom instructions with AGENTS.md"), checked 2026-12-08. Old `developers.openai.com/codex/...` URLs redirect to learn.chatgpt.com.

**Discovery (verified):**
- "Codex reads AGENTS.md files before doing any work."
- Global: in `~/.codex` (or `CODEX_HOME`), "Codex reads AGENTS.override.md if it exists. Otherwise, Codex reads AGENTS.md." Only the first non-empty file is used.
- Project: "Starting at the project root (typically the Git root), Codex walks down to your current working directory. If Codex cannot find a project root, it only checks the current directory." By default the project root is the folder that contains `.git` (`project_root_markers` can change this).
- In each folder "it checks for AGENTS.override.md, then AGENTS.md, then any fallback names in project_doc_fallback_filenames. Codex includes at most one file per directory."
- Merge: files are concatenated from the root down. "Files closer to your current directory override earlier guidance because they appear later in the combined prompt."
- It stops at the current folder. AGENTS files in sub-folders below it are not part of the chain.
- Empty files are skipped. Size cap: `project_doc_max_bytes`, 32 KiB by default. **Partial:** the AGENTS.md page calls it a combined limit, while the config pages describe it as per file.

**When (verified):** "Codex builds an instruction chain when it starts (once per run; in the TUI this usually means once per launched session)." After editing, "Restart Codex or run a new command so the updated configuration loads."

**CLAUDE.md (verified by rule):** "Filenames not on this list are ignored for instruction discovery." CLAUDE.md is not named, so Codex reads it only if you add it to `project_doc_fallback_filenames` in `config.toml`. The `/import` command can convert Claude Code instruction files into AGENTS.md once, without changing the originals (https://learn.chatgpt.com/docs/import).

**Commands (verified):** `/init` will "Generate an AGENTS.md scaffold in the current directory"; review and edit it before committing (https://learn.chatgpt.com/docs/developer-commands?surface=cli). To check what loaded, run `codex --ask-for-approval never "Summarize the current instructions."` or write a plaintext TUI log with `codex -c log_dir=./.codex-log`.

**Surfaces:** the CLI and IDE extension share configuration layers (verified, https://learn.chatgpt.com/docs/config-file/config-basic). That the ChatGPT desktop app follows the same AGENTS.md chain is implied but not restated (**partial**, https://learn.chatgpt.com/docs/import). Whether Codex Cloud/web uses the identical chain is not stated (**needs-verification**).

**Answer:** read automatically: global AGENTS file plus one AGENTS file per folder from the Git root down to the current folder, once at start. Not read automatically: CLAUDE.md, README.md and any other Markdown (unless on the fallback list or opened during work), and folders below the current one.

---

## 4. ChatGPT Projects

Sources: OpenAI Help Center and ChatGPT Learn, checked 2026-12-08. ⚠️ The English Projects article showed "Updated: 8 minutes ago" when fetched, so it was edited today. Re-check the quotes before publishing.

| Claim | Status | Source | Quote |
|---|---|---|---|
| A project keeps related chats, files and instructions together; links from supported apps can be added as sources | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt | "Projects keep related chats, files, and instructions together." |
| Project instructions apply automatically to every chat in the project | verified | https://learn.chatgpt.com/docs/projects | "Project instructions apply across its chats." |
| A chat moved into a project inherits its instructions and file context | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt | "After moving, the chat inherits the project's instructions and file context." |
| Inside the project, project instructions override account custom instructions | verified | same (Arabic page: https://help.openai.com/ar/articles/10169521-projects-in-chatgpt) | "Project instructions apply only within that project and override your global custom instructions." Arabic: «تكون لها الأولوية على تعليماتك المخصصة العامة» |
| Account custom instructions normally apply to all chats | verified | https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions | "Your custom instructions are applied immediately to all chats." |
| Enterprise/Edu workspaces and shared projects use only project instructions | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt | "Shared projects do not have access to an individual member's context, custom instructions, or memories outside the project." |
| Project files are material ChatGPT "can use"; it "prioritizes the project chats and files" | verified | same | "ChatGPT can use what you add to provide more informed answers." |
| Sources are normally synced in advance "for retrieval", which implies search rather than a full read | partial (inference) | same | "content will not be synced in advance for retrieval" (Google Drive exception) |
| Project files are handled differently from files attached to a single chat | verified | https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt | "Files saved as GPT knowledge or project files are handled differently from direct chat attachments." |
| Files are read in full on every message | needs-verification | — | No official statement either way; do not teach it |
| Memory: default or project-only, chosen at creation and changeable later; shared projects stay project-only | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt ; https://help.openai.com/en/articles/6825453-chatgpt-release-notes | "Projects can use either default memory or project-only memory." |
| Available to signed-in users, including Free | verified | same | "available to signed-in ChatGPT users, subject to plan availability and workspace settings." |
| Files per project: Free 5 · Go and Plus 25 · Edu, Pro, Business, Enterprise 40; at most 10 per upload | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt | "Free: 5 files per project" |
| File size up to 512 MB; Free users get 3 uploads a day | verified | https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt | "Free users are limited to 3 file uploads per day." |
| Study mode does not apply inside projects | verified | https://help.openai.com/en/articles/10169521-projects-in-chatgpt | "Study mode and scheduled study hours do not apply to project conversations." |
| Saudi Arabia: general supported-countries rule applies; no Projects-specific country rule found | verified | https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories | "Saudi Arabia" is listed |

**Answer:** project instructions are applied automatically to every chat in the project and take priority over account custom instructions there. Project files are available to every chat automatically, but OpenAI describes them as material ChatGPT "can use" and retrieves from, so treat them as **consulted when relevant**. Nothing on your computer is read unless you upload it.

Not stated: whether account custom instructions still apply in a personal project with an empty instructions box; the character limit for project instructions.

---

## 5. Claude Projects (claude.ai — not Claude Code)

Sources: Anthropic Help Center, checked 2026-12-08. A new (beta) version of projects is rolling out. The help article says the rest of it "describes the classic version of projects", so the knowledge details below describe **classic** projects.

| Claim | Status | Source | Quote |
|---|---|---|---|
| A project is a self-contained workspace with its own chats and knowledge base | verified | https://support.claude.com/en/articles/9517075-what-are-projects | "self-contained workspaces with their own chat histories and knowledge bases" |
| Project instructions apply to every chat in the project, automatically | verified | https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects | "Claude will use these instructions for all the chats within the project." |
| Uploaded knowledge is used across all chats in the project | verified | same | "Anything you upload to this space will be used across all of your chats within that project." |
| Claude cannot see the project name and description | verified | same | "Claude will not have access to these details" |
| Chats in a project don't share context unless it is added to knowledge | verified | same | "Context is not shared across chats within a project unless the information is added into the project knowledge base." |
| While knowledge fits, it is processed in context; near the limit, RAG turns on automatically (up to 10x capacity) and retrieves only relevant parts | verified | https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects | "Claude intelligently searches and retrieves only the most relevant information" |
| RAG for projects is on paid plans only (Pro, Max, Ultra, Team, Enterprise) | verified | same | "RAG for projects is available on paid plans" |
| Free users can create up to 5 projects | verified | https://support.claude.com/en/articles/9517075-what-are-projects | "Free users can create a maximum of five projects." |
| Files: 30 MB each; number unlimited, but content must fit the context window | verified | https://support.claude.com/en/articles/8241126-upload-files-to-claude | "File size: 30MB per file" |
| New (beta) projects: every thread starts with the project's instructions | verified | https://support.claude.com/en/articles/9517075-what-are-projects | "Every thread starts with the project's instructions" |
| New-version project memory is separate from CLAUDE.md files | verified | https://code.claude.com/docs/en/claude-projects | "Project memory is also separate from the `CLAUDE.md` files in the project's repositories." |
| Classic projects vs CLAUDE.md: no page compares them | needs-verification | — | Treat them as separate products |

Naming trap for the lesson: Claude Code's docs also call `./CLAUDE.md` "project instructions". That file is not the claude.ai project instructions box.

**Answer:** project instructions are applied automatically to every chat in that project. Uploaded files are available automatically, read in full while they fit, then searched (RAG, paid plans). Nothing from your computer is read unless you upload it.

---

## 6. OpenClaw — workspace bootstrap files

Source: official docs shipped with OpenClaw **2026.12.1** (same paths on https://docs.openclaw.ai): `concepts/agent-workspace`, `concepts/system-prompt`, `reference/templates/TOOLS`, `reference/templates/HEARTBEAT`, `cli/migrate`. Full table with quotes: `notes/openclaw-local-docs.md` (OCB-01 to OCB-20).

| File | Read automatically? | Notes | Status |
|---|---|---|---|
| `AGENTS.md` | Yes, every session | Operating instructions and rules. Also the only file a sub-agent session receives. If a session runs in another folder, that folder's AGENTS.md is added after the agent's files. | verified |
| `SOUL.md` | Yes, every session | Persona, tone, boundaries | verified |
| `IDENTITY.md` | Yes | Name, vibe, emoji; written during the first-run ritual | verified |
| `USER.md` | Yes, when present | User preferences as directives; separate 4,000-character budget | verified |
| `BOOTSTRAP.md` | Yes, brand-new workspace only | First-run ritual; delete it afterwards | verified |
| `MEMORY.md` | Yes, when present | Curated long-term memory. The docs say to load it only in the main, private session; this page does not say whether OpenClaw enforces that. | verified / partial |
| `memory/YYYY-MM-DD.md` | **No** | Read on demand with memory tools; bare `/new` or `/reset` may prepend recent notes once | verified |
| `BOOT.md` | Only on Gateway startup **if** the boot-md hook is enabled | Startup checklist | verified |
| `TOOLS.md`, `HEARTBEAT.md` | **No** (retired) | Tool notes moved to AGENTS.md `## Tools`; monitoring moved to automation scratch | verified |
| `CLAUDE.md` | **No** | Not in the injected list. `openclaw migrate` can copy CLAUDE.md into AGENTS.md once, on request. | verified (import) / partial (absence) |
| `README.md`, `PROJECT_BRIEF.md`, others | **No** | Read only when the agent opens them | verified (not in the injected list) |

Limits (verified): 20,000 characters per file (`agents.defaults.bootstrapMaxChars`) and 60,000 in total (`agents.defaults.bootstrapTotalMaxChars`). Longer files are truncated with a notice. A missing required file injects a "missing file" marker. `/context list` shows raw vs injected sizes.

**Answer:** AGENTS.md, SOUL.md, IDENTITY.md, USER.md, BOOTSTRAP.md (new workspace) and MEMORY.md are read automatically from the agent workspace. Daily memory notes, CLAUDE.md, README and other Markdown are read only when the agent opens them.

---

## 7. One project, several tools — what the docs support

- **Codex and OpenClaw** read `AGENTS.md` natively.
- **Claude Code** reads `AGENTS.md` by itself only when the project has no `CLAUDE.md`. If you keep both, the documented pattern is a `CLAUDE.md` that contains the line `@AGENTS.md` (plus any Claude-only notes), or a symlink.
- **ChatGPT and Claude Projects** do not discover files on your computer. Paste the rules into the project instructions and upload the documents as project files.
- **Finding for the lead (not changed here; outside this track's write scope):** `ai-school/CLAUDE.md` currently tells Claude *in words* to read `AGENTS.md`. Under the documented rules, Claude Code then sees AGENTS.md only if it decides to open it. The docs give two fixes: "Delete the `CLAUDE.md` so Claude reads `AGENTS.md` directly, or replace the sentence with an `@AGENTS.md` import." The import is the safer choice, because it also works in sessions where AGENTS.md support is unavailable. Codex reads this project's `AGENTS.md` when started in the `ai-school` folder; the folder is not a Git repository, so Codex checks only the current folder. OpenClaw injects the agent workspace's own files (`~/.openclaw/workspace/AGENTS.md`), and adds `ai-school/AGENTS.md` only when a session runs in that folder as its execution workspace; a cwd change alone does not.

---

## 8. Unknowns and items to re-verify before publishing

- Codex: is `project_doc_max_bytes` per file or combined? The official pages disagree.
- Codex: does Codex Cloud (web) use exactly the same AGENTS.md chain? Not stated.
- Codex: the ChatGPT desktop app's AGENTS.md behaviour is implied, not restated.
- ChatGPT Projects: whether project files are read in full on each message; whether account custom instructions apply when the project's own box is empty; the instruction length limit. The article was edited on 2026-12-08.
- Claude Projects: length limit for classic project instructions; exact RAG threshold; what Free users see at the context limit.
- Claude Projects (classic) vs CLAUDE.md: no official comparison page.
- OpenClaw: whether "MEMORY.md only in the main session" is enforced or only advised; public docs pages were mapped from the local mirror, not re-fetched.
- Claude Code: the AGENTS.md rule depends on version v2.1.277+. Learners on older versions will see the old behaviour.

---

## 9. Sources (all checked 2026-12-08)

- https://code.claude.com/docs/en/memory
- https://code.claude.com/docs/en/commands
- https://code.claude.com/docs/en/desktop
- https://code.claude.com/docs/en/claude-projects
- https://learn.chatgpt.com/docs/agent-configuration/agents-md
- https://learn.chatgpt.com/docs/config-file/config-advanced
- https://learn.chatgpt.com/docs/config-file/config-reference
- https://learn.chatgpt.com/docs/config-file/config-basic
- https://learn.chatgpt.com/docs/developer-commands?surface=cli
- https://learn.chatgpt.com/docs/import
- https://learn.chatgpt.com/docs/customization/overview
- https://help.openai.com/en/articles/10169521-projects-in-chatgpt (and the Arabic version /ar/articles/10169521)
- https://learn.chatgpt.com/docs/projects
- https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions
- https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt
- https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories
- https://support.claude.com/en/articles/9517075-what-are-projects
- https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects
- https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
- https://support.claude.com/en/articles/8241126-upload-files-to-claude
- https://docs.openclaw.ai/concepts/agent-workspace (local mirror, build 2026.12.1)
- https://docs.openclaw.ai/concepts/system-prompt (local mirror)
- https://docs.openclaw.ai/reference/templates/TOOLS (local mirror)
- https://docs.openclaw.ai/reference/templates/HEARTBEAT (local mirror)
- https://docs.openclaw.ai/cli/migrate (local mirror)
