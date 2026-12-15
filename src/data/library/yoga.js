// Yoga library — one short asana per day, chosen for a runner whose back tires before the legs do.
// Y(name, english, icon, hold, targets, why, steps[], feel, mistake, where?)
//   icon: key in ./illustrations.js · hold: how long / how many rounds
const Y = (name, english, icon, hold, targets, why, steps, feel, mistake, where = "Mat or a towel on the floor") => ({ name, english, icon, hold, targets, why, steps, feel, mistake, where });

export const ASANAS = {
setu: Y("Setu Bandhasana", "Bridge pose", "hipthrust", "3 × 30 s hold", "Glutes · lower back · hip flexors",
  "Strong glutes take the load off the lower back on every stride. It also opens the front of the hips that running and sitting tighten.",
  ["Lie on your back, knees bent, feet flat and hip-width, heels close enough to touch with your fingertips.","Press into the heels and lift the hips until knees, hips and shoulders make one line.","Squeeze the glutes to hold the hips up — not the lower back. Arms flat on the floor beside you.","Breathe slowly for 30 s, lower one vertebra at a time, rest 15 s. Three holds."],
  "Glutes and the back of the thighs; a gentle stretch across the front of the hips.","Pushing the hips higher than a straight line — that arches and pinches the lower back."),
catcow: Y("Marjaryasana–Bitilasana", "Cat–cow", "catcow", "10 slow rounds", "Whole spine · back muscles",
  "The fastest way to loosen a back that has been holding you up through a run. Moves every segment of the spine gently, no load.",
  ["On hands and knees: hands under shoulders, knees under hips, back flat.","Breathe in — let the belly drop, chest forward, look slightly up (cow).","Breathe out — round the back up toward the ceiling, chin to chest, belly pulled in (cat).","One breath in, one breath out = one round. Slow — about 6 seconds a round. Ten rounds."],
  "A wave of movement through the whole back, from the neck to the tailbone.","Rushing it, or forcing the arch so far that the lower back pinches."),
cobra: Y("Bhujangasana", "Cobra pose (low)", "cobra", "5 × 15 s", "Lower & upper back · chest",
  "Running hunched — and leaning on the treadmill rail — pulls you forward. Cobra strengthens the back muscles that hold you tall and opens the chest for breathing.",
  ["Lie face down, legs straight and together, tops of the feet on the floor.","Hands flat under the shoulders, elbows tucked in to your sides.","Breathe in and lift the chest using your BACK muscles; the hands only help. Hips and thighs stay on the floor.","Shoulders down away from the ears, look at the floor a little ahead. Hold 15 s, lower, rest. Five times."],
  "The muscles along both sides of your spine working; a stretch across the chest and belly.","Straightening the arms to push higher — stay low. If the lower back pinches, come down to your forearms (sphinx)."),
lowlunge: Y("Anjaneyasana", "Low lunge", "stretch", "45 s each side", "Hip flexors · quads",
  "Tight hip flexors from running (and sitting) tilt the pelvis and drag the lower back into an arch. This is the single best stretch to undo it.",
  ["Kneel, then step the right foot forward so the right knee is above the ankle. Back knee on a folded towel.","Tuck the tailbone slightly under and squeeze the back-leg glute.","Shift the hips gently forward until you feel the stretch at the front of the back hip. Raise both arms overhead.","Breathe slowly for 45 s, then switch sides."],
  "Front of the hip and thigh of the BACK leg.","Arching the lower back to go deeper — keep the tailbone tucked and the ribs down."),
reclined: Y("Supta Padangusthasana", "Reclined big-toe pose (with a strap)", "reclined", "45 s each leg", "Hamstrings · calves",
  "Loose hamstrings let the pelvis sit level, which takes strain off the lower back. Lying flat keeps the back fully supported while you stretch.",
  ["Lie on your back, both legs straight. Loop a strap, towel or belt around the ball of the right foot.","Holding the strap in both hands, raise the right leg toward the ceiling. Keep a small bend in the knee if needed.","The left leg stays long on the floor; the lower back stays flat. Shoulders relaxed on the floor.","Breathe slowly for 45 s, easing the leg a little closer on each out-breath. Switch legs."],
  "Back of the raised thigh and calf.","Pulling so hard the hips lift or the bottom leg bends — gentle tension only.", "Mat, plus a strap, towel or belt"),
child: Y("Balasana", "Child's pose", "child", "1–2 min", "Lower back · hips · shoulders",
  "A complete rest for the lower back: it gently lengthens the spine and calms the breathing.",
  ["Kneel, big toes touching, knees hip-width or a little wider.","Sit the hips back toward the heels and fold forward over the thighs.","Rest the forehead on the floor (or a cushion) and stretch the arms forward, palms down.","Breathe slowly into the back of the ribs. Stay 1–2 minutes."],
  "A soft stretch along the lower back and hips; the shoulders letting go.","Forcing the hips down to the heels — put a cushion between them instead.", "Mat, cushion if the knees or hips need it"),
legsupwall: Y("Viparita Karani", "Legs up the wall", "legsupwall", "5 min", "Recovery · legs · lower back",
  "Lets tired legs drain, settles the heart rate and releases the lower back. The best 5 minutes of recovery after a long run or a race.",
  ["Sit sideways with one hip touching the wall.","Swing the legs up the wall as you lie back. Hips close to the wall — a few cm away is fine.","Arms relaxed by your sides, palms up. Legs straight but not locked.","Close your eyes and breathe slowly for 5 minutes. Roll onto your side to come out."],
  "Legs feeling light; the lower back resting flat on the floor.","Doing it straight after eating, or straining to keep the hips pressed against the wall.", "A clear wall, mat or folded blanket under the hips"),
};

/** Asana of the day by weekday. The texts are session-neutral: taper weeks move gym days around. */
export const ASANA_WEEK = {
  mon: "setu",       // glutes on, hips open
  tue: "catcow",     // free the spine after intervals
  wed: "cobra",      // strengthen the back that holds you tall
  thu: "lowlunge",   // hip flexors
  fri: "reclined",   // hamstrings, back supported
  sat: "child",      // lower-back rest
  sun: "legsupwall", // recovery after the long run / race
};
