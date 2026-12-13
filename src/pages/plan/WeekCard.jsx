import React, { Fragment } from "react";
import { SESSIONS } from "../../data/library/sessions";
import { DAY_LABELS, addDays, dayKeyOf, isSameDay, mondayOf, parseDateKey } from "../../lib/dates";
import { isKeyRun } from "../../lib/plan";
import { gymLabel, runLabel } from "./labels";

/** Order of the key-session summary under each week. */
const SUMMARY_DAYS = ["tue", "thu", "sun", "mon", "sat"];
const SUMMARY_SEPARATOR = "  ·  ";

/** One calendar cell; each session links to its detail on the Workouts page. */
function DayCell({ date, entry, today, openWorkout }) {
  const dn = dayKeyOf(date);
  const classes = [entry && entry.race && "race", isSameDay(date, today) && "td"].filter(Boolean).join(" ");
  const sessions = [];
  if (entry) {
    if (entry.run) sessions.push(<span key="run" className="r" onClick={() => openWorkout(entry.run)}>{`${SESSIONS[entry.run].emoji} ${runLabel(entry)}`}</span>);
    if (entry.gym) sessions.push(<span key="gym" onClick={() => openWorkout(entry.gym)}>{`${SESSIONS[entry.gym].emoji} ${gymLabel(entry.gym)}`}</span>);
    if (entry.home) sessions.push(<span key="home" onClick={() => openWorkout("home")}>🏠 Calisthenics</span>);
  }
  return (
    <div className={classes || undefined}>
      <b>{`${DAY_LABELS[dn]} ${date.getDate()}`}</b>
      {entry ? sessions.map((s, i) => <Fragment key={i}>{i > 0 && <br />}{s}</Fragment>) : "–"}
    </div>
  );
}

export default function WeekCard({ week, isCurrent, today, openWorkout }) {
  const monday = mondayOf(parseDateKey(week.start));
  const summary = SUMMARY_DAYS.filter((k) => week.d[k] && week.d[k].t && isKeyRun(week.d[k].run));
  return (
    <div className={isCurrent ? "wk now" : "wk"}>
      <h3><span>{week.label}</span><span className="km">{week.km}</span></h3>
      <div className="dl">
        {[0, 1, 2, 3, 4, 5, 6].map((offset) => {
          const date = addDays(monday, offset);
          return <DayCell key={offset} date={date} entry={week.d[dayKeyOf(date)]} today={today} openWorkout={openWorkout} />;
        })}
      </div>
      {summary.length > 0 && (
        <div className="small keys">
          {summary.map((k, i) => (
            <Fragment key={k}><b>{DAY_LABELS[k]}</b>{" " + week.d[k].t + (i < summary.length - 1 ? SUMMARY_SEPARATOR : "")}</Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
