# React Suspense Demo (Vite + TypeScript)

This small app showcases React Suspense with `React.lazy`, including a visible loading fallback while a lazy-loaded Albums component resolves. It is built with Vite and TypeScript.

## Features
- Lazy-loads the `Albums` component via `React.lazy`.
- Uses `Suspense` to show a rich loading UI (spinner + helper text) while the chunk is fetched.
- Adds an artificial delay to make the Suspense transition easy to see.
- Minimal styling to highlight the loading state and fade-in of the final content.

## Key code

Artist page with Suspense and an artificial pause before loading `Albums`:

```tsx
import { Suspense, lazy } from "react"

const Albums = lazy(() => pause(1600).then(() => import("./Albums")))

function pause(duration: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, duration))
}

function Loading() {
  return (
    <div className="loading">
      <div className="loading__spinner" aria-hidden />
      <div>
        <p className="loading__title">Loading albums…</p>
        <p className="loading__hint">Streaming the list once it is ready.</p>
      </div>
    </div>
  )
}

export default function ArtistPage({ artist }: { artist: { name: string } }) {
  return (
    <section className="artist">
      <h1 className="artist__name">{artist.name}</h1>
      <p className="artist__lead">
        The heading renders instantly while the albums list streams in.
      </p>
      <Suspense fallback={<Loading />}>
        <Albums />
      </Suspense>
    </section>
  )
}
```

Lazy-loaded `Albums` component:

```tsx
export default function Albums() {
  return (
    <ul className="albums">
      <li>Album 1</li>
      <li>Album 2</li>
      <li>Album 3</li>
    </ul>
  )
}
```

## Code explanation
- `Albums` is imported with `React.lazy`, but the import is wrapped in `pause(1600)` to delay resolution so the Suspense fallback is visible.
- `Suspense` renders `Loading` until the lazy chunk finishes loading; once ready, it swaps in `Albums`.
- `Loading` shows a spinner and helpful text so users know the list is on the way.
- The albums list is a simple `<ul>`; styles add a fade-in animation so the transition is noticeable.

## Run locally
1) Install deps: `npm install`
2) Start dev server: `npm run dev`
3) Open the URL shown in the terminal (default: `http://localhost:5173`) to see the Suspense behavior.

## Build for production
- `npm run build` to generate the production bundle under `dist/`.
- `npm run preview` to serve the built assets locally for a quick smoke test.
