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
