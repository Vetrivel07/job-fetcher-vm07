---
name: vmstart
description: Power on job-fetcher-vm07: runs the vmconnection, vmhealth and vmstatus checks, says if all green, and lists the commands. Use only when the user types vmstart or /vmstart.
---

# vmstart — power on job-fetcher-vm07 (no searching, no applying)

1. **Chat name:** `job_hunt_<MMDDYYYY>_<am|pm>` ({{TIMEZONE}}, before 12:00 PM = am). First reply line: `Chat: job_hunt_...`.
2. **Checks:** load **job-fetcher-vm07** (rules and locations), then the **vmconnection**, **vmhealth** and **vmstatus** skills, and run their checks, reading each source only ONCE (one Drive listing, one read per tracker tab, one Answers read). Run independent calls in parallel.
3. **Computer:** if `{{LOCAL_RESUME_DIR}}` is not reachable, call `mcp__remote-devices__device_request_folder_access` once for its parent folder (vmapply needs it to upload resumes).
4. **Power state:** append one Runs row to tracker `{{TRACKER_ID}}`: Chat | Started | (blank) | `vmstart` | | | | | | | `ON - ready` or `ON - blocked` | blockers or "" | model ID you run as | errors so far.
5. **Reply (max 10 lines + command list):** one table: Connections / Health / Status, each ✅ / ⚠️ / ❌ with a one-line detail. Then either `All green. Say vmapply (or vmapply -- <instructions>).` or `Fix first: <items>`. Then always end with this command list, exactly:

```
vmapply [-- instructions]  search, tailor, track, apply (asks your yes first)
vmrun [-- instructions]    quick re-check + vmapply
vmresume <job link>        tailored resume only, no applying
vmstatus                   numbers: applied, outcomes, waiting, states
vmhealth                   last session, ON/OFF, what needs you
vmconnection               Drive, Sheets, Apify, computer, Chrome check
vmend                      power off safely
```

6. **Notify** (PushNotification; fallback bold line in chat): `vm07 ON ✅ ready` or `vm07 ON ⚠️ blocked: <item>`.
