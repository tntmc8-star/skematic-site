import Link from "next/link";
import { allReleases, videos } from "../lib/data";
import ReleaseCard from "../components/ReleaseCard";
import ChatBox from "../components/ChatBox";
import useReveal from "../lib/useReveal";

export default function Home() {
  const releases = allReleases();
  const featured = releases.find((release) => release.slug === "vecchi-nastri-lato-b");
  const contenitore = useReveal();

  return (
    <div ref={contenitore}>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div>
            <div className="kicker">Sito ufficiale</div>
            <h1>SKEMATIC</h1>
            <p className="sub">Da TNT a SKEMATIC.</p>
            <div className="hero-actions">
              <Link href="/album/vecchi-nastri-lato-b" className="btn btn-accent">Ascolta il Lato B</Link>
              <Link href="/musica" className="btn">Vedi il catalogo</Link>
            </div>
          </div>
          {featured && (
            <Link href="/album/vecchi-nastri-lato-b" className="hero-feature">
              <img src={featured.cover} alt="" width="192" height="192" />
              <div><span className="kicker">Download gratuito</span><h2>{featured.title}</h2></div>
            </Link>
          )}
        </div>
        <style jsx>{`
          .home-hero { margin-inline: calc((100% - 100vw) / 2); padding: 32px 24px; background: radial-gradient(ellipse at 85% 45%, #25143e, transparent 64%); border-bottom: 1px solid var(--line); }
          .home-hero-inner { max-width: 1132px; margin: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: center; }
          .hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
          .home-hero :global(.hero-feature) { display: flex; align-items: center; gap: 18px; min-width: 0; }
          .hero-feature img { width: clamp(110px, 17vw, 192px); height: auto; border-radius: 6px; }
          .hero-feature h2 { font-size: 19px; margin: 8px 0 0; }
          @media (max-width: 700px) { .home-hero { padding: 24px 16px; } .home-hero-inner { grid-template-columns: 1fr; gap: 22px; } }
          @media (prefers-reduced-motion: no-preference) { .hero-feature img { animation: cover-enter 550ms ease-out both; } }
          @keyframes cover-enter { from { opacity: .4; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </section>

      <section className="section" data-reveal>
        <div className="grid">
          {releases.map((r) => (
            <ReleaseCard key={r.slug} release={r} />
          ))}
        </div>
      </section>

      <section className="section" data-reveal>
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


      <section className="section" data-reveal>
        <p className="sub" style={{ maxWidth: 560 }}>
          Parla con gli altri ascoltatori, in tempo reale.
        </p>
        <ChatBox limite={5} altezza={260} />
      </section>

      <section className="section" data-reveal>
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
    </div>
  );
}
