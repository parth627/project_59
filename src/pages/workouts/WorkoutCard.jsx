import React from "react";
import { SESSIONS } from "../../data/library/sessions";

export default function WorkoutCard({ id, onOpen }) {
  const s = SESSIONS[id];
  return (
    <div className="wcard" onClick={() => onOpen(id)}>
      <div><span className="big">{s.emoji}</span><b>{s.title}</b></div>
      <div className="m">{s.sub.split("·")[0]}</div>
    </div>
  );
}
