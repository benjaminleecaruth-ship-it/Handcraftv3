import { FEATURED_ARTIFACTS, RECORDS } from "../data/records.js";
import { CatRig } from "./CatRig.jsx";
import { CrateModal, SearchModal, Tooltip } from "./Modal.jsx";
import { RecordSleeve } from "./RecordSleeve.jsx";
import { ReidRig } from "./ReidRig.jsx";
import { Turntable } from "./Turntable.jsx";

function ShelfRecords({ activeId, onPlay, onHover, onLeave }) {
  return (
    <div className="shelf-display" aria-label="Playable records">
      {RECORDS.map((record, index) => (
        <RecordSleeve
          key={record.id}
          record={record}
          index={index}
          active={activeId === record.id}
          onClick={() => onPlay(record)}
          onHover={() => onHover({ title: record.title, blurb: record.blurb })}
          onLeave={onLeave}
        />
      ))}
    </div>
  );
}

function SignButton({ kind, children, onClick }) {
  return (
    <button className={`hanging-sign ${kind}`} onClick={onClick} type="button">
      <span className="sign-string" />
      <span className="wood-sign">{children}</span>
    </button>
  );
}

function ArtifactHotspots({ onHover, onLeave }) {
  const coords = [
    { x: 78, y: 54 },
    { x: 83, y: 58 },
    { x: 88, y: 54 },
    { x: 82, y: 68 }
  ];

  return (
    <>
      {FEATURED_ARTIFACTS.map((artifact, index) => (
        <button
          className="artifact-hotspot"
          type="button"
          key={artifact.id}
          style={{ left: `${coords[index].x}%`, top: `${coords[index].y}%` }}
          onMouseEnter={() => onHover({ title: artifact.title, copy: artifact.copy })}
          onFocus={() => onHover({ title: artifact.title, copy: artifact.copy })}
          onMouseLeave={onLeave}
          onBlur={onLeave}
          onClick={() => onHover({ title: artifact.title, copy: artifact.copy })}
          aria-label={artifact.title}
        >
          <span />
        </button>
      ))}
    </>
  );
}

function InteriorArchitecture() {
  return (
    <>
      <div className="interior-wall" />
      <div className="ceiling-beams">
        <i /><i /><i />
      </div>
      <div className="back-shelves">
        {Array.from({ length: 9 }).map((_, row) => (
          <div className="shelf-row" key={row}>
            {Array.from({ length: 18 }).map((_, item) => (
              <span
                key={item}
                className="mini-record"
                style={{
                  "--h": `${20 + ((row * 7 + item * 3) % 18)}px`,
                  "--delay": `${(row + item) * 0.09}s`
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="left-listening-area">
        <div className="speaker-stack"><i /><i /><i /></div>
        <div className="lava lava-a" />
        <div className="lava lava-b" />
        <div className="chair"><span /></div>
        <div className="headphones" />
        <div className="record-crate"><i /><i /><i /></div>
      </div>
      <div className="right-case">
        <div className="case-glass" />
        <i className="artifact cereal" />
        <i className="artifact camera" />
        <i className="artifact binder" />
        <i className="artifact pump" />
        <div className="neon-listen">LISTEN</div>
      </div>
      <div className="counter">
        <div className="counter-carving c1" />
        <div className="counter-carving c2" />
        <div className="counter-carving c3" />
        <div className="counter-top" />
        <div className="rotary-phone" />
        <div className="incense">
          <i /><i /><i />
        </div>
      </div>
      <div className="rug rug-main" />
      <div className="rug rug-left" />
      <div className="disco-ball">
        {Array.from({ length: 8 }).map((_, i) => <i key={i} />)}
      </div>
      <div className="sun-lantern" />
      <div className="string-lights room-lights">
        {Array.from({ length: 15 }).map((_, i) => <i key={i} />)}
      </div>
      <div className="dust-layer">
        {Array.from({ length: 45 }).map((_, i) => <i key={i} />)}
      </div>
    </>
  );
}

export function InteriorScene({
  nowPlaying,
  playing,
  reidMode,
  catState,
  purr,
  lyricBubbles,
  handed,
  searchOpen,
  searchVal,
  tooltip,
  muted,
  totalIdeas,
  welcome,
  onDismissWelcome,
  onPlayRecord,
  onToggle,
  onPetCat,
  onPickRandom,
  onOpenSearch,
  onChangeSearch,
  onRunSearch,
  onDismissHanded,
  onDismissSearch,
  onHover,
  onLeave,
  onToggleMute
}) {
  return (
    <main className="scene scene-interior">
      <div className="artboard interior-board">
        <InteriorArchitecture />
        <ShelfRecords activeId={nowPlaying?.id} onPlay={onPlayRecord} onHover={onHover} onLeave={onLeave} />

        <SignButton kind="pick" onClick={onPickRandom}>Pick One<br />For Me</SignButton>
        <SignButton kind="search" onClick={onOpenSearch}>Search<br />The Stacks</SignButton>

        <Turntable playing={playing} nowPlaying={nowPlaying} bubbles={lyricBubbles} onToggle={onToggle} />

        <div className="reid-stage">
          <ReidRig mode={reidMode} />
        </div>
        <div className="counter-occluder" />

        <div className="cat-stage">
          <CatRig state={catState} onPet={onPetCat} />
          {purr && <span className="cat-purr-visible">prrrr ♥</span>}
        </div>

        <ArtifactHotspots onHover={onHover} onLeave={onLeave} />

        {welcome && !nowPlaying && (
          <button className="welcome-bubble" type="button" onClick={onDismissWelcome}>
            Welcome in. Pull a record off the shelf, or ask me to find one in the stacks.
          </button>
        )}

        {nowPlaying && (
          <div className="now-playing">
            <strong>{nowPlaying.title}</strong>
            <span> · The Handmades · {playing ? "now spinning" : "paused"}</span>
          </div>
        )}

        <Tooltip info={tooltip} />

        <button className="mute-button" type="button" onClick={onToggleMute} aria-label={muted ? "Unmute audio" : "Mute audio"}>
          {muted ? "🔇" : "🔊"}
        </button>

        {handed && <CrateModal idea={handed} total={totalIdeas} onDismiss={onDismissHanded} />}
        {searchOpen && (
          <SearchModal
            value={searchVal}
            onChange={onChangeSearch}
            onSearch={onRunSearch}
            onDismiss={onDismissSearch}
          />
        )}
      </div>
    </main>
  );
}
