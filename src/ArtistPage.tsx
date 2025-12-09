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

type Artist = {
  name: string
}

export default function ArtistPage({ artist }: { artist: Artist }) {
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
