---
name: vmhealth
description: Health check for job-fetcher-vm07: power state, last session, applied, what is waiting. Use when the user types vmhealth or /vmhealth, or when vmstart runs it.
---

# vmhealth — agent health (read-only, cheap)

**Gate:** unless vmstart is running this check, if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools.

Google Sheets `get_values` on tracker `{{TRACKER_ID}}`, in parallel: `Runs!A:N` (last 3 rows), `Jobs!A:N` (rows with Decision Shortlisted or Needs you), `Applied!A:C` (count, last 5).

Reply (max 10 lines):
1. Power: ON/OFF (last Runs Status) and last session: chat, when, status, next step.
2. Applied total; last 5 (date | company | role).
3. Waiting on the user: each Shortlisted / Needs you job + reason.
4. Problems: errors > 0 or notes in recent Runs rows.
Do not search, apply, or change anything.
