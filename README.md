# job-fetcher-vm07

**A Claude agent that finds US jobs, skips employers that won't sponsor visas, tailors your one-page LaTeX resume for each job, and fills out applications in your own Chrome — while you watch and approve.**

Built entirely from Claude skills plus connectors (MCP). No server, no code to deploy: you give this repo to Claude and it sets everything up in your account.

> ⚠️ You stay in control. Nothing is submitted until you reply **yes** to a shortlist. The agent never types passwords, never solves CAPTCHAs, never pays, and answers every form question truthfully from your own answers sheet.

---

## What it does

```
vmstart  ->  checks Drive, Sheets, Chrome, computer folder, Apify  ->  "All green"
vmapply  ->  search 15 job sites -> screen (sponsorship, seniority, pay, fit)
         ->  tailor a 1-page resume per job (ATS keyword match, nothing invented)
         ->  shortlist -> you reply "yes"
         ->  fill + submit each application in your Chrome -> confirm
         ->  record everything in a Google Sheet + short phone notifications
vmend    ->  power off
```

- **Search** (in priority order): company career sites / ATS (Greenhouse, Lever, Ashby, Workday…), Google Jobs, LinkedIn (discovery only, never Easy Apply), Indeed, Wellfound, Welcome to the Jungle, Glassdoor, Built In, YC Work at a Startup, Handshake, Dice, Levels.fyi, ai-jobs.net, HN "Who is Hiring?", USAJobs, then remote-only boards searched with sponsorship keywords: Outer Join, Remotive, Himalayas, Remote OK, We Work Remotely, DataJobs. Always applies on the company's own site.
- **Screen:** open and recent (14 days, 28 if few results), real employer, sponsorship language (when you need sponsorship), seniority, posted pay, fit score ≥ 4.0.
- **Tailor:** edits only Summary, Experience wording/order, Projects and Skills of your base LaTeX resume; builds with pdflatex; must be exactly one page and ≥ 75% keyword match.
- **Form preview:** before you approve, opens each shortlisted job's application form, lists every field (including optional boxes like "Additional information") and drafts an answer for each, saved in the Jobs tab so you can review exactly what will be submitted.
- **Apply:** fills every field using your Answers sheet (~120 common application questions), market-researched salary ask (never below your floor), short expert-style free-text answers, and stops for anything it can't answer truthfully.
- **Track:** one Google Sheet with three tabs — `Applied` (every submission, full details), `Jobs` (every screened job, its decision, and the drafted form answers), `Runs` (every session, model, errors).

## Commands

| Command | What it does |
|---|---|
| `vmstart` | Power on: connection + health + status checks, then "All green" or what to fix, plus this list. **Required first in every chat.** |
| `vmapply [-- instructions]` | Full workflow. Example: `vmapply -- 5 jobs, only NYC, data engineer` |
| `vmrun [-- instructions]` | Quick re-check, then vmapply (default 5 jobs) |
| `vmresume <job link>` | Tailored resume only, no applying |
| `vmstatus` | Numbers: applied, outcomes, waiting, by session, by US state |
| `vmhealth` | Power state, last session, what needs you |
| `vmconnection` | Drive / Sheets / Apify / computer / Chrome check |
| `vmend` | Power off safely |

Every command except `vmstart` replies *"job-fetcher-vm07 is off. Please start it first: vmstart"* until vmstart has run in that chat.

## Install (5 minutes of your time, Claude does the rest)

1. Download or clone this repo.
2. Open the **Claude desktop app** (paid plan), start a new chat, attach the repo files (or a zip of them), and say:
   > **Set up job-fetcher-vm07 for me by following CLAUDE_SETUP.md.**
3. Claude will walk you through:
   - turning on the connectors (Google Drive, Google Sheets, Claude in Chrome; optional Gmail and Apify),
   - collecting your settings (roles, locations, salary floor, sponsorship, resume folder),
   - creating your Drive folders, tracker sheet, answers sheet, and a one-page LaTeX version of your resume,
   - installing the 11 skills (you click **Save** on each card).
4. Fill in the `TODO` answers in your Answers sheet.
5. New chat → `vmstart` → `vmapply -- 2 jobs`.

Using **Claude Code** instead? Same file: Claude writes the filled skills to `~/.claude/skills/`. Applying still needs the Claude in Chrome extension.

## Requirements

| | Required? | Why |
|---|---|---|
| Claude Pro (or higher), code execution on | Yes | Skills + browser automation |
| Claude desktop app | Yes | Links the chat to your computer (resume folder) |
| Claude in Chrome extension, set as preferred browser | Yes | Fills forms and uploads the resume |
| Google Drive + Google Sheets connectors | Yes | Resume storage, answers, tracker |
| Local resume folder | Yes | Chrome uploads files from your disk |
| Gmail connector | Optional | Outcome counts (rejections / interviews) in vmstatus |
| Apify MCP + account | Optional | LinkedIn / Indeed / Glassdoor scraping (small per-result cost) |

## Repository layout

```
job-fetcher-vm07/
├── README.md                 you are here
├── CLAUDE_SETUP.md           step-by-step install instructions written for Claude
├── docs/ARCHITECTURE.md      how the pieces fit, data flow, safety rules
├── skills/                   11 skills with {{PLACEHOLDERS}} Claude fills during setup
│   ├── job-fetcher-vm07/                 engine: rules, locations, search, screen, tracker
│   ├── job-fetcher-vm07-tailor-resume/   ATS tailoring + 1-page PDF build
│   ├── job-fetcher-vm07-apply-form/      form filling, salary rule, submit + verify
│   └── vmstart, vmapply, vmrun, vmresume, vmstatus, vmhealth, vmconnection, vmend
└── templates/
    ├── answers_template.csv              ~120 application questions
    ├── tracker_*_headers.csv             Applied / Jobs / Runs columns
    ├── base_resume_template.tex          one-page LaTeX resume template
    └── apps_script_jobs_to_applied.gs    copies manual applications to the Applied tab
```

## Placeholders (filled by Claude during setup)

`{{USER_NAME}}` `{{APPLY_EMAIL}}` `{{TIMEZONE}}` `{{TARGET_ROLES}}` `{{SENIORITY}}` `{{PREFERRED_LOCATIONS}}` `{{NEEDS_SPONSORSHIP}}` `{{SALARY_FLOOR}}` `{{MIN_POSTED_TOP}}` `{{HOURLY_FLOOR}}` `{{LOCAL_RESUME_DIR}}` `{{ROOT_FOLDER_NAME}}` `{{ROOT_FOLDER_ID}}` `{{DOCS_FOLDER_ID}}` `{{RESUME_FOLDER_ID}}` `{{BASE_RESUME_ID}}` `{{ANSWERS_SHEET_ID}}` `{{TRACKER_ID}}`

## Tips

- **Models:** Sonnet for vmapply/vmrun, Opus for important applications and vmresume, Haiku for vmstatus/vmhealth/vmconnection.
- **Chat names:** vmstart prints `Chat: job_hunt_MMDDYYYY_am|pm` — start chats inside a "Job Hunt" project and rename them with that line (Claude can't rename chats itself).
- **Token use:** reads only the sheet ranges it needs, prefers page text over screenshots, batches sheet writes, keeps no log files.
- **Sign-in walls** (Workday, Oracle, iCIMS): the agent fills what it can, marks the job *Needs you*, notifies you, and moves on.
- **Applied it yourself?** Set the job's Decision to `Applied` in the Jobs tab. With `templates/apps_script_jobs_to_applied.gs` installed (Extensions → Apps Script), the row is copied to the Applied tab instantly; otherwise the next `vmstart` syncs it.

## Limitations

- Runs only while a chat is open and your computer, the desktop app and Chrome are on.
- Claude cannot report token usage of past chats (use `/explain-usage` inside a session).
- Job sites change often; some forms will need you.
- You are responsible for what is submitted in your name. Review the shortlist before saying yes.

## License

MIT — see [LICENSE](LICENSE).
