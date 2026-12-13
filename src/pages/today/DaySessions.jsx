import React from "react";
import { SESSIONS } from "../../data/library/sessions";
import { EXERCISES } from "../../data/library/exercises";
import SessionPanel from "./SessionPanel";

/** A planned day's sessions in order: run, then gym, then the home circuit. */
export default function DaySessions({ day }) {
  return (
    <div className="tday">
      {day.run && <SessionPanel id={day.run} subtitle={day.t || SESSIONS[day.run].sub} icon={SESSIONS[day.run].icon} rx={day.t} />}
      {day.gym && <SessionPanel id={day.gym} subtitle={SESSIONS[day.gym].sub} icon={EXERCISES[SESSIONS[day.gym].ex[0]].icon} />}
      {day.home && <SessionPanel id="home" subtitle={SESSIONS.home.sub} icon="airsquat" />}
    </div>
  );
}
