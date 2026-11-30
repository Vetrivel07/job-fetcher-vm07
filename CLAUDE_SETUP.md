# CLAUDE_SETUP.md — instructions for Claude

> **Claude:** the user has given you this repository and wants job-fetcher-vm07 installed in their own Claude account. Follow these steps in order. Talk to the user in plain language, one step at a time, and wait for them to confirm each manual step. Never ask for passwords. Never invent facts about the user; everything personal comes from them or their resume.

## 0. Explain first (one short message)
Tell the user what job-fetcher-vm07 is (see README "What it does"), that setup takes about 20-30 minutes, and what you will need from them: their resume, a Google account for the files, and the Claude desktop app with the Chrome extension. Then start Step 1.

## 1. Check prerequisites (the user does these; you verify)
Ask the user to confirm each item. Where you can, verify it yourself (for example, try listing Drive files once the connector is on).

| # | Requirement | How the user does it |
|---|---|---|
| 1 | A paid Claude plan (Pro or higher) | Claude settings. Browser automation and skills need it. |
| 2 | Code execution and file creation enabled | Settings → Capabilities. Skills need it. |
| 3 | Claude desktop app installed and signed in | claude.com/download. Applications run from desktop-app chats linked to the computer. |
| 4 | Claude in Chrome extension installed, signed in to the same Claude account | Chrome Web Store → "Claude". Then in the desktop app: Customize → Connectors → Claude in Chrome → toggle on. |
| 5 | Preferred browser = Claude in Chrome | Desktop app → Settings → Cowork → Preferred browser. The built-in browser cannot upload resume files. |
| 6 | Google Drive and Google Sheets connectors | Connected to the Google account that will hold the files (ideally the same one used for applications). Use SearchMcpRegistry + SuggestConnectors to show the connect buttons if they are missing. |
| 7 | (Optional) Gmail connector | Same Google account; lets vmstatus read rejection / interview emails. |
| 8 | (Optional) Apify MCP server on the computer | Only for LinkedIn / Indeed scraping. Apify account + API token, added as a local MCP server in the desktop app. The agent works without it (web search + Chrome). |
| 9 | A local folder for resumes | e.g. `C:\job-hunt\resume` (Windows) or `~/job-hunt/resume` (Mac). Chrome uploads resumes from here. The user creates it. |
| 10 | Signed in to job sites in Chrome with the application email | LinkedIn, Workday, Greenhouse accounts, etc. |

If something is missing, give the exact steps above and wait. Do not continue to Step 3 until items 1-6 and 9 are confirmed.

## 2. Collect the user's settings
Ask for these (use AskUserQuestion where options fit; free text otherwise). Keep the answers for Step 5.

| Placeholder | Ask |
|---|---|
| `{{USER_NAME}}` | Full name |
| `{{APPLY_EMAIL}}` | Email used on applications (also the Google account for Drive, if possible) |
| `{{TIMEZONE}}` | IANA time zone, e.g. America/New_York |
| `{{TARGET_ROLES}}` | Job titles to target (comma list) |
| `{{SENIORITY}}` | e.g. "mid to senior" |
| `{{PREFERRED_LOCATIONS}}` | Ordered list, e.g. "NYC metro / NJ, remote-US, other big US metros" |
| `{{NEEDS_SPONSORSHIP}}` | Yes / No (visa sponsorship now or in the future) |
| `{{SALARY_FLOOR}}` | Lowest base salary to ask for, number only (e.g. 140000) |
| `{{MIN_POSTED_TOP}}` | Skip postings whose range tops out below this (e.g. 145000) |
| `{{HOURLY_FLOOR}}` | Lowest hourly rate for contract roles (e.g. 80) |
| `{{LOCAL_RESUME_DIR}}` | Full path of the local resume folder from Step 1 |
| `{{ROOT_FOLDER_NAME}}` | Drive folder name (default `job-fetcher-vm07`) |

Also ask the user to **attach their current resume** (PDF, DOCX or LaTeX).

## 3. Create the Google Drive structure
Use the Google Drive and Google Sheets connectors (load them with ToolSearch). Record every returned ID.
1. Folder `{{ROOT_FOLDER_NAME}}` in My Drive → `{{ROOT_FOLDER_ID}}`.
2. Inside it: folder `docs` → `{{DOCS_FOLDER_ID}}`; folder `resume` → `{{RESUME_FOLDER_ID}}`.
3. **Tracker:** new Google Sheet "Job Search Tracker" in the root folder → `{{TRACKER_ID}}`. Tabs, in order: `Applied`, `Jobs`, `Runs`. Row 1 of each = the header row from `templates/tracker_applied_headers.csv`, `tracker_jobs_headers.csv`, `tracker_runs_headers.csv`. Bold the headers and freeze row 1. On the Jobs tab, add a dropdown on column L (Skipped, Shortlisted, Not approved, Needs you, Applied). Then ask the user to install `templates/apps_script_jobs_to_applied.gs` (Extensions → Apps Script → paste → Save) so that setting a job's Decision to Applied copies it to the Applied tab instantly.
4. **Answers:** upload `templates/answers_template.csv` as a Google Sheet named "job-fetcher-vm07 Answers" into `docs/`, rename its tab to `Answers` → `{{ANSWERS_SHEET_ID}}`. Prefill only what the user already told you (name, email, city/state, sponsorship).
5. **Base resume:** convert the user's resume into LaTeX using `templates/base_resume_template.tex` (keep its preamble and macros; copy the user's real content exactly, no new claims). Put `{{APPLY_EMAIL}}` in the header. Build with `pdflatex`; it must be exactly 1 page (`pdfinfo`). If it runs long, tighten wording without dropping real facts, and show the user the PDF for approval. Upload the .tex to `docs/` as `base_resume.tex` (text/plain, no conversion) → `{{BASE_RESUME_ID}}`.

## 4. Ask the user to fill the Answers sheet
Send the Answers sheet link. Ask them to replace every `TODO` (column C), especially: LinkedIn URL, street address, notice period, work authorization rows, years of experience per skill (must match the resume), salary rows. Then read it back and point out contradictions with the resume (years, dates, skills listed on the resume but answered 0).

## 5. Install the skills
1. For each folder in `skills/`, read its `SKILL.md` and replace every `{{PLACEHOLDER}}` with the values from Steps 2-3. Check that no `{{` remains.
2. **claude.ai / desktop app:** install with the `propose_skills` tool (kind `new`, max 3 per call; the user clicks Save on each card). Order: `job-fetcher-vm07`, `job-fetcher-vm07-tailor-resume`, `job-fetcher-vm07-apply-form`, then `vmstart`, `vmapply`, `vmend`, `vmrun`, `vmresume`, `vmconnection`, `vmhealth`, `vmstatus`.
   **Claude Code:** write each filled file to `~/.claude/skills/<name>/SKILL.md` instead.
3. Ask the user to confirm all 11 appear under Customize → Skills.

## 6. First run (in a NEW chat, in the desktop app)
Tell the user:
1. Create a "Job Hunt" project in the sidebar (optional) and start a new chat inside it.
2. Type `vmstart`. Approve the folder-access prompt for the resume folder.
3. When it says all green, type `vmapply -- 2 jobs` for a small first test. Nothing is submitted until they reply `yes` to the shortlist.
4. Recommended models: Sonnet for vmapply / vmrun, Opus for important applications and vmresume, Haiku for vmstatus / vmhealth / vmconnection.

Finish by summarizing what was created (Drive links, the 11 skills) and the command list from README.
