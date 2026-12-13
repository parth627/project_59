import React from "react";
import { SESSIONS } from "../../data/library/sessions";
import Illustration from "../../components/Illustration";
import SessionBody from "../../components/SessionBody";

/** Collapsible session on Today: drawing + title in the summary, full session inside (open by default). */
export default function SessionPanel({ id, subtitle, icon, rx }) {
  const s = SESSIONS[id];
  return (
    <details open>
      <summary>
        <Illustration id={icon} />
        <div><div className="t">{`${s.emoji} ${s.title}`}</div><div className="d">{subtitle}</div></div>
      </summary>
      <SessionBody id={id} rx={rx} />
    </details>
  );
}
