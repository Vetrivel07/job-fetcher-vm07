---
name: job-fetcher-vm07-tailor-resume
description: job-fetcher-vm07 step: tailor the user's one-page LaTeX resume to a job description for ATS, re-score the match, build the PDF, save it to the computer and Drive. Called by vmapply and vmresume.
---

# job-fetcher-vm07-tailor-resume

Input: full job description (from the company posting), company, exact title, today's date ({{TIMEZONE}}).
Output: 1-page PDF at `{{LOCAL_RESUME_DIR}}\<file>.pdf`, Drive copy, ATS before -> after, keywords added, gaps.

1. **Load base** once per session: `mcp__Google_Drive__download_file_content` (or `read_file_content`) on `{{BASE_RESUME_ID}}`; cache in the workspace. Verify it starts with `\documentclass` and contains `{{APPLY_EMAIL}}`; if not, stop and report.
2. **Extract keywords** from the full JD: exact title; required/preferred hard skills, tools, cloud services, frameworks, methods; domain terms; repeated phrases. Mark required vs preferred.
3. **Score BEFORE** with a script: % of keywords present in the base text (case-insensitive, exact JD spelling or the term itself).
4. **Edit only four sections:**
   - Summary: JD title phrase or closest true equivalent + top 4-6 required keywords the user truly has.
   - Experience: reorder bullets by relevance; rephrase with the JD's exact words for work actually done.
   - Projects: order by relevance; JD wording where true.
   - Technical Skills: matched keywords first in JD spelling; core stack line first; add a JD synonym only for a skill already evidenced.
   Never change header, employers, titles, dates, education, preamble, packages, margins or macros. Never add a skill, tool, metric or duty the user doesn't have; missing required keywords go to Gaps. No stuffing (each keyword at most 2-3 times).
5. **Build:** `pdflatex -interaction=nonstopmode` (run twice if needed). `pdfinfo` must show `Pages: 1`; if 2, tighten wording without dropping real facts and rebuild. `pdftotext` check: contact info correct, no LaTeX artifacts, every metric matches the base.
   - Overleaf mode only when the user says "use Overleaf": in Chrome open their project, replace the editor content, Recompile, confirm 1 page, download. On any failure fall back to pdflatex and say so.
6. **Score AFTER**; gate final >= 75% and nothing fabricated. Below 75% from genuine gaps -> report; the job is dropped.
7. **Save:**
   - Name `resume_<JobTitle>_<Company>_<MMDDYYYY>.pdf` (letters, digits, underscores, <= 100 chars) plus matching `.tex`.
   - Computer: copy to `/mnt/user-data/outputs/`, `mcp__remote-devices__device_commit_files` to `{{LOCAL_RESUME_DIR}}`. Confirm with `device_list_dir`. If the bridge refuses the outputs path, retry from the workspace path.
   - Drive: `search_files` for the same title in `{{RESUME_FOLDER_ID}}` (skip upload if present), else `sha256sum` then `create_file` (title = file name, parentId that folder, contentMimeType `application/pdf`, disableConversionToGoogleType true, base64Content `sha256:<hash>:<absolute path>`). Never paste real base64. Confirm the returned id.
   - Update the checkpoint. Return local path, Drive viewUrl, pages, before -> after, keywords added, gaps.
