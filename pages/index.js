import Link from "next/link";
import { allReleases, videos } from "../lib/data";
import ReleaseCard from "../components/ReleaseCard";
import ChatBox from "../components/ChatBox";
import useReveal from "../lib/useReveal";

const DONAZIONE = "https://paypal.biz/GLSOUNDSGOOD";

export default function Home() {
  const releases = allReleases();
  const contenitore = useReveal();
  const latoB = releases.find((r) => r.slug === "vecchi-nastri-lato-b");

  return (
    <div ref={contenitore}>
      <section className="home-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="home-hero-sfondo" src="/media/hero-larga.jpg" alt="" />

        <div className="home-hero-inner">
          <div className="home-hero-testo">
            <div className="kicker">Sito ufficiale</div>
            <h1>SKEMATIC</h1>
            <p className="sub">Da TNT a SKEMATIC.</p>
            <div className="hero-actions">
              <Link href="/album/vecchi-nastri-lato-b" className="btn btn-accent">
                Ascolta il Lato B
              </Link>
              <Link href="/musica" className="btn">
                Vedi il catalogo
              </Link>
            </div>
            {latoB ? (
              <p className="meta" style={{ marginTop: 16 }}>
                Il Lato B dei Vecchi Nastri è in ascolto e download gratuito.
              </p>
            ) : null}
          </div>
        </div>

        <style jsx>{`
          .home-hero {
            position: relative;
            width: 100%;
            min-height: clamp(340px, 42vw, 520px);
            display: flex;
            align-items: center;
            overflow: hidden;
            background: var(--bg);
          }
          /* dissolvenza verso il fondo pagina, al posto della linea netta */
          .home-hero::before {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            bottom: -1px;
            height: 130px;
            z-index: 3;
            background: linear-gradient(
              180deg,
              rgba(7, 8, 11, 0) 0%,
              rgba(7, 8, 11, 0.7) 55%,
              var(--bg) 100%
            );
            pointer-events: none;
          }
          .home-hero-sfondo {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: 72% 28%;
            opacity: 0.85;
          }
          /* velo scuro: leggibile a sinistra, foto visibile a destra */
          .home-hero::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
              90deg,
              rgba(7, 8, 11, 0.97) 0%,
              rgba(7, 8, 11, 0.88) 38%,
              rgba(7, 8, 11, 0.45) 62%,
              rgba(7, 8, 11, 0.18) 100%
            );
            pointer-events: none;
          }
          .home-hero-inner {
            position: relative;
            z-index: 2;
            max-width: 1180px;
            width: 100%;
            margin: 0 auto;
            padding: 40px 24px;
          }
          .home-hero-testo {
            max-width: 560px;
          }
          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 20px;
          }
          @media (max-width: 820px) {
            .home-hero {
              min-height: 0;
            }
            .home-hero-sfondo {
              object-position: 62% 22%;
              opacity: 0.6;
            }
            .home-hero::after {
              background: linear-gradient(
                180deg,
                rgba(7, 8, 11, 0.75) 0%,
                rgba(7, 8, 11, 0.92) 55%,
                rgba(7, 8, 11, 0.98) 100%
              );
            }
            .home-hero-inner {
              padding: 64px 16px 30px;
            }
          }
        `}</style>
      </section>

      <section className="section" data-reveal>
        <h2>Album e progetti</h2>
        <div className="grid">
          {releases.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section" data-reveal>
        <h2>Video</h2>
        <div className="video-grid">
          {videos.map((v) => (
            <div key={v.src}>
              <video controls preload="metadata" style={{ aspectRatio: "16 / 9" }} src={v.src} />
              <div className="meta" style={{ marginTop: 10 }}>{v.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" data-reveal>
        <h2>Chat live</h2>
        <p className="sub" style={{ maxWidth: 560 }}>
          Parla con gli altri ascoltatori, in tempo reale.
        </p>
        <ChatBox limite={5} altezza={260} />
      </section>

      <section className="section" data-reveal>
        <h2>Sostieni Skematic</h2>
        <p className="sub" style={{ maxWidth: 560 }}>
          Se ti piace la mia musica, puoi sostenermi. Il sostegno serve a produrre
          nuovi brani e nuovi video.
        </p>
        <a className="btn btn-accent" href={DONAZIONE} target="_blank" rel="noreferrer">
          Fai una donazione
        </a>
        <p className="meta" style={{ marginTop: 14 }}>
          Pagamento sicuro tramite PayPal.
        </p>
      </section>
    </div>
  );
}
