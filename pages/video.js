import { videos } from "../lib/data";

export default function Video() {
  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Video</h1>
        <p className="sub">
          Videoclip e contenuti esclusivi, riprodotti direttamente qui dentro.
        </p>
      </section>

      <section className="section">
        <h2>Video musicali</h2>
        <div className="video-grid">
          {videos
            .filter((v) => !v.vertical)
            .map((v) => (
              <div key={v.src}>
                <video controls preload="metadata" style={{ aspectRatio: "16 / 9" }} src={v.src} />
                <div className="meta" style={{ marginTop: 10 }}>{v.title}</div>
              </div>
            ))}
        </div>
      </section>

      <section className="section">
        <h2>Contenuti verticali</h2>
        <div className="video-grid">
          {videos
            .filter((v) => v.vertical)
            .map((v) => (
              <div key={v.src}>
                <video controls preload="metadata" src={v.src} />
                <div className="meta" style={{ marginTop: 10 }}>{v.title}</div>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
