import { usePlayer, formatTime } from "../lib/PlayerContext";

export default function Player() {
  const { current, playing, time, duration, toggle, next, prev, seek, volume, muto, cambiaVolume, toggleMuto, shuffle, repeat, toggleShuffle, cicloRepeat } = usePlayer();

  return (
    <div className="player">
      <div className="player-inner">
        <div className="player-now">
          {current ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.cover} alt={current.releaseTitle} />
              <div className="info">
                <div className="t">{current.title}</div>
                <div className="a">{current.artist}</div>
              </div>
            </>
          ) : (
            <div className="a">Scegli un brano per iniziare l&apos;ascolto</div>
          )}
        </div>

        <div className="player-controls">
          <button
            className={shuffle ? "attivo" : ""}
            onClick={toggleShuffle}
            aria-label="Riproduzione casuale"
            title="Riproduzione casuale"
          >
            ⇄
          </button>
          <button onClick={prev} aria-label="Brano precedente">⏮</button>
          <button className="play" onClick={toggle} aria-label="Play o pausa">
            {playing ? "❚❚" : "▶"}
          </button>
          <button onClick={next} aria-label="Brano successivo">⏭</button>
          <button
            className={repeat !== "off" ? "attivo" : ""}
            onClick={cicloRepeat}
            aria-label="Ripetizione"
            title={
              repeat === "off"
                ? "Ripetizione disattivata"
                : repeat === "all"
                ? "Ripeti tutto l'album"
                : "Ripeti questo brano"
            }
          >
            {repeat === "one" ? "🔂" : "🔁"}
          </button>
        </div>

        <div className="progress">
          <span className="time">{formatTime(time)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={time}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Avanzamento brano"
          />
          <span className="time">{formatTime(duration)}</span>

          <button
            className="volbtn"
            onClick={toggleMuto}
            aria-label={muto ? "Riattiva audio" : "Disattiva audio"}
            title={muto ? "Riattiva audio" : "Disattiva audio"}
          >
            {muto || volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
          </button>
          <input
            className="volslider"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={muto ? 0 : volume}
            onChange={(e) => cambiaVolume(Number(e.target.value))}
            aria-label="Volume"
          />
        </div>
      </div>

      <div className="player-bar">
        <div className="player-bar-fill" style={{ width: duration ? `${(time / duration) * 100}%` : "0%" }} />
      </div>
    </div>
  );
}
