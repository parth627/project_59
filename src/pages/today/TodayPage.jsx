import React from "react";
import { APP } from "../../config";
import { ACTIVE_PROGRAM } from "../../data/programs";
import { LOG } from "../../data/logs";
import { SHORT_DATE, dateKey, dayKeyOf, formatDate, isSameDay } from "../../lib/dates";
import { dayPlan, quoteFor } from "../../lib/plan";
import { useToday } from "../../app/TodayContext";
import { focusLine, weekLine } from "./focus";
import { useDaySelection } from "./useDaySelection";
import RaceCountdown from "./RaceCountdown";
import DayPicker from "./DayPicker";
import LoggedRun from "./LoggedRun";
import DaySessions from "./DaySessions";
import FuelToday from "./FuelToday";
import AsanaCard from "./AsanaCard";
import "./today.css";

export default function TodayPage() {
  const today = useToday();
  const [view, selectDay, renderId] = useDaySelection(today);
  const dp = dayPlan(view);
  const day = dp && dp.day;

  return (
    <>
      <div className="top">
        <div className="brand">{APP.brand}</div>
        <div className="small mut">{formatDate(today, SHORT_DATE)}</div>
      </div>
      <RaceCountdown races={ACTIVE_PROGRAM.races} today={today} />
      <div className="hero">
        <DayPicker
          view={view}
          selectionId={renderId}
          today={today}
          min={ACTIVE_PROGRAM.calendar.min}
          max={ACTIVE_PROGRAM.calendar.max}
          onSelect={selectDay}
        />
        <div className="date">{weekLine(dp, formatDate(view, { weekday: "long" }))}</div>
        <h1>{isSameDay(view, today) ? "Today" : formatDate(view, SHORT_DATE)}</h1>
        <p className="mut">{focusLine(dp, ACTIVE_PROGRAM.preStartMessage)}</p>
        <LoggedRun entry={LOG[dateKey(view)]} />
        {day && <DaySessions key={renderId} day={day} />}
      </div>
      {day && <AsanaCard id={ACTIVE_PROGRAM.asanaByDay[dayKeyOf(view)]} />}
      <div className="quote">{quoteFor(today)}</div>
      <FuelToday day={day} />
      <div className="card">
        <h3>The three rules that decide this race</h3>
        <p><b>1. Easy days stay easy.</b> If you can't speak a full sentence, slow down. This is where endurance is built.</p>
        <p><b>2. Hard days are hard.</b> Tuesday and Thursday you go to the edge, on purpose.</p>
        <p><b>3. Sunday is sacred.</b> The long run outdoors is the single most important session of the week.</p>
      </div>
    </>
  );
}
