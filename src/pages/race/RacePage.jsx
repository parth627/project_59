import React from "react";
import { Timeline, TimelineItem } from "../../components/Timeline";
import Splits from "./Splits";
import Checklist from "./Checklist";
import "./race.css";

/** Target seconds per km, km 1 → 10 (negative split). */
const RACE_1_SPLITS = [360, 360, 352, 352, 352, 352, 352, 345, 345, 345]; // Vadodara · 58:30
const RACE_2_SPLITS = [336, 336, 330, 330, 330, 330, 330, 322, 322, 322]; // Ahmedabad · 55:00

/** Items are saved by position — append new ones at the end so existing ticks stay on the right line. */
const NIGHT_BEFORE_CHECKLIST = [
  "Bib + safety pins on the shirt",
  "Shoes (the broken-in pair), socks you've run long in",
  "Dates, banana, water bottle",
  "Strava / watch charged; know the route",
  "Dinner: khichdi/dal-rice by 8 PM. No experiments.",
  "Alarm set. Lights out by 10.",
  "Read your \"why\". Run the tape one last time.",
];

/** Race-day pacing, morning timeline and checklist. */
export default function RacePage() {
  return (
    <>
      <h1>Race day</h1>
      <div className="card">
        <h2>Race 1 · Vadodara · Sun 7 Feb</h2>
        <p className="hand">Goal: 58:30 → any "5" in the tens digit</p>
        <p className="small mut">Negative split: start slower than goal pace, finish faster. Cumulative time at each km:</p>
        <Splits kmSeconds={RACE_1_SPLITS} />
        <p className="small"><b>Km 1–2 at 6:00</b> (feels too easy — correct) · <b>Km 3–7 at 5:52</b> · <b>Km 8–10 at 5:45</b>. Treadmill equivalents: 10 → 10.2 → 10.4 km/h. You will have practised each of these speeds dozens of times.</p>
      </div>
      <div className="card">
        <h2>Race 2 · Ahmedabad · Mon 22 Feb</h2>
        <p className="hand">Goal: 55:00 — if Vadodara goes under 59</p>
        <Splits kmSeconds={RACE_2_SPLITS} />
        <p className="small"><b>Km 1–2 at 5:36</b> · <b>Km 3–7 at 5:30</b> · <b>Km 8–10 at 5:22</b>. Treadmill: 10.7 → 10.9 → 11.2 km/h. If Vadodara is 59–61, go for 57:30 here instead (5:45/km) and bank the win.</p>
      </div>
      <div className="card">
        <h2>Race morning timeline (6:00 start assumed — adjust)</h2>
        <Timeline>
          <TimelineItem time="-3h" title="Wake">Warm water. Toilet. No amla today (no new acid).</TimelineItem>
          <TimelineItem time="-2h" title="Eat">2 dates + 1 banana + a small bowl of poha or 2 plain toast with jam. Rehearsed on Sunday long runs — nothing new.</TimelineItem>
          <TimelineItem time="-1h" title="Reach">Bib pinned the night before. Sip 300 ml water. Toilet again.</TimelineItem>
          <TimelineItem time="-20m" title="Warm up">5 min easy jog, leg swings, 3 × 20 s strides at race pace. Then stand still, breathe 4–6.</TimelineItem>
          <TimelineItem time="0" title="Start">Start in the middle of the pack, not the front. First km: patience.</TimelineItem>
          <TimelineItem time="+5k" title="Halfway">Water station: sip, don't gulp. Date if you want it.</TimelineItem>
          <TimelineItem time="Finish">Walk 10 min. Water. Within 45 min: milk + banana + poha/khichdi. Then rest. Then message me the time.</TimelineItem>
        </Timeline>
      </div>
      <div className="card chk">
        <h2>Night-before checklist</h2>
        <Checklist items={NIGHT_BEFORE_CHECKLIST} />
      </div>
      <div className="card">
        <h2>Race week rules</h2>
        <ul><li>Volume drops ~40%, intensity stays short and sharp (see Plan). You will feel restless and doubt the taper. That restlessness <i>is</i> the fitness arriving.</li><li>Last 3 days: slightly more rice/poha/banana/dates, slightly less raw salad and heavy dal. Hydrate.</li><li>Sleep is king Thursday and Friday night; Saturday night nerves don't matter.</li><li>Between the races (Feb 8–21): 3 easy days, one normal week, then a 5-day taper. Feb 22 is where 55 happens.</li></ul>
      </div>
    </>
  );
}
