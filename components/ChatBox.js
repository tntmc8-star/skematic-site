import { useEffect, useRef, useState } from "react";
import { useChat, formatOra } from "../lib/chat";

const NICK_KEY = "skematic_nickname";

export default function ChatBox({ limite = 5, altezza = 260, compatta = true }) {
  const { messaggi, caricando, errore, invia, configurato } = useChat(limite);
  const [nickname, setNickname] = useState("");
  const [confermato, setConfermato] = useState(false);
  const [testo, setTesto] = useState("");
  const [invio, setInvio] = useState(false);
  const lista = useRef(null);

  useEffect(() => {
    const n = window.localStorage.getItem(NICK_KEY);
    if (n) {
      setNickname(n);
      setConfermato(true);
    }
  }, []);

  useEffect(() => {
    if (lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [messaggi]);

  function salvaNome() {
    const n = nickname.trim();
    if (!n) return;
    window.localStorage.setItem(NICK_KEY, n);
    setConfermato(true);
  }

  async function manda() {
    const t = testo.trim();
    if (!t || invio) return;
    setInvio(true);
    const r = await invia(nickname, t);
    setInvio(false);
    if (!r.error) setTesto("");
  }

  if (!configurato || errore === "config") {
    return (
      <div className="notice">
        La chat sara attiva appena colleghiamo il database. Torna presto.
      </div>
    );
  }

  return (
    <div className="chatbox">
      <div
        ref={lista}
        className="chatlist"
        style={{ height: altezza }}
      >
        {caricando && <div className="meta">Carico i messaggi...</div>}
        {!caricando && messaggi.length === 0 && (
          <div className="meta">Ancora nessun messaggio. Scrivi tu il primo.</div>
        )}
        {messaggi.map((m) => (
          <div key={m.id} className="chatmsg">
            <span className="chatname">{m.nickname}</span>
            <span className="chattime"> {formatOra(m.created_at)}</span>
            <div className="chattext">{m.testo}</div>
          </div>
        ))}
        {errore && errore !== "config" && (
          <div className="meta">Errore di caricamento: {errore}</div>
        )}
      </div>

      {!confermato ? (
        <div className="chatform">
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && salvaNome()}
            placeholder="Il tuo nickname"
            maxLength={24}
          />
          <button className="btn btn-accent" onClick={salvaNome}>
            Entra
          </button>
        </div>
      ) : (
        <div className="chatform">
          <input
            value={testo}
            onChange={(e) => setTesto(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && manda()}
            placeholder={`Scrivi come ${nickname}`}
            maxLength={500}
          />
          <button className="btn btn-accent" onClick={manda} disabled={invio}>
            {invio ? "..." : "Invia"}
          </button>
        </div>
      )}

      {compatta && (
        <p className="meta" style={{ marginTop: 10 }}>
          I messaggi sono pubblici. Evita dati personali.
        </p>
      )}
    </div>
  );
}
