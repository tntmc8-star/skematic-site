import { allReleases, collections, allTracksFlat } from "../lib/data";
import ReleaseCard from "../components/ReleaseCard";
import { usePlayer } from "../lib/PlayerContext";

export default function Musica() {
  const releases = allReleases();
  const albums = releases.filter((r) => r.type === "album");
  const singles = releases.filter((r) => r.type === "single");
  const { playQueue } = usePlayer();

  const playlistAll = allTracksFlat();

  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Musica</h1>
        <p className="sub">Album, singoli, raccolte e playlist di SKEMATIC.</p>
      </section>

      <section className="section">
        <h2>Album</h2>
        <div className="grid">
          {albums.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Singoli</h2>
        <div className="grid">
          {singles.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Raccolte</h2>
        <div className="grid">
          {collections.map((c) => (
            <div className="card" key={c.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.covers[0]} alt={c.title} />
              <div className="title">{c.title}</div>
              <div className="meta">{c.description}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Playlist</h2>
        <div className="notice" style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <span>Tutti i brani di SKEMATIC — {playlistAll.length} tracce</span>
          <button className="btn btn-accent" onClick={() => playQueue(playlistAll, 0)}>
            Riproduci tutto
          </button>
        </div>
      </section>
    </>
  );
}
