import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "skematic_nickname";

export default function Community() {
  const [nickname, setNickname] = useState("");
  const [saved, setSaved] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const listRef = useRef(null);

  useEffect(() => {
    const n = window.localStorage.getItem(STORAGE_KEY);
    if (n) {
      setNickname(n);
      setSaved(true);
    }
  }, []);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  function saveNickname() {
    const n = nickname.trim();
    if (!n) return;
    window.localStorage.setItem(STORAGE_KEY, n);
    setSaved(true);
  }

  function send() {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { user: nickname, text: t, time: new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }) }]);
    setText("");
  }

  return (
    <>
      <section className="section" style={{ paddingTop: 0 }}>
        <h1>Community</h1>
        <p className="sub">La chat degli ascoltatori di SKEMATIC.</p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="notice">
          Questa e una versione dimostrativa: i messaggi restano solo nel tuo browser.
          Per una chat reale tra tutti gli ascoltatori, collegheremo Supabase (gratuito) più avanti.
        </div>
      </section>

      <section className="section">
        {!saved ? (
          <div style={{ maxWidth: 420 }}>
            <h2>Il tuo nome</h2>
            <input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Come vuoi essere chiamato"
              style={{
                width: "100%",
                padding: 14,
                background: "var(--panel)",
                border: "1px solid var(--line)",
                color: "var(--text)",
                marginBottom: 14
              }}
            />
            <button className="btn btn-accent" onClick={saveNickname}>
              Entra nella chat
            </button>
          </div>
        ) : (
          <>
            <h2>Chat live</h2>
            <div
              ref={listRef}
              style={{
                maxWidth: 720,
                height: 360,
                overflowY: "auto",
                border: "1px solid var(--line)",
                background: "var(--panel)",
                padding: 16
              }}
            >
              {messages.length === 0 && <div className="meta">Ancora nessun messaggio. Scrivi tu il primo.</div>}
              {messages.map((m, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <span style={{ color: "var(--accent)", fontSize: 13 }}>{m.user}</span>
                  <span className="meta"> {m.time}</span>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, maxWidth: 720, marginTop: 12 }}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Scrivi un messaggio"
                style={{
                  flex: 1,
                  padding: 14,
                  background: "var(--panel)",
                  border: "1px solid var(--line)",
                  color: "var(--text)"
                }}
              />
              <button className="btn" onClick={send}>
                Invia
              </button>
            </div>
          </>
        )}
      </section>
    </>
  );
}
