---
name: vmresume
description: Tailor the user's one-page resume to one job with job-fetcher-vm07-tailor-resume, without applying. Use only when the user types vmresume or /vmresume.
---

# vmresume — tailored resume only

**Gate:** if vmstart has not completed in this chat (or vmend ran after it), reply only `job-fetcher-vm07 is off. Please start it first: vmstart` and stop, using no tools.

`vmresume <job link or pasted description>`. If no job is given, ask for the link.
Load **job-fetcher-vm07-tailor-resume** and follow it. Reply in 4 lines: file name + Drive link, local path, ATS before -> after, gaps. Do not apply and do not write tracker rows.
