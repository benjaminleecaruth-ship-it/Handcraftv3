import { BlankSleeve } from "./RecordSleeve.jsx";

export function CrateModal({ idea, total, onDismiss }) {
  if (!idea) return null;
  const tags = idea.m || [];

  return (
    <div className="modal-backdrop" onMouseDown={onDismiss} role="presentation">
      <section className="crate-card" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="crate-title">
        <BlankSleeve title="unmade record" tags={tags} />
        <p className="crate-kicker">Reid found this in the crates</p>
        <h2 id="crate-title">{idea.t}</h2>
        <div className="crate-tags">
          {tags.slice(0, 6).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <p className="crate-note">an unmade record · one of {total} in the stacks</p>
        <button className="soft-button" type="button" onClick={onDismiss}>put it back</button>
      </section>
    </div>
  );
}

export function SearchModal({ value, onChange, onSearch, onDismiss }) {
  const quick = ["chill", "hype", "sad", "gritty", "gospel", "funny", "night", "sincere"];

  return (
    <div className="modal-backdrop" onMouseDown={onDismiss} role="presentation">
      <section className="search-panel" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="search-title">
        <p className="panel-kicker">Search the Stacks</p>
        <h2 id="search-title">What music are you feeling?</h2>
        <input
          autoFocus
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSearch();
            if (event.key === "Escape") onDismiss();
          }}
          placeholder="dusty · triumphant · 3am · gospel · gritty..."
        />
        <div className="quick-moods">
          {quick.map((mood) => (
            <button key={mood} type="button" onClick={() => onChange(mood)}>
              {mood}
            </button>
          ))}
        </div>
        <button className="primary-button" type="button" onClick={onSearch}>Ask Reid</button>
      </section>
    </div>
  );
}

export function Tooltip({ info }) {
  if (!info) return null;
  return (
    <aside className="scene-tooltip" role="status">
      <strong>{info.title}</strong>
      {info.copy || info.blurb ? <span>{info.copy || info.blurb}</span> : null}
    </aside>
  );
}
