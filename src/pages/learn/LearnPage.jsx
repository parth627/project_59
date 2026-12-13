import React from "react";
import "./learn.css";

/** Gym basics for a beginner: machine → muscle map and short how-to answers. */
export default function LearnPage() {
  return (
    <>
      <h1>Learn</h1>
      <p className="mut">Everything a two-week-old gym member should know, and nothing he doesn't.</p>

      <div className="card">
        <h2>Machine → muscle map</h2>
        <div className="mm">
          <div><b>Leg press</b><span>Quads, glutes — your running engine</span></div>
          <div><b>Leg extension</b><span>Quads only (isolation; fine, not essential)</span></div>
          <div><b>Leg curl</b><span>Hamstrings — protects knees, powers the push-off</span></div>
          <div><b>Calf raise / Smith</b><span>Calves — absorb every stride; weak calves = shin pain</span></div>
          <div><b>Hip thrust / glute bridge</b><span>Glutes — the muscle most new runners forget</span></div>
          <div><b>Lat pulldown</b><span>Lats, upper back — posture, arm drive</span></div>
          <div><b>Seated cable row</b><span>Mid back, rear shoulders — keeps you upright at km 8</span></div>
          <div><b>Face pull (cable)</b><span>Rear delts, rotator cuff — shoulder health</span></div>
          <div><b>Chest press machine</b><span>Chest, triceps</span></div>
          <div><b>Pec fly machine</b><span>Chest isolation — skip; push-ups do more for you</span></div>
          <div><b>Shoulder press</b><span>Shoulders, triceps</span></div>
          <div><b>Cable pushdown</b><span>Triceps</span></div>
          <div><b>Treadmill</b><span>Heart, lungs, legs — set 1% incline, always</span></div>
          <div><b>Spin bike</b><span>Cardio with zero impact — use for warm-up or on sore days</span></div>
          <div><b>Cable high row / rear pulldown</b><span>Same back muscles from a different angle — redundant with the two above</span></div>
        </div>
      </div>

      <div className="acc-list">
        <details open><summary>How heavy? (the one question every beginner asks)</summary>
          <p>Pick a weight where the last 2 reps of the set are hard but your form doesn't change. If you finish 12 reps and could do 5 more, add 2.5–5 kg next set. If you can't finish 10 with good form, drop weight. Write nothing down — your body remembers. Small weekly increases beat big jumps.</p>
          <p><b>Your goal is a strong, light, durable runner — not size.</b> So: moderate weight, 10–15 reps, controlled, 60–75 s rest. No grinding, no ego sets.</p>
        </details>
        <details><summary>Breathing and tempo</summary><p>Exhale on the effort (pushing/pulling), inhale on the way back. 2 seconds down, 1 second up. Never hold your breath.</p></details>
        <details><summary>Warm-up and cool-down</summary><p>Your run <i>is</i> the warm-up for your lifts — that's why running goes first. Before the run: 2 min walk, then 20 leg swings each side, 10 bodyweight squats, 10 lunges. After everything: 5 min walk + calf stretch, quad stretch, hip flexor stretch, 30 s each side.</p></details>
        <details><summary>Treadmill vs road (your physics was right)</summary><p>At 0% the moving belt does part of the work and there is no air resistance — treadmill running is slightly easier than road at the same speed. <b>1% incline</b> is the standard correction. Road also loads your calves, ankles and knees more. That's why Sunday long runs are outdoors: your legs must meet the road before Vadodara does.</p></details>
        <details><summary>Running form — 5 cues</summary><ul><li><b>Short, quick steps.</b> Aim for ~170–180 steps per minute. Count your right foot for 30 s: 42–45 is on target. Quick steps = less impact.</li><li><b>Land under your body</b>, not out in front (that's braking).</li><li><b>Tall posture</b>, slight lean from the ankles, eyes 20 m ahead.</li><li><b>Shoulders down, hands loose</b> — like holding a chip without breaking it.</li><li><b>Breathe in a rhythm:</b> 3 steps in, 2 steps out on easy runs; 2–2 on hard runs.</li></ul></details>
        <details><summary>The talk test (your heart-rate monitor, free)</summary><p><b>Easy:</b> full sentences. <b>Tempo:</b> a few words at a time. <b>Intervals:</b> no talking. 80% of your weekly running must pass the "full sentences" test. That is the single most common mistake runners make — and the one your 2 weeks of daily 10 km/h was making.</p></details>
        <details><summary>Calisthenics — what it is and how we use it</summary><p>Calisthenics = strength training using your own bodyweight (push-ups, squats, lunges, planks, pull-ups, bridges). For a runner it is ideal: it builds the exact muscles running uses, trains balance on one leg (which is what running is — a series of one-leg hops), needs zero equipment, and doesn't make you heavy. It cannot replace running volume for a 10K, but it replaces most of the machine work. In this plan: Saturday is a full calisthenics session at home, and every gym day has calisthenic core work. Progressions (harder as you get stronger): squat → split squat → single-leg squat to a chair; push-up on knees → full → feet elevated; plank 30 s → 60 s → with leg lifts.</p></details>
        <details><summary>Warning signs — stop and rest when</summary><ul><li>Sharp pain in the shin bone (not muscle soreness) → 2 days off running, ice, calf work. Shin splints come from doing too much too soon.</li><li>Pain that changes your running form.</li><li>Resting heart rate on waking 8+ beats higher than normal for 2 days → you are under-recovered. Make that day easy.</li><li>Knee pain on stairs — swap the next run for the spin bike and tell me.</li></ul><p>Muscle soreness 1–2 days after a session is normal and good. Joint or bone pain is not.</p></details>
        <details><summary>Gym etiquette (so your trainer leaves you alone)</summary><ul><li>Re-rack weights, wipe the bench, don't sit on a machine between sets scrolling.</li><li>Ask "how many sets left?" instead of hovering.</li><li>If the trainer offers a plan, say: "Thanks — I'm on a running program for a 10K in Feb, I'll shout if I need a spot." Polite, final.</li></ul></details>
        <details><summary>Shoes and kit</summary><p>If your running shoes are more than ~600 km old, or you don't own real running shoes, this is the one thing worth spending on before January. Wear them on Sunday runs and race day only after 3–4 runs to break them in. Never debut anything on race day.</p></details>
      </div>
    </>
  );
}
