import React from "react";
import { SESSIONS } from "../data/library/sessions";
import { planFor } from "../lib/plan";
import { useToday } from "../app/TodayContext";
import ExerciseCard from "./ExerciseCard";
import "./SessionBody.css";

/** Highlighted prescription card, e.g. "6 rounds · 2 min @ 11 → 1 min walk @ 5". */
function Prescription({ tag, text, footnote }) {
  return (
    <div className="card rx">
      <span className="tag o">{tag}</span>
      <div className="hand">{text}</div>
      {footnote && <div className="small mut">{footnote}</div>}
    </div>
  );
}

/** This week's prescription for a run type, taken from the plan (first matching day of the current week). */
function ThisWeekPrescription({ runId }) {
  const current = planFor(useToday());
  const day = current && Object.values(current.w.d).find((d) => d.run === runId && d.t);
  return day ? <Prescription tag="This week" text={day.t} footnote={current.w.label} /> : null;
}

function RunBody({ id, session, rx }) {
  return (
    <>
      {rx ? <Prescription tag="Prescription" text={rx} /> : <ThisWeekPrescription runId={id} />}
      <div className="steps">
        {/* Steps are our own static copy and may contain <b> emphasis. */}
        {session.how.map((step, i) => <div key={i} dangerouslySetInnerHTML={{ __html: step }} />)}
      </div>
    </>
  );
}

function StrengthBody({ session }) {
  return (
    <>
      <div className="steps"><div><b>Warm-up:</b>{" " + session.warm}</div></div>
      {session.circuit && (
        <p className="small acc"><b>{`Circuit = one round is all ${session.ex.length} exercises done once each, back to back (no rest between them). Then rest 90 s. Do 3 rounds. So plank is 40 s × 3 rounds = 2 minutes of plank in total, spread across the session.`}</b></p>
      )}
      {session.ex.map((key, i) => <ExerciseCard key={key + "-" + i} id={key} number={i + 1} sets={session.rx && session.rx[key]} />)}
      <div className="steps"><div><b>Finish:</b>{" " + session.cool}</div></div>
    </>
  );
}

/**
 * Everything below a session's title: why it matters, then the run steps or the exercise cards.
 * `rx` (runs only) overrides the prescription; without it, this week's prescription from the plan is shown.
 */
export default function SessionBody({ id, rx }) {
  const session = SESSIONS[id];
  return (
    <>
      <div className="card session-why"><b>Why this matters</b><p className="small">{session.why}</p></div>
      {session.run ? <RunBody id={id} session={session} rx={rx} /> : <StrengthBody session={session} />}
    </>
  );
}
