import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/musica", label: "Musica" },
  { href: "/video", label: "Video" },
  { href: "/community", label: "Community" },
  { href: "/chi-sono", label: "Chi sono" }
];

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/" className="brand">
        SKEMATIC
      </Link>
      <div className="links">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
