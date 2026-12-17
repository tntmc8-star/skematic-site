import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/musica", label: "Musica" },
  { href: "/video", label: "Video" },
  { href: "/shop", label: "Shop" },
  { href: "/community", label: "Community" },
  { href: "/chi-sono", label: "Chi sono" }
];

const SOSTIENI = "https://paypal.biz/GLSOUNDSGOOD";

export default function Nav() {
  const [aperto, setAperto] = useState(false);

  return (
    <nav className="nav">
      <Link href="/" className="brand" onClick={() => setAperto(false)}>
        SKEMATIC
      </Link>

      <div className="links desktop">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
        <a className="sostieni" href={SOSTIENI} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <path
              fill="currentColor"
              d="M7.4 20.6l.6-3.8H5.6L7.7 4.4h5c2.6 0 4.3 1.3 4 3.9-.3 2.9-2.3 4.3-5 4.3h-1.9l-.8 5H7.4z"
            />
            <path
              fill="currentColor"
              opacity=".65"
              d="M12.1 22h2.3l.6-3.6h1.8c2.7 0 4.6-1.4 4.9-4.2.2-2.1-1-3.4-3.2-3.8.3 2.7-1.6 4.1-4.4 4.1h-1.2L12.1 22z"
            />
          </svg>
          Sostieni
        </a>
      </div>

      <button
        className="burger"
        aria-label="Apri il menu"
        onClick={() => setAperto((v) => !v)}
      >
        {aperto ? "✕" : "☰"}
      </button>

      {aperto && (
        <div className="mobilemenu">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setAperto(false)}>
              {l.label}
            </Link>
          ))}
          <a href={SOSTIENI} target="_blank" rel="noreferrer" onClick={() => setAperto(false)}>
            Sostieni
          </a>
        </div>
      )}
    </nav>
  );
}
