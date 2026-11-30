---
name: vmconnection
description: Connection check for job-fetcher-vm07 (Drive folders and files, Sheets, Apify, Chrome, computer folder). Use when the user types vmconnection or /vmconnection, or when vmstart runs it.
---

# vmconnection — connection check (read-only, cheap)

**Gate:** unless vmstart is running this check, if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools.

Load tools in ONE ToolSearch call (Drive search_files + read_file_content, Sheets get_spreadsheet + get_values, Apify fetch-actor-details, device_list_dir, Chrome tabs_context_mcp). Run independent checks in parallel. Never change anything.

1. **Drive:** `search_files` `'{{ROOT_FOLDER_ID}}' in ancestors` (excludeContentSnippets; follow nextPageToken). Expected root: only `docs/` `{{DOCS_FOLDER_ID}}`, `resume/` `{{RESUME_FOLDER_ID}}`, tracker `{{TRACKER_ID}}`. docs/: base resume `{{BASE_RESUME_ID}}`, Answers `{{ANSWERS_SHEET_ID}}` (+ any context docs). For each: owner, last modified. Flag owner other than {{APPLY_EMAIL}}, unexpected items, missing items. resume/: PDF count, newest file + date.
2. **Base resume:** `read_file_content`; OK if it starts with `\documentclass` and contains `{{APPLY_EMAIL}}`.
3. **Tracker:** tabs `Applied`, `Jobs`, `Runs` exist; row-1 headers match (Applied A-W, Jobs A-O, Runs A-N per job-fetcher-vm07); row counts.
4. **Answers:** `Answers!B:C`; count TODO/None/blank; name the ones that block forms (LinkedIn URL, street address, notice period).
5. **Apify (optional):** `fetch-actor-details` `curious_coder/linkedin-jobs-scraper` (no run, no cost).
6. **Computer:** `device_list_dir` `{{LOCAL_RESUME_DIR}}` (PDF count, newest). If not connected: "connects at vmstart".
7. **Chrome:** `tabs_context_mcp` returns tabs.

Report: table Check | ✅/⚠️/❌ | detail (last updated, counts), then one `Fix:` line. Max ~15 lines.
