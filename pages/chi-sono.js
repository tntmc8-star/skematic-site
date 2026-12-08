const DON = "https://paypal.biz/GLSOUNDSGOOD";

export default function ChiSono() {
  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Chi sono</h1>
        <p className="sub" style={{ maxWidth: 680 }}>
          SKEMATIC è il progetto di un artista molisano che ha iniziato a fare rap
          come TNT. Nel 2015, dopo un incidente che lo ha tenuto fermo due anni, ha
          capito che la musica era l&apos;unica cosa che contava davvero. Da allora:
          Chieti, Londra, Pescara, Milano, e poi di nuovo il Molise, dove oggi
          lavora solo ai suoi progetti.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 0, maxWidth: 680 }}>
        <p className="bio">
          SKEMATIC nasce prima del nome. Ai tempi era TNT, e faceva musica con una
          crew locale — i primi brani, le prime serate, l&apos;idea di costruire
          qualcosa insieme.
        </p>

        <p className="bio">
          Poi un incidente. Due anni fermo, lontano da tutto: è lì che arriva la
          consapevolezza. In quei due anni la musica non se n&apos;è andata, ed è la
          sola cosa che era rimasta. Nel 2015 arrivano le prime pubblicazioni.
        </p>

        <p className="bio">
          Nel 2017 si sposta a Chieti e apre lo studio RUMORI DALLO SPAZIO. Il
          progetto non tiene, ma forgia conoscenze e legami che contano ancora oggi.
          Nel 2018 parte per Londra con un amico: sei mesi, un disco, e al ritorno la
          pubblicazione di quel lavoro. È in quel ritorno che nasce SKEMATIC. Lo
          stesso anno si trasferisce a Pescara, dove lavora in un home studio e
          collabora con i rapper della zona.
        </p>

        <p className="bio">
          Nel 2020 il salto: Milano, uno studio aperto insieme a Medda dei Microspasmi.
          Un periodo che funziona, finché il Covid non lo riporta in Molise. Da lì la
          scelta: concentrarsi solo sui propri progetti.
        </p>

        <p className="bio">
          <em>Ghosts</em> è il punto di arrivo di questo percorso, e l&apos;archivio dei
          Vecchi Nastri è tutto quello che c&apos;è stato prima — il lato TNT e il lato
          SKEMATIC, due facciate dello stesso nastro.
        </p>
      </section>

      <section className="section">
        <h2>Sostieni Skematic</h2>
        <p className="sub" style={{ maxWidth: 560 }}>
          Se ti piace la mia musica, puoi sostenermi. Il sostegno serve a produrre
          nuovi brani e nuovi video.
        </p>
        <a className="btn btn-accent" href={DON} target="_blank" rel="noreferrer">
          Fai una donazione
        </a>
        <p className="meta" style={{ marginTop: 14 }}>
          Pagamento sicuro tramite PayPal.
        </p>
      </section>
    </>
  );
}
