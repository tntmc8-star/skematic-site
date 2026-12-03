export default function ChiSono() {
  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Chi sono</h1>
        <p className="sub" style={{ maxWidth: 640 }}>
          SKEMATIC e un artista musicale. Questo e il suo spazio ufficiale: musica,
          video e community in un unico posto.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="notice">
          Sostituisci questo testo con la tua biografia reale: dove sei nato, quando hai
          iniziato, i tuoi riferimenti musicali e i tuoi progetti.
        </div>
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
