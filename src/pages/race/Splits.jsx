import React from "react";
import { cumulativeSplits, formatMinSec } from "../../lib/format";

/** Km-by-km pacing grid: cumulative time (big) and that km's split (small). */
export default function Splits({ kmSeconds }) {
  return (
    <div className="split">
      {cumulativeSplits(kmSeconds).map(({ km, split, elapsed }) => (
        <div key={km}><i>{"km " + km}</i><b>{formatMinSec(elapsed)}</b><i>{formatMinSec(split)}</i></div>
      ))}
    </div>
  );
}
