---
name: vmend
description: Power off job-fetcher-vm07: stop safely, close the session in the tracker, and notify. Use only when the user types vmend or /vmend.
---

# vmend — power off job-fetcher-vm07

0. If vmstart has not completed in this chat (or vmend already ran after it), reply only `job-fetcher-vm07 is already off. Start it with: vmstart` and stop.
1. Start no new submissions. If a form is filled but not submitted, leave it unsubmitted and mention it.
2. Finish pending tracker writes (Jobs decisions, Applied rows).
3. Update this chat's Runs row in tracker `{{TRACKER_ID}}`: Ended, Status `OFF`, totals, Notes = next step, Model, Errors.
4. Delete the checkpoint `/home/claude/jfvm07_state.json` if present.
5. Reply in 3 lines: applied today, needs you (what), next step.
6. Notify (PushNotification; fallback bold line): `vm07 OFF: applied N, needs you M`.

After vmend, every vm command except vmstart replies `job-fetcher-vm07 is off. Please start it first: vmstart`.
