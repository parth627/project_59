import React from "react";
import { ASANAS } from "../../data/library/yoga";
import { demoSearchUrl } from "../../lib/format";
import Illustration from "../../components/Illustration";
import "../../components/ExerciseCard.css";

/** The day's single yoga asana: 2–5 minutes, after the session or before bed. */
export default function AsanaCard({ id }) {
  const a = ASANAS[id];
  if (!a) return null;
  return (
    <div className="card">
      <h3>🧘 Asana of the day</h3>
      <p className="mut small">{`One pose, 2–5 minutes — after today's session or before bed. ${a.why}`}</p>
      <div className="ex">
        <div className="exh">
          <div><div className="nm">{`${a.name} · ${a.english}`}</div><div className="mc">{`→ ${a.where}`}</div></div>
        </div>
        <Illustration id={a.icon} />
        <div>
          <span className="sr">{a.hold}</span><span className="tag g">{a.targets}</span>
          <ol className="st">{a.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
          <p className="cue"><b>Feel it in:</b>{" " + a.feel}<br /><i>Don't:</i>{" " + a.mistake}</p>
          <a className="watch" href={demoSearchUrl(`${a.name} ${a.english}`)} target="_blank" rel="noopener">▶ Watch a 1-min demo</a>
        </div>
      </div>
    </div>
  );
}
