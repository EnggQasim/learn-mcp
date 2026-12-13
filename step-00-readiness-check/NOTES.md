# Step 00: Readiness check notes

## Tool versions

Checked on 2026-12-13 in the Claude workspace (a Linux VM, aarch64), after updating Node.js to the latest stable release.

| Tool | Version | Result |
| --- | --- | --- |
| `node` | v26.15.0 | OK (needs 24.22.1 or later) |
| `npm` | 10.9.9 | OK |
| `git` | 2.34.1 | OK |
| `npx cf` | 1.1.0 | OK |

Node.js was v22.23.5 at the first check, which was too old, so I installed v26.15.0 in the workspace. The workspace's system Node is still v22.23.5, so commands use the new one through `source ~/use-node26.sh`. I have not yet checked the Node on my Mac.

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes | 15.1, 15.2 |
| 2. The terminal | Yes | 12.2, 12.7, 13.1, 13.2 |
| 3. Reading TypeScript | Yes | 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9 |
| 4. HTTP, JSON and APIs | Yes | 14.7 |
| 5. SQL basics | Yes | 19.2, 19.3 |
| 6. Keeping secrets safe | Yes | 14.7, 17.8, field guide F0, F1, F6 |
| 7. Working with Claude in a Claude project | Yes | 12.1, 12.3, 12.6, 12.8, 16.1 |
