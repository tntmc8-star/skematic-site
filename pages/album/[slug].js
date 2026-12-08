import { allReleases, getRelease } from "../../lib/data";
import { usePlayer } from "../../lib/PlayerContext";

export default function AlbumPage({ release }) {
  const { playQueue, current, playing } = usePlayer();

  const queue = release.tracks.map((t) => ({
    ...t,
    cover: release.cover,
    artist: t.artist || release.artist,
    releaseTitle: release.title
  }));

  return (
    <>
      <section className="albumhead">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cover" src={release.cover} alt={release.title} />
        <div className="albuminfo">
          <div className="kicker">{release.kind}</div>
          <h1>{release.title}</h1>
          <p className="sub">{release.artist} — {release.year} — {release.tracks.length} brani</p>
          <p className="sub">{release.description}</p>
          <button className="btn btn-accent" onClick={() => playQueue(queue, 0)}>
            Riproduci tutto
          </button>

          {release.download && release.bandcamp ? (
            <div className="shopbox">
              <div className="shoplabel">Free download</div>
              <p className="meta" style={{ margin: "6px 0 12px" }}>
                Questo lato è disponibile in ascolto e download gratuiti.
                Per scaricare i file non serve alcuna carta di credito.
              </p>
              <a className="btn" href={release.bandcamp} target="_blank" rel="noreferrer">
                Scarica su Bandcamp
              </a>
            </div>
          ) : null}

          {release.vendita && release.bandcamp ? (
            <div className="shopbox">
              <div className="shoplabel">In vendita</div>
              <p className="meta" style={{ margin: "6px 0 12px" }}>
                Acquista il progetto e sostieni SKEMATIC.
              </p>
              <a className="btn btn-accent" href={release.bandcamp} target="_blank" rel="noreferrer">
                Acquista su Bandcamp
              </a>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section">
        <h2>Brani</h2>
        <div className="tracklist">
          {queue.map((t, i) => {
            const active = current && current.src === t.src;
            return (
              <div
                key={t.title + i}
                className={active ? "track active" : "track"}
                onClick={() => playQueue(queue, i)}
              >
                <span className="num">{active && playing ? "▶" : String(i + 1).padStart(2, "0")}</span>
                <span className="name">
                  {t.title}
                  {t.feat ? <span className="feat"> {t.feat}</span> : null}
                  {t.year ? <span className="tyear"> · {t.year}</span> : null}
                </span>
                <span className="dur">{t.duration}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: allReleases().map((r) => ({ params: { slug: r.slug } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const release = getRelease(params.slug);
  return { props: { release } };
}
