---
name: vmrun
description: Quick re-check then the full job-fetcher-vm07 workflow in one go, with optional instructions after --. Use only when the user types vmrun or /vmrun.
---

# vmrun — re-check and work in one go

`vmrun` or `vmrun -- <instructions>`.
1. **Gate:** if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools.
2. Quick re-check (one line): Chrome `tabs_context_mcp` and computer `device_list_dir {{LOCAL_RESUME_DIR}}` still respond; if not, stop and say what to fix.
3. Run **vmapply** with the same `--` instructions (default target 5 jobs). It still stops at the shortlist and waits for the user's yes before submitting.
