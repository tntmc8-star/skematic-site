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
        </div>
      )}
    </nav>
  );
}
