# React Suspense Demo (Vite + TypeScript)

This small app showcases React Suspense with `React.lazy`, including a visible loading fallback while a lazy-loaded Albums component resolves. It is built with Vite and TypeScript.

## Features
- Lazy-loads the `Albums` component via `React.lazy`.
- Uses `Suspense` to show a rich loading UI (spinner + helper text) while the chunk is fetched.
- Adds an artificial delay to make the Suspense transition easy to see.
- Minimal styling to highlight the loading state and fade-in of the final content.

## Run locally
1) Install deps: `npm install`
2) Start dev server: `npm run dev`
3) Open the URL shown in the terminal (default: `http://localhost:5173`) to see the Suspense behavior.

## Build for production
- `npm run build` to generate the production bundle under `dist/`.
- `npm run preview` to serve the built assets locally for a quick smoke test.
