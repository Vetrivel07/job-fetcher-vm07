---
name: job-fetcher-vm07-apply-form
description: job-fetcher-vm07 step: fill and submit one approved job application in Claude in Chrome using the tailored resume and the Answers sheet, verify the confirmation, and record it in the tracker. Called by vmapply.
---

# job-fetcher-vm07-apply-form

Precondition: the job is in the shortlist the user approved ("yes") in this chat, and is not already in `Applied!B:G`. Otherwise do not submit.

## Before filling
1. New Chrome tab (`tabs_create_mcp`, `navigate`) on the company's own apply page. Read with `get_page_text` / `find` / `read_page`; screenshots only when the layout is unclear.
2. If the user needs sponsorship, re-check page and form text for sponsorship-refusal language (engine skill list). If found: skip, record the quote.
3. Answers bank: `Answers!A:D` of Sheet `{{ANSWERS_SHEET_ID}}`, loaded once per session. Match each form question to the row whose Question means the same thing (wording varies between sites); use column C. Column D lists allowed options and rules.

## Filling rules
- Fill EVERY field on every page of the form, required and optional, including custom questions and free-text boxes ("Additional information", "Anything else", "Why us"). Start from the job's draft answers in Jobs column O; answer any new live-form fields with the same rules and add them. Leave an optional field blank only if the Answers sheet says NONE for it.
- "Additional information" / "Anything else": 60-100 words tailored to this role from resume facts; never mention salary or visa unless asked.
- Personal, links, education, employment: exact Answers values and the base resume; employment history identical to the resume.
- Resume: `mcp__claude-in-chrome__file_upload` with `{{LOCAL_RESUME_DIR}}\<file>.pdf` (find the file input with `find`; never click the upload button). If refused, upload the identical workspace copy; if still refused, ask the user to attach it, then continue.
- If the site parses the resume and pre-fills fields, check and correct every one.
- Work authorization and sponsorship: exactly the Answers values. Never untruthful.
- "Years of experience with X": the Answers row for X; if missing, use only what the resume dates prove, else stop and ask.
- Salary (market-based, never below ${{SALARY_FLOOR}}): before APPROVAL, research pay for this role, level, company and location (the posted range, Levels.fyi, Glassdoor, H-1B LCA salary data). Ask ~3-5% above the market midpoint, rounded to the nearest $5,000, never below {{SALARY_FLOOR}}; with a posted range, stay inside its upper half. Number field -> that number. Text field -> "$<ask> - $<ask+15k>, negotiable based on total compensation, scope and location". Hourly (contract only) -> market-based, never below {{HOURLY_FLOOR}}. Show the ask and its source in the approval list. Never give current salary.
- Dropdowns: the option closest to the Answers value; if none fits truthfully, stop and ask.
- Voluntary self-ID: Answers value; blank/TODO -> "Decline to self-identify".
- Free text: 60-120 words, written as an experienced engineer who understands what this team needs. Name the job's main problem, then connect 1-2 specific things the user really did (from the resume) to it, with a real metric where one exists. Confident and plain; no generic phrases ("passionate about", "leverage", "dynamic", "cutting-edge"), no flattery, nothing invented. Strength / career-goal questions: use the user's Answers wording, fixing only grammar and spelling. Cover letter only if required (150-250 words, same style).
- Required certifications of accuracy / privacy acknowledgements: tick only for approved jobs. SMS updates and job-alert opt-ins: follow the Answers sheet.
- Any question the Answers sheet and resume can't answer truthfully: stop this job, set Jobs Decision = Needs you (reason = the question), notify, move on. Afterwards offer to add the answer as a new Answers row.

## Stop conditions (leave the tab open, set Needs you, notify, move on)
- CAPTCHA / bot check (never solve).
- Sign-in or account creation (Workday, Oracle, iCIMS, Taleo): the user signs in or creates the account (needs their OK; they type passwords and codes), then continue when they say done.
- Payment, SSN, bank details, ID upload, or chat-app request: abort, flag possible scam.
- Assessments / video interviews: Needs you, with the link.
- Chrome tool errors twice in a row on the same step: stop this job, report, move on.

## Submit and verify
1. Re-read every filled field against Answers and confirm the uploaded file name is the tailored resume.
2. Click Submit once. Never resubmit blindly.
3. Verify confirmation page / thank-you text / application ID via `get_page_text`. If none, look for field errors, fix, retry once; else Decision = Needs you, reason "submission unclear - check".

## Record (only after confirmed submission)
`mcp__Google_Sheets__append_values` to `Applied!A1` of `{{TRACKER_ID}}`, 23 columns A-W:
Applied at (MM/DD/YYYY hh:mm AM/PM) | Company | Role | Req / Job ID | Posted date | Found on | Apply URL | Location | Work mode | Salary (posted) | Sponsorship evidence | Fit score | ATS before -> after | ATS keywords added | Gaps | Resume file | Resume Drive link | Local resume path | Job description (full text, max 45,000 chars; mark "(summary)" if not verbatim) | All form answers given (every field, one line each: Question -> Answer) | Confirmation | Status = "Applied" | Notes.
Read the row back. Set this job's Jobs-tab Decision to Applied, update the checkpoint, notify (`vm07: applied <Company>, <Role> ✅`), post one chat line.
