# Remember

A React memory game built with Vite.

## Development

- `npm start` starts the Vite development server.
- `npm test -- --run` runs the tests once; `npm test` starts Vitest in watch mode.
- `npm run build` type-checks with TypeScript and creates a production build in `build`.
- `npm run preview` serves the production build locally.

Set `VITE_DEFAULT_GAME` in `.env` to choose the default game (`penguin` by default).
Set `VITE_USE_DEFAULT_GAME=true` to start directly in that game instead of showing
the game picker. Restart the development server after changing `.env`.
Set `SHOW_ALL_GAMES=true` to include boards normally hidden from the game picker.

## Copilot agents with WSL Containers

1. Install and sign in to GitHub Copilot, and install the recommended VS Code extensions. Commit the WSLc and agent setup files to the base branch before creating task worktrees; a new worktree contains only committed files.
2. From the host checkout, create one branch and worktree per independent task:

   ```powershell
   git worktree add --relative-paths -b <branch-name> .worktrees\<task-name> <base-branch>
   git worktree list
   ```

   Untracked files, including local `.env` files, aren't copied into a worktree; provide any required local configuration separately.
3. Open that worktree folder in VS Code. In the Copilot Agents window, start the task and choose **Use Dev Container**. The repository config selects WSL Containers. Agents-window **New Worktree** isn't supported for Dev Container sessions, so create worktrees on the host first.
4. Before starting work, verify the container sees the intended branch with `git status --short --branch`. If Git doesn't recognize the worktree there, stop and resolve the worktree mount before proceeding.
5. Keep tasks independent, review each worktree, and run `npm test -- --run` and `npm run build` before integrating changes. Remove a worktree after its changes are integrated and it is clean: `git worktree remove .worktrees\<task-name>`.

The WSLc container runs as non-root with Linux capabilities dropped and credential forwarding disabled. Copilot terminal sandboxing isn't supported there; use **Autopilot** with **Assisted** approvals and don't select **Allow all**.
