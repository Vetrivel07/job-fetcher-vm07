---
name: vmstatus
description: Status numbers for job-fetcher-vm07: applied, outcomes, waiting, last applied, model, errors, states. Use when the user types vmstatus or /vmstatus, or when vmstart runs it.
---

# vmstatus — numbers (read-only, cheap)

**Gate:** unless vmstart is running this check, if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools.

Google Sheets `get_values` on tracker `{{TRACKER_ID}}`, in parallel: `Applied!A:V`, `Jobs!A:N`, `Runs!A:N`. Compute with a short script.

Optional, only if Gmail tools are available: search the last 60 days for emails from the applied companies about the application; classify Rejected / Interview / Other only on clear wording ("not moving forward", "other candidates", "schedule an interview"); never guess. Otherwise use Applied column V (the user may set Rejected / Interview / Offer).

Report (max ~15 lines):
1. Applied total; last applied date + company.
2. Outcomes: Rejected / Interview / Offer / No reply yet (source: Gmail or tracker).
3. Pipeline: Shortlisted / Needs you / Skipped (top 3 reasons).
4. By session date: applied, model, errors.
5. By US state (from Location; "Remote" separate): applied and screened, top 5.
6. Tokens: "not available (Claude can't read past chats' usage); run /explain-usage inside a job_hunt chat for that session".
