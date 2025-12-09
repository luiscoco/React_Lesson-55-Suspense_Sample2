import "./App.css"
import ArtistPage from "./ArtistPage"

const featuredArtist = { name: "Miles Davis" }

function App() {
  return (
    <div className="app">
      <header className="app__hero">
        <p className="app__eyebrow">React Suspense demo</p>
        <h1>Lazy-load album list</h1>
        <p className="app__summary">
          The Albums component is lazy-loaded with an artificial pause so the
          Suspense fallback is easy to see.
        </p>
      </header>

      <ArtistPage artist={featuredArtist} />
    </div>
  )
}

export default App
