<!-- Verified 2026-12-26 against 946569115b32a3173a7d53b9c6c80c5c1b5e1b3. -->

# Memory Game

React memory game built with TypeScript and Vite. Project scripts are declared in `package.json`.

## Policy

- For each independent task, create a unique host worktree and branch first, then start its Copilot session in the Agents window with **Use Dev Container** and WSL Containers. Dev Container sessions cannot create **New Worktree**.
- Keep tasks independent; do not assign concurrent sessions overlapping files.
- Work only in the session's assigned worktree; do not edit the primary checkout or another session's worktree.
- New worktrees include only committed files from the selected base branch; ensure required instructions and task context are committed there first.
- Review each worktree's changes and test results before integrating them; preserve unreviewed worktrees.
- In WSL Containers, use Autopilot with Assisted approvals; Copilot terminal sandboxing is unsupported there, so do not use **Allow all**.

## Running and verifying

- Run `npm test -- --run` and `npm run build` in the task worktree before reporting completion.
- Create host worktrees under `.worktrees/`; use `git worktree list` to verify paths and branches before opening a worktree in an Agent session.
