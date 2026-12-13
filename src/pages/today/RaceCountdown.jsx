import React from "react";
import { daysUntil, parseDateKey } from "../../lib/dates";

export default function RaceCountdown({ races, today }) {
  return (
    <div className="count">
      {races.map((race) => (
        <div className="c" key={race.date}>
          <div className="n">{daysUntil(parseDateKey(race.date), today)}</div>
          <div className="small">days to <b>{race.name}</b><br /><span className="mut">{race.detail}</span></div>
        </div>
      ))}
    </div>
  );
}
