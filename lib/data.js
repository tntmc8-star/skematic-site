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

export const collections = [
  {
    slug: "best-of",
    title: "Best of SKEMATIC",
    description: "I brani piu rappresentativi del progetto.",
    covers: ["/media/covers/ghosts.jpg", "/media/covers/im-on-my-way.jpg", "/media/covers/mirrorless.jpg"]
  },
  {
    slug: "night-vibes",
    title: "Night Vibes",
    description: "Atmosfere scure, da ascoltare con le cuffie.",
    covers: ["/media/covers/ghosts.jpg"]
  },
  {
    slug: "video",
    title: "Video musicali",
    description: "I videoclip ufficiali di SKEMATIC.",
    covers: ["/media/covers/ghosts.jpg"]
  }
];

export const videos = [
  { title: "SKEMATIC — A Way Out (Official Video)", src: "/media/video/a-way-out.html", vertical: false },
  { title: "SKEMATIC — On Fire (Vertical)", src: "/media/video/on-fire.html", vertical: true },
  { title: "SKEMATIC — No Face (Vertical)", src: "/media/video/no-face.html", vertical: true }
];

export const platforms = [
  { name: "Spotify", url: "https://open.spotify.com/" },
  { name: "Apple Music", url: "https://music.apple.com/" },
  { name: "Amazon Music", url: "https://music.amazon.it/" },
  { name: "YouTube", url: "https://www.youtube.com/" },
  { name: "TikTok", url: "https://www.tiktok.com/" }
];
