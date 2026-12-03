---
trigger: always_on
description: Audit file hygiene, group changes efficiently by feature coverage, and execute git commit & push.
---

# Smart Atomic Commit & Push Workflow

Autonomously perform staging, security validation, committing, and pushing for all current workspace changes by strictly adhering to the following rules:

## 1. Pre-Commit Security & Hygiene Gate (MANDATORY)

Before running `git add`, inspect `git status` and `git diff`. **STRICTLY FORBIDDEN** from staging the following files:

- **Secrets & Environment:** `.env`, `.env.*` (except `.env.example`), `credentials.json`, private key files (`*.pem`, `*.key`, `*.p12`), or hardcoded API keys/tokens inside source files.
- **Junk & Temporary Files:** Log files (`*.log`, `npm-debug.log*`), OS cache (`.DS_Store`, `Thumbs.db`), editor backup/swap files (`*~`, `*.swp`, `*.bak`), or temp directories (`tmp/`, `temp/`).
- **Build Artifacts & Dependencies:** `node_modules/`, `vendor/`, `.next/`, `dist/`, `build/`, `out/`, `__pycache__/`, `*.pyc`, `target/`, `*.exe`, `*.apk`, `*.aab` (unless explicitly intended as a release asset).
- **Unused / Orphaned Files (Dead Files):** If any new file was generated during the vibe coding session but is never imported, referenced, or used anywhere in the codebase, **delete it** or exclude it from staging, and report it in the final summary.
- _Corrective Action:_ If any junk/secret files above are untracked and missing from `.gitignore`, append their patterns to `.gitignore` first.

## 2. Commit Mapping & Efficiency Strategy (By Coverage)

Group changes into **Logical Atomic Commits** based on functional _coverage_, not one commit per file:

- **Efficiency Principle:** Bundle interdependent files belonging to the same feature into **1 single commit** (e.g., schema/model, backend handler/controller, and frontend UI component for one complete feature = 1 commit). Do not over-fragment a single working feature into multiple tiny commits.
- **Mandatory Separation:** Split commits only when the functional scope fundamentally differs:
     1. Project setup, configuration, or dependency updates (`chore`, `build`, `ci`)
     2. Database schema changes or migrations (`feat(db)` or `chore(db)`)
     3. New features or core business logic changes (`feat`)
     4. Bug fixes (`fix`)
     5. Code refactoring or cleanup without behavior changes (`refactor`)
     6. Documentation (`docs`)
- Use `git add <specific_paths>` to selectively stage files per coverage group. Avoid running `git add .` blindly when multiple distinct coverages exist.

## 3. Commit Message Format & Style

Strictly follow **Conventional Commits** in clear, concise English:

`<type>(<scope>): <subject>`

- **Type:** `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `perf`, `test`, `build`.
- **Scope (Optional but recommended):** Affected module, domain, or component (e.g., `auth`, `api`, `ui`, `payment`, `db`, `config`).
- **Subject:**
     - Maximum **50–65 characters**.
     - Use imperative mood (e.g., `add`, `fix`, `update`, `remove`), lowercase start, no trailing period.
     - Describe **what the change achieves**, not just filenames (bad: `update index.ts and auth.ts` -> good: `feat(auth): add jwt refresh token validation`).
- **Body (Only if necessary):** If a single commit encapsulates complex multi-file logic within one feature, add at most 2–3 concise bullet points below the subject (separated by one blank line) explaining _why_ the change was made.

## 4. Execution & Final Verification

1. Execute git commands sequentially for each coverage group:
   `git add <group-1-files> && git commit -m "<commit-message-1>"`
2. Ensure `git status` shows a clean working tree once all commits are done (excluding intentionally ignored files).
3. Run `git push` to the current active branch. (If the remote has upstream changes, run `git pull --rebase` first; if a merge conflict occurs, abort immediately and report).
4. Provide a concise final summary containing:
      - List of created commit hashes and their messages.
      - List of cleaned-up, deleted, or ignored junk/unused files (if any).
