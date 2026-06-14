export function RecordSleeve({ record, index = 0, active = false, compact = false, onClick, onHover, onLeave }) {
  const title = record.shortTitle || record.title;
  return (
    <button
      className={`record-sleeve ${compact ? "is-compact" : ""} ${active ? "is-active" : ""}`}
      style={{ "--record-accent": record.accent || "#F4862B", "--i": index }}
      onClick={onClick}
      onMouseEnter={onHover}
      onFocus={onHover}
      onMouseLeave={onLeave}
      onBlur={onLeave}
      aria-label={`Play ${record.title}`}
      type="button"
    >
      <span className="sleeve-glass" />
      <span className="sleeve-sunburst" />
      <span className="sleeve-ring" />
      <span className="sleeve-title">{title}</span>
      <span className="sleeve-artist">{record.artist || "The Handmades"}</span>
    </button>
  );
}

export function BlankSleeve({ title, tags = [] }) {
  return (
    <div className="blank-sleeve" aria-hidden="true">
      <span className="sleeve-sunburst" />
      <span className="sleeve-ring" />
      <span className="blank-sleeve-title">{title}</span>
      {tags?.length ? <span className="blank-sleeve-tags">{tags.slice(0, 3).join(" · ")}</span> : null}
    </div>
  );
}
