---
name: vmapply
description: Run the job-fetcher-vm07 search-screen-tailor-apply workflow, with optional extra instructions after --. Use only when the user types vmapply or /vmapply.
---

# vmapply — search, screen, tailor, track, apply

**Usage:** `vmapply` or `vmapply -- <instructions>` (e.g. `vmapply -- 5 jobs, only NYC, data engineer`). Text after `--` overrides defaults for this run (count, roles, locations, companies, window) but never the hard rules (truthful answers, sponsorship skip when needed, nothing submitted before the user's yes, no passwords/CAPTCHAs).

1. **Gate:** if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools. If vmstart reported blockers, list them and stop.
2. **Work:** use **job-fetcher-vm07** and run DISCOVER -> SCREEN -> TAILOR -> APPROVAL -> APPLY -> TRACKER (PREFLIGHT already done by vmstart). Update this chat's Runs row instead of adding a new one (Command = `vmapply` + instructions; Status Running / Waiting on you / Partial / Done).
3. **Notifications** (PushNotification, one line, <= 90 characters), only at: shortlist ready, each submission, each needs-you stop, finished. Fallback: same line in bold in chat.
