import Link from "next/link";
import { allReleases, platforms } from "../lib/data";
import { usePlayer } from "../lib/PlayerContext";

export default function Home() {
  const releases = allReleases();
  const latest = releases[0];
  const { playQueue } = usePlayer();

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cover" src={latest.cover} alt={latest.title} />
        <div className="kicker">Nuova uscita</div>
        <h1>Skematic</h1>
        <div className="sub">{latest.title} — {latest.year}</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <button
            className="btn btn-accent"
            onClick={() =>
              playQueue(
                latest.tracks.map((t) => ({
                  ...t,
                  cover: latest.cover,
                  artist: latest.artist,
                  releaseTitle: latest.title
                })),
                0
              )
            }
          >
            Ascolta ora
          </button>
          <Link href={`/album/${latest.slug}`} className="btn">
            Vedi il progetto
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Ascolta su</h2>
        <div className="platforms">
          {platforms.map((p) => (
            <a key={p.name} className="platform" href={p.url} target="_blank" rel="noreferrer">
              <span>{p.name}</span>
              <span>→</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Ultime uscite</h2>
        <div className="grid">
          {releases.map((r) => (
            <div className="card" key={r.slug}>
              <Link href={`/album/${r.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.cover} alt={r.title} />
              </Link>
              <div className="title">{r.title}</div>
              <div className="meta">{r.kind} — {r.year}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
