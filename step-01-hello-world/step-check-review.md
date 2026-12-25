# Check of step 01 before commit

Checked on 2026-12-25 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude's reading: check each quote yourself before you act on it.

**Where it ran:** on your computer, with `--run` and `--live`. Python's own certificate store failed at first, so the saved run used `SSL_CERT_FILE=/etc/ssl/cert.pem` (verification stayed on).

## 1. What the code found

4 exceptions:

- [ ] **"NOTES.md: no `Route:` line, or more than one route left in it (layout in docs/notes-template.md)"**. Likely because `NOTES.md` has no such line; check the template.
- [ ] **"NOTES.md: no `Hours:` line with numbers (layout in docs/notes-template.md)"**. Same likely cause.
- [ ] **"NOTES.md: no `Practice:` line: step 22's scorer reads it (not graded)"**. Likely because the practice questions aren't answered yet.
- [ ] **"The live server (--live): it answered HTTP 403 ... Error 1010: Access denied"**. Likely because Cloudflare blocks the checker's Python client signature; see the first lead below.

## 2. Claude's review: leads to check yourself

- [ ] **The live server, outside the code's report.** One unsigned `tools/list` call with `curl` to the `/mcp` URL returned HTTP 200 and listed `greet` and `get_time`. This was my call, not the checker's.
- [ ] **Fork synced with the bootcamp repo.** Can't tell: not checked.
- [ ] **Code pushed to your fork.** Evidence missing: `git ls-remote origin main` gave `ec4a088`, while local `HEAD` is `92f6612` "step-01: hello world MCP server". Check: Push origin.
- [ ] **No secrets committed.** Evidence found in the code's report.
- [ ] **Deployed, and the `/mcp` URL works.** Evidence found in the `curl` call above; the checker itself got 403.
- [ ] **Works in claude.ai or Claude Desktop.** Evidence found: "Used Stockroom Step 01: Greet someone" (`claude.png`).
- [ ] **Works in ChatGPT (custom MCP server).** Evidence found, with a question: `chatgpt.png` shows "Located Stockroom greeting tool" in **Codex** mode. Check: is the server added under ChatGPT Plugins, as the step asks, or only in Codex?
- [ ] **Screenshots, cropped of anything private.** Both show `greet`. Both also show your name and menu bar; `claude.png` shows your chat history (for example "Retrieve last Gmail email") and Dock. Check: crop before you push.
- [ ] **NOTES.md starts with the live URL.** Evidence found: line 1.
- [ ] **Reflection, three lines.** Evidence found: lines 14 to 16.
- [ ] **Tagged `step-01-done` and pushed.** The tag exists locally; `git ls-remote --tags origin step-01-done` returned nothing.
- [ ] **Submitted through the form.** Can't tell from the files.

Other leads:

- [ ] **How to run, test and deploy.** The step's prompt asks for NOTES.md "explaining how to run, test and deploy this server" (`README.md`, line 143). `NOTES.md` has "What I built" and "Reflection" only.
- [ ] **`get_time` has no test.** `test/greet.test.ts` has `describe("greet", ...)` only. Check whether you want one for the unknown-zone error (`src/server.ts`, line 60).

## 3. Not checked

Fork sync with upstream, the form submission, and ChatGPT's settings.

## 4. Your decisions

- [ ] Whether the Codex screenshot is your ChatGPT evidence, or you retake it in a ChatGPT chat.
- [ ] How much to crop. The uncropped images are in the unpushed commit `92f6612`; a new commit on top would still publish them in history, so amend that commit and recreate the tag before the first push.

## Update after fixes (2026-12-25)

The lines above describe the work before these changes, which you asked for:

- Both screenshots are cropped to the conversation. The originals are still in the unpushed commit `92f6612`.
- `NOTES.md` now says how to run, test and deploy, and has blank `Route:` and `Hours:` lines.
- Two `get_time` tests were added. Typecheck passed and `npm test` passed 4 of 4.

Still open: `Route:`, `Hours:`, `Practice:`, the ChatGPT screenshot question, amending the commit, the tag, the push and the form.
