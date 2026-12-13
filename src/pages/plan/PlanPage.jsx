import React, { Fragment } from "react";
import { ACTIVE_PROGRAM } from "../../data/programs";
import { planFor } from "../../lib/plan";
import { useToday } from "../../app/TodayContext";
import WeekCard from "./WeekCard";
import "./plan.css";

/** The whole training block as week cards, grouped under phase headings; the current week is highlighted. */
export default function PlanPage({ openWorkout }) {
  const today = useToday();
  const current = planFor(today);
  const weeks = ACTIVE_PROGRAM.plan;
  return (
    <>
      <h1>10 weeks to sub-59</h1>
      <p className="mut">Build → absorb → build → sharpen → race. Volume climbs ~10–12% a week with one easier "absorb" week. Treadmill always at <b>1% incline</b>.</p>
      <div className="card small"><b>Speed ↔ pace cheat sheet:</b> 9 km/h = 6:40 · 9.5 = 6:19 · 10 = 6:00 · <span className="acc">10.2 = 5:53 (sub-59 pace)</span> · 10.5 = 5:43 · <span className="acc">10.9 = 5:30 (55 pace)</span> · 11 = 5:27 · 11.5 = 5:13 · 12 = 5:00 · 13 = 4:37</div>
      {weeks.map((week, i) => (
        <Fragment key={week.start}>
          {(i === 0 || weeks[i - 1].phase !== week.phase) && <div className="phase">{week.phase}</div>}
          <WeekCard week={week} isCurrent={!!current && current.i === i} today={today} openWorkout={openWorkout} />
        </Fragment>
      ))}
    </>
  );
}
