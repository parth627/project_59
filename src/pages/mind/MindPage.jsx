import React from "react";
import WhyNote from "./WhyNote";
import "./mind.css";

/** Mental training: your why, visualisation, race script and routines. */
export default function MindPage() {
  return (
    <>
      <h1>Mind</h1>
      <p className="mut">A strong mind doesn't come from a quote. It comes from rehearsal — the same way Phelps rehearsed. You run the race in your head so many times that on the day, nothing is new.</p>

      <WhyNote />

      <div className="card">
        <h2>The nightly tape (3 minutes, in bed)</h2>
        <p>Phelps' coach had him "watch the videotape" every night: the perfect race, start to finish, in detail — and also the race where things go wrong, and how he responds. Do yours:</p>
        <ul>
          <li>Alarm goes at 4:30 in Vadodara. You eat the dates and banana. Pin the bib. Start line, cold air, crowd.</li>
          <li>Km 1 — you hold back. Everyone sprints past. You let them.</li>
          <li>Km 5 — you check the watch: 29:30. On target. Breathing in rhythm.</li>
          <li>Km 7 — it hurts. You expected it. You count steps to 100, then again.</li>
          <li>Km 9 — you lift. You pass the people who sprinted at km 1.</li>
          <li>The clock reads 58:xx. See the digits.</li>
          <li>Now the bad version: your shoe lace opens at km 3. Stomach cramp at km 6. You slow, breathe, continue. Rehearse the recovery, not just the win.</li>
        </ul>
      </div>

      <div className="card">
        <h2>Race script — what to think, kilometre by kilometre</h2>
        <div className="kmrow"><b>0–2</b><span>"Patience." Slower than feels right. If it feels easy, it's correct.</span></div>
        <div className="kmrow"><b>3–4</b><span>"Settle." Find the rhythm. Shoulders down. Lock onto a runner your pace.</span></div>
        <div className="kmrow"><b>5</b><span>"Halfway, on plan." Check the split. Sip water. Eat a date if you carried one.</span></div>
        <div className="kmrow"><b>6–7</b><span>"This is the part I trained for." Discomfort ≠ danger. Count 100 steps. Repeat.</span></div>
        <div className="kmrow"><b>8</b><span>"Two km. That's Tuesday's interval. I've done this 50 times."</span></div>
        <div className="kmrow"><b>9</b><span>"Lift." Arms drive, steps quicker. Pass one person. Then one more.</span></div>
        <div className="kmrow"><b>10</b><span>"Everything." 400 m. Nothing left in the tank at the line.</span></div>
      </div>

      <div className="card">
        <h2>Pre-run ritual (your 7:15 meditation, aimed)</h2>
        <ol>
          <li>2 min: breathe 4 in, 6 out. Nothing else.</li>
          <li>1 min: see today's session done — the last interval, the last set.</li>
          <li>30 s: say the one job for today. Easy day: "Slow is the job." Hard day: "Hold the pace, no heroics early."</li>
          <li>Stand up. Go.</li>
        </ol>
      </div>

      <div className="card">
        <h2>Process over outcome</h2>
        <p>The Oakland A's didn't chase home runs; they chased getting on base, because that's what wins over a season. Your "on base" stats — the only things you control:</p>
        <ul><li>Did I run easy on easy days?</li><li>Did I do the Sunday long run?</li><li>Did I eat the recovery breakfast within 45 min?</li><li>Was I in bed by 11?</li></ul>
        <p>Four yeses a day, most days, for ten weeks — and sub-59 isn't a hope, it's arithmetic.</p>
      </div>

      <div className="card">
        <h2>Hard-day protocol</h2>
        <p>Some morning the alarm will go and everything in you will say no. That morning: don't negotiate about the workout. Negotiate only about <b>putting on your shoes and walking to the door</b>. Jobs said you can only connect the dots looking back — you won't see today's value today. Phelps swam on Christmas because the one day you skip is the day your competitor doesn't. Harvey says you have to jump to find out whether the parachute opens. You jumped two weeks ago. Keep your arms out.</p>
      </div>
    </>
  );
}
