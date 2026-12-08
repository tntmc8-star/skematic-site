import { createContext, useContext, useEffect, useRef, useState } from "react";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muto, setMuto] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  // repeat: "off" | "all" | "one"
  const [repeat, setRepeat] = useState("off");
  const repeatRef = useRef("off");
  const shuffleRef = useRef(false);

  const current = queue[index] || null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime || 0);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnd = () => avanza();
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [index, queue]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = current.src;
    audio.play().catch(() => setPlaying(false));
  }, [current]);

  function playQueue(tracks, startIndex = 0) {
    setQueue(tracks);
    setIndex(startIndex);
    const audio = audioRef.current;
    if (audio) {
      audio.src = tracks[startIndex].src;
      audio.play().catch(() => setPlaying(false));
    }
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }

  function prossimoIndice() {
    if (shuffleRef.current && queue.length > 1) {
      let i = index;
      while (i === index) i = Math.floor(Math.random() * queue.length);
      return i;
    }
    return (index + 1) % queue.length;
  }

  // chiamata alla fine di un brano: tiene conto del repeat
  function avanza() {
    if (!queue.length) return;
    const audio = audioRef.current;

    if (repeatRef.current === "one") {
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => setPlaying(false));
      }
      return;
    }

    const ultimo = index === queue.length - 1;
    if (ultimo && repeatRef.current === "off" && !shuffleRef.current) {
      setPlaying(false);
      if (audio) audio.pause();
      return;
    }

    setIndex(prossimoIndice());
  }

  function next() {
    if (!queue.length) return;
    setIndex(prossimoIndice());
  }

  function prev() {
    if (!queue.length) return;
    const i = (index - 1 + queue.length) % queue.length;
    setIndex(i);
  }

  function toggleShuffle() {
    setShuffle((v) => !v);
  }

  function cicloRepeat() {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = muto ? 0 : volume;
  }, [volume, muto]);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useEffect(() => {
    shuffleRef.current = shuffle;
  }, [shuffle]);

  function cambiaVolume(v) {
    setVolume(v);
    if (v > 0) setMuto(false);
  }

  function toggleMuto() {
    setMuto((m) => !m);
  }

  function seek(value) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setTime(value);
  }

  const value = {
    current,
    playing,
    time,
    duration,
    volume,
    muto,
    cambiaVolume,
    toggleMuto,
    shuffle,
    repeat,
    toggleShuffle,
    cicloRepeat,
    playQueue,
    toggle,
    next,
    prev,
    seek
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="metadata" />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}

export function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}
