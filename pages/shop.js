import { allReleases } from "../lib/data";

export default function Shop() {
  const releases = allReleases();
  const inVendita = releases.filter((r) => r.vendita && r.bandcamp);
  const gratuiti = releases.filter((r) => r.download && r.bandcamp);

  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Shop</h1>
        <p className="sub" style={{ maxWidth: 560 }}>
          Acquista i progetti di SKEMATIC oppure scarica gratuitamente l&apos;archivio.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <h2>In vendita</h2>
        {inVendita.length === 0 ? (
          <div className="notice">Prossimamente.</div>
        ) : (
          <div className="grid">
            {inVendita.map((r) => (
              <div className="card shopcard" key={r.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.cover} alt={r.title} />
                <div className="title">{r.title}</div>
                <div className="meta">
                  {r.kind} — {r.tracks.length} brani
                </div>
                <div className="prezzo">{r.prezzo || ""}</div>
                <a
                  className="btn btn-accent"
                  href={r.bandcamp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Acquista su Bandcamp
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2>Free download</h2>
        {gratuiti.length === 0 ? (
          <div className="notice">Prossimamente.</div>
        ) : (
          <div className="grid">
            {gratuiti.map((r) => (
              <div className="card shopcard" key={r.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.cover} alt={r.title} />
                <div className="title">{r.title}</div>
                <div className="meta">
                  {r.kind} — {r.tracks.length} brani
                </div>
                <div className="prezzo">Gratis</div>
                <a className="btn" href={r.bandcamp} target="_blank" rel="noreferrer">
                  Scarica su Bandcamp
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
