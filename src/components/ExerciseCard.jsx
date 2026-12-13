import React from "react";
import { EXERCISES } from "../data/library/exercises";
import { demoSearchUrl } from "../lib/format";
import Illustration from "./Illustration";
import "./ExerciseCard.css";

/** One numbered exercise: where to go, drawing, sets, steps, cues and a demo link. */
export default function ExerciseCard({ id, number, sets }) {
  const e = EXERCISES[id];
  return (
    <div className="ex">
      <div className="exh">
        <span className="num">{number}</span>
        <div><div className="nm">{e.name}</div><div className="mc">{`→ ${e.machine}`}</div></div>
      </div>
      <Illustration id={e.icon} />
      <div>
        <span className="sr">{sets || e.sets}</span><span className="tag g">{e.muscle}</span>
        <ol className="st">{e.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
        <p className="cue"><b>Feel it in:</b>{" " + e.feel}<br /><i>Don't:</i>{" " + e.mistake}</p>
        <a className="watch" href={demoSearchUrl(e.name)} target="_blank" rel="noopener">▶ Watch a 1-min demo</a>
      </div>
    </div>
  );
}
