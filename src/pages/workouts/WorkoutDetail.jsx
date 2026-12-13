import React from "react";
import { SESSIONS } from "../../data/library/sessions";
import Illustration from "../../components/Illustration";
import SessionBody from "../../components/SessionBody";

export default function WorkoutDetail({ id, onBack }) {
  const s = SESSIONS[id];
  return (
    <>
      <a className="back" onClick={onBack}>← All workouts</a>
      <h1>{`${s.emoji} ${s.title}`}</h1>
      <p className="mut">{s.sub}</p>
      {s.run && <Illustration id={s.icon} className="sk-hero" />}
      <SessionBody id={id} />
    </>
  );
}
