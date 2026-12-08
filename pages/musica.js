import { allReleases, collections, allTracksFlat } from "../lib/data";
import ReleaseCard from "../components/ReleaseCard";
import { usePlayer } from "../lib/PlayerContext";

export default function Musica() {
  const releases = allReleases();
  const album = releases.filter((r) => r.type === "album");
  const raccolte = releases.filter((r) => r.type === "raccolta");
  const { playQueue } = usePlayer();
  const playlistAll = allTracksFlat();

  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Musica</h1>
        <p className="sub">Album, raccolte e playlist di SKEMATIC.</p>
      </section>

      <section className="section">
        <h2>Album</h2>
        <div className="grid">
          {album.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Raccolte</h2>
        <div className="grid">
          {raccolte.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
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
