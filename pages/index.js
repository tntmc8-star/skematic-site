import Link from "next/link";
import { allReleases, videos, allTracksFlat } from "../lib/data";
import ReleaseCard from "../components/ReleaseCard";
import { usePlayer } from "../lib/PlayerContext";
import ChatBox from "../components/ChatBox";

export default function Home() {
  const releases = allReleases();
  const { playQueue } = usePlayer();
  const everything = allTracksFlat();

  return (
    <>
      <section className="hero">
        <div className="kicker">Sito ufficiale</div>
        <h1>Skematic</h1>
        <div className="sub">Musica, video e community.</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", position: "relative" }}>
          <button className="btn btn-accent" onClick={() => playQueue(everything, 0)}>
            Ascolta tutto
          </button>
          <Link href="/musica" className="btn">
            Vedi il catalogo
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Album e progetti</h2>
        <div className="grid">
          {releases.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Video</h2>
        <div className="video-grid">
          {videos.map((v) => (
            <div key={v.src}>
              <video
                controls
                preload="metadata"
                style={{ aspectRatio: "16 / 9" }}
                src={v.src}
              />
              <div className="meta" style={{ marginTop: 10 }}>{v.title}</div>
            </div>
          ))}
        </div>
      </section>


      <section className="section">
        <h2>Chat live</h2>
        <p className="sub" style={{ maxWidth: 560 }}>
          Parla con gli altri ascoltatori, in tempo reale.
        </p>
        <ChatBox limite={5} altezza={260} />
      </section>

      <section className="section">
        <h2>Sostieni Skematic</h2>
        <p className="sub" style={{ maxWidth: 560 }}>
          Se ti piace la mia musica, puoi sostenermi. Il sostegno serve a produrre
          nuovi brani e nuovi video.
        </p>
        <a className="btn btn-accent" href="https://paypal.biz/GLSOUNDSGOOD" target="_blank" rel="noreferrer">
          Fai una donazione
        </a>
        <p className="meta" style={{ marginTop: 14 }}>
          Pagamento sicuro tramite PayPal.
        </p>
      </section>
    </>
  );
}
