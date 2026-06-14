export function Turntable({ playing, nowPlaying, bubbles, onToggle }) {
  return (
    <div className={`turntable-set ${playing ? "is-playing" : ""}`} aria-label="record player">
      <div className="turntable-shadow" />
      <svg viewBox="0 0 430 270" className="turntable-svg" aria-hidden="true">
        <defs>
          <linearGradient id="wood" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#9a5f2d" />
            <stop offset=".45" stopColor="#5b2d16" />
            <stop offset="1" stopColor="#2d140c" />
          </linearGradient>
          <linearGradient id="lid" x1="0" x2="1">
            <stop offset="0" stopColor="#5b2d16" stopOpacity=".95" />
            <stop offset="1" stopColor="#1b0b08" stopOpacity=".8" />
          </linearGradient>
          <radialGradient id="recordShine" cx="40%" cy="25%" r="75%">
            <stop offset="0" stopColor="#333" />
            <stop offset=".35" stopColor="#111" />
            <stop offset="1" stopColor="#030303" />
          </radialGradient>
        </defs>
        <path className="lid" d="M72 29 L330 9 C362 8 386 28 387 59 L90 84 C69 79 60 57 72 29 Z" fill="url(#lid)" />
        <rect className="cabinet" x="38" y="70" width="352" height="170" rx="16" fill="url(#wood)" />
        <path className="cabinet-top" d="M55 83 L367 83 L387 125 L43 125 Z" />
        <g className="speaker-lines">
          <path d="M65 147 H137 M65 166 H137 M65 185 H137 M65 204 H137" />
          <path d="M293 147 H365 M293 166 H365 M293 185 H365 M293 204 H365" />
        </g>
        <g className="vu-meter">
          <rect x="167" y="162" width="96" height="48" rx="8" />
          <path d="M182 196 C200 170 224 166 248 196" />
          <path className="needle" d="M215 196 L238 179" />
        </g>
        <g className={`record-on-deck ${playing ? "spin" : ""}`}>
          <ellipse cx="214" cy="116" rx="91" ry="31" fill="url(#recordShine)" />
          <ellipse cx="214" cy="116" rx="56" ry="19" fill="none" stroke="#383838" strokeWidth="3" />
          <ellipse cx="214" cy="116" rx="18" ry="7" fill="#F4862B" />
          <ellipse cx="214" cy="116" rx="5" ry="2" fill="#1E1033" />
        </g>
        <g className="tone-arm">
          <path d="M315 82 C343 86 354 101 342 125 C334 142 313 145 295 136" />
          <circle cx="318" cy="84" r="11" />
          <rect x="281" y="133" width="28" height="10" rx="3" transform="rotate(12 295 138)" />
        </g>
      </svg>
      {nowPlaying && (
        <button className="turntable-button" onClick={onToggle} type="button" aria-label={playing ? "Pause record" : "Play record"}>
          {playing ? "Ⅱ" : "▶"}
        </button>
      )}
      <div className="lyric-bubbles" aria-live="polite">
        {bubbles.map((bubble) => (
          <span
            className="lyric-bubble"
            key={bubble.id}
            style={{
              left: `${bubble.left}%`,
              "--drift": `${bubble.drift}px`,
              animationDelay: `${bubble.delay}s`
            }}
          >
            {bubble.line}
          </span>
        ))}
      </div>
    </div>
  );
}
