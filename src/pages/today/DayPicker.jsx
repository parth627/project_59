import React, { useState } from "react";
import { DAY_LABELS, addDays, dateKey, dayKeyOf, parseDateKey } from "../../lib/dates";

const OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

/** A full "YYYY-MM-DD" with a 4-digit year — not the partial years ("0002-…") a keyboard sends mid-typing. */
const isCompleteDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number(v.slice(0, 4)) >= 1000;

/**
 * Date field that only selects a day once the typed value is a complete date.
 * Shows the selected day again after every selection (`selectionId` changes), wherever it came from.
 */
function DateJump({ view, selectionId, min, max, onSelect }) {
  const [draft, setDraft] = useState(() => dateKey(view));
  const [syncedId, setSyncedId] = useState(selectionId);
  if (syncedId !== selectionId) {
    setSyncedId(selectionId);
    setDraft(dateKey(view));
  }
  return (
    <input
      type="date"
      value={draft}
      min={min}
      max={max}
      onChange={(e) => {
        const v = e.target.value;
        setDraft(v);
        if (isCompleteDate(v)) onSelect(parseDateKey(v));
      }}
    />
  );
}

/** The selected day ±3 days, a "back to today" button and a date jump. `selectionId` changes on every selection. */
export default function DayPicker({ view, selectionId, today, min, max, onSelect }) {
  const pick = (date) => { onSelect(date); window.scrollTo(0, 0); };
  return (
    <div className="pick">
      {OFFSETS.map((offset) => {
        const d = addDays(view, offset);
        return (
          <button key={offset} className={offset === 0 ? "on" : undefined} onClick={() => pick(d)}>
            {`${DAY_LABELS[dayKeyOf(d)]} ${d.getDate()}`}
          </button>
        );
      })}
      <button onClick={() => pick(today)}>↺ Today</button>
      <DateJump view={view} selectionId={selectionId} min={min} max={max} onSelect={onSelect} />
    </div>
  );
}
