import React from "react";
import { isKeyRun } from "../../lib/plan";

const PRE_RUN = " — 2 dates + 1 banana + water";

/** Today's fuelling reminders; adds extras on hard and long-run days. */
export default function FuelToday({ day }) {
  const hard = !!day && isKeyRun(day.run);
  const longRun = !!day && day.run === "long";
  // Text runs are kept as single strings: split DOM text nodes shift glyph positions by sub-pixels.
  return (
    <div className="card">
      <h3>Fuel today</h3>
      <p className="small">
        <b>6:40</b>
        {hard ? <>{PRE_RUN + " "}<b>+ 4 soaked almonds (hard day)</b>.</> : PRE_RUN + "."}
        <br />
        <b>9:05</b> — poha + sprouts + warm milk + nuts, within 45 min.<br />
        <b>16:30</b> — sattu / chana / sprouts.<br />
        {longRun && <><b>Carry 2 dates on the run.</b> </>}
        <a href="#fuel">Full plan →</a>
      </p>
    </div>
  );
}
