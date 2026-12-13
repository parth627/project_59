import React from "react";

/** "Done" card for a run recorded in src/data/logs. */
export default function LoggedRun({ entry }) {
  if (!entry) return null;
  return (
    <div className="done">
      <div className="dh">{`🏅 Done · ${entry.title}`}</div>
      {entry.stats.map(([label, value], i) => <div className="dr" key={i}><span>{label}</span><b>{value}</b></div>)}
      <p className="small">{entry.note}</p>
    </div>
  );
}
