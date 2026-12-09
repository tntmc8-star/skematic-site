import releases from "../data/releases.json";

export function allReleases() {
  return releases;
}

export function getRelease(slug) {
  return releases.find((r) => r.slug === slug) || null;
}

export function allTracksFlat() {
  const out = [];
  releases.forEach((rel) => {
    rel.tracks.forEach((t) => {
      out.push({
        ...t,
        releaseSlug: rel.slug,
        releaseTitle: rel.title,
        cover: rel.cover,
        artist: rel.artist
      });
    });
  });
  return out;
}

export const collections = [];

export const videos = [
  {
    title: "SKEMATIC — A Way Out",
    src: "https://pub-b66b8ca0ff2149d797dd0d224209b6e7.r2.dev/video/Skematic-A-Way-Out.mp4",
    vertical: false
  },
  {
    title: "SKEMATIC — Guardare Su",
    src: "https://pub-b66b8ca0ff2149d797dd0d224209b6e7.r2.dev/video/Guardare-Su-Video.mp4",
    vertical: false
  },
  {
    title: "SKEMATIC — Metamorphosis",
    src: "https://pub-b66b8ca0ff2149d797dd0d224209b6e7.r2.dev/video/Metamorphosis-Video.mp4",
    vertical: false
  },
  {
    title: "SKEMATIC — Benson",
    src: "https://pub-b66b8ca0ff2149d797dd0d224209b6e7.r2.dev/video/Benson.mp4",
    vertical: false
  },
  {
    title: "SKEMATIC — Outsider",
    src: "https://pub-b66b8ca0ff2149d797dd0d224209b6e7.r2.dev/video/Outsider.mp4",
    vertical: false
  }
];

export const platforms = [
  { name: "Spotify", url: "https://open.spotify.com/" },
  { name: "Apple Music", url: "https://music.apple.com/" },
  { name: "Amazon Music", url: "https://music.amazon.it/" },
  { name: "YouTube", url: "https://www.youtube.com/" },
  { name: "TikTok", url: "https://www.tiktok.com/" }
];

// Un'uscita e "nuova" se e stata pubblicata da meno di 45 giorni.
// Basta cambiare questa data quando pubblichi qualcosa di nuovo.
const GIORNI_NUOVO = 45;

export function eNuovo(release) {
  if (!release || !release.pubblicato) return false;
  const giorni = (Date.now() - new Date(release.pubblicato).getTime()) / 86400000;
  return giorni >= 0 && giorni <= GIORNI_NUOVO;
}
