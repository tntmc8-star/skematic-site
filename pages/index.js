import { useState } from "react";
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

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="home-hero-foto desktop"
            src="/media/hero-larga.jpg"
            alt="SKEMATIC"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="home-hero-foto mobile"
            src="/media/hero-telefono.jpg"
            alt="SKEMATIC"
          />
        </div>

        <style jsx>{`
          .home-hero {
            width: 100%;
            background:
              radial-gradient(ellipse at 78% 30%, rgba(139, 60, 255, 0.16), transparent 62%),
              var(--bg);
            border-bottom: 1px solid var(--line);
          }
          .home-hero-inner {
            max-width: 1180px;
            margin: 0 auto;
            padding: 34px 24px;
            display: grid;
            grid-template-columns: 1.15fr 1fr;
            gap: 34px;
            align-items: center;
          }
          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 20px;
          }
          .home-hero-foto {
            width: 100%;
            height: clamp(320px, 40vw, 460px);
            object-fit: cover;
            object-position: center 25%;
            border: 1px solid var(--line);
            display: block;
          }
          .home-hero-inner {
            grid-template-columns: 1fr 1fr;
          }
          .home-hero-testo {
            align-self: center;
          }
          .home-hero-foto.mobile {
            display: none;
          }
          @media (max-width: 820px) {
            .home-hero-inner {
              grid-template-columns: 1fr;
              gap: 22px;
              padding: 26px 16px;
            }
            .home-hero-foto.desktop {
              display: none;
            }
            .home-hero-foto.mobile {
              display: block;
              height: 260px;
              order: -1;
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
