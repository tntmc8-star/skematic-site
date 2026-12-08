import Link from "next/link";
import { usePlayer } from "../lib/PlayerContext";
import { eNuovo } from "../lib/data";

export default function ReleaseCard({ release }) {
  const { playQueue } = usePlayer();
  const nuovo = eNuovo(release);

  return (
    <div className="card">
      <Link href={`/album/${release.slug}`} className="coverwrap">
        {nuovo ? <span className="badgenuovo">Nuovo</span> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={release.cover} alt={release.title} />
      </Link>
      <div className="title">{release.title}</div>
      <div className="meta">
        {release.kind} — {release.tracks.length} brani
      </div>
      <div style={{ marginTop: 12 }}>
        <button
          className="btn btn-accent"
          onClick={() =>
            playQueue(
              release.tracks.map((t) => ({
                ...t,
                cover: release.cover,
                artist: t.artist || release.artist,
                releaseTitle: release.title
              })),
              0
            )
          }
        >
          Ascolta
        </button>
      </div>
    </div>
  );
}
