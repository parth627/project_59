import React from "react";
import { Timeline, TimelineItem } from "../../components/Timeline";
import "./fuel.css";

/** Daily nutrition plan: vegetarian, Ayurveda-leaning, built around the training day. */
export default function FuelPage() {
  return (
    <>
      <h1>Fuel</h1>
      <p className="mut">Pure vegetarian, no eggs, no curd, no buttermilk, no whey powder. Built around what you can buy or prep weekly, with Ayurvedic rhythm: warm, cooked, biggest meal at midday, light early dinner.</p>

      <div className="card">
        <h2>Your weekday, hour by hour</h2>
        <Timeline>
          <TimelineItem time="6:00" title="Wake · warm water">1 glass warm water. 1 fresh amla (or 1 tsp amla powder in warm water). Amla goes <b>here</b> — it is sour, and Ayurveda flags sour + milk together as <i>viruddha</i>; by 9:00 you are ~3 hours clear.</TimelineItem>
          <TimelineItem time="6:40" title="Pre-gym fuel (the fix for running empty)"><b>2 dates + 1 small banana + 250 ml water.</b> Light, warm-natured, quick carbs, nothing heavy in the stomach. On Tuesday/Thursday (hard days) add 4 soaked almonds. Running fasted at your weight and volume will cost you the second half of every workout.</TimelineItem>
          <TimelineItem time="7:15" title="Meditation · 7:30 session">Sip water between sets. On runs over 40 min, 2–3 sips every 10 min.</TimelineItem>
          <TimelineItem time="9:05" title="Recovery breakfast — the most important meal">Within 45 min of finishing. <b>Poha (1 big plate) + 1 cup sprouted moong mixed in or on the side + 250 ml warm milk with a pinch of turmeric + 6 almonds, 4 cashews.</b> That is ~25 g protein and the carbs your legs need. Rotate poha with upma, or besan chilla (prep batter the night before, 3 min on a tawa), or dalia.</TimelineItem>
          <TimelineItem time="11:30" title="Office snack">1 fruit (seasonal: orange, guava, papaya, pomegranate) + a handful of roasted peanuts or chana.</TimelineItem>
          <TimelineItem time="13:00" title="Lunch at the canteen — your biggest meal (Ayurveda: agni is strongest at noon)">Pick in this order: <b>dal or rajma/chole (ask for a second serving), 2–3 roti, rice, sabzi, salad, and paneer whenever the counter has it.</b> Add 1 tsp ghee on the dal/roti. Skip anything deep-fried and skip dessert. If the menu is weak, your sprouts box from home covers you.</TimelineItem>
          <TimelineItem time="16:30" title="The evening engine">Choose one: <b>sattu drink</b> (2 tbsp sattu + water + lemon + black salt + roasted jeera), or <b>boiled chana chaat</b> (1 cup chana, onion, tomato, lemon), or <b>sprouted moong + peanuts</b>. This snack is why you won't crash at 9 PM.</TimelineItem>
          <TimelineItem time="20:00" title="Dinner — light, warm, before 8:30"><b>Moong dal khichdi with ghee and veg</b>, or dal + 2 roti + sabzi, or vegetable soup + paneer bhurji (ordered or 5-min prep). Khichdi is the Ayurvedic recovery meal: easy to digest, protein + carbs, warm. Order it if you don't cook; most tiffins and apps have it.</TimelineItem>
          <TimelineItem time="22:00" title="Night">200 ml warm milk with turmeric + a pinch of nutmeg (helps sleep). No fruit with it. Lights out by 11.</TimelineItem>
        </Timeline>
      </div>

      <div className="card">
        <h2>Does the protein add up?</h2>
        <p className="small mut">Target for 59 kg at this training load: 85–95 g/day. Food only. Here is a normal day:</p>
        <table><tbody><tr><th>Food</th><th>Protein</th></tr>
        <tr><td>Milk, 450 ml across the day</td><td className="n">15 g</td></tr>
        <tr><td>Sprouted moong, 1 cup (breakfast)</td><td className="n">14 g</td></tr>
        <tr><td>Dal / rajma / chole at lunch, 2 servings</td><td className="n">15 g</td></tr>
        <tr><td>Roti ×3 + rice + poha</td><td className="n">14 g</td></tr>
        <tr><td>Paneer, 80–100 g (lunch or dinner)</td><td className="n">16 g</td></tr>
        <tr><td>Peanuts / chana / sattu snack</td><td className="n">12 g</td></tr>
        <tr><td>Almonds + cashews</td><td className="n">6 g</td></tr>
        <tr><td><b>Total</b></td><td className="n"><b>~92 g</b></td></tr></tbody></table>
        <p className="small fuel-note"><b>About the Amul High Protein Blueberry Shake:</b> I checked the label — it is 20 g of <i>whey</i> protein (milk-derived), 138 kcal, no sugar but sweetened with maltitol/stevia, artificial blueberry flavour. It is not a powder, but it is whey, and it is cold, processed and sweet — the opposite of the Ayurvedic ideal. Verdict: keep it as a <b>backup only</b> (the day the canteen fails, or after a long run when you can't get a meal within an hour). Never as a daily habit. A glass of milk + sprouts does the same job for half the money.</p>
      </div>

      <div className="two">
        <div className="yes"><h3>Lean on these</h3><ul>
          <li><b>Sprouted moong</b> — cheapest complete-ish protein you'll find; sprout 2 days ahead</li>
          <li><b>Chana, rajma, chole, all dals</b> — pair with rice/roti for complete amino acids</li>
          <li><b>Paneer, milk</b> — your main high-quality proteins</li>
          <li><b>Sattu</b> — roasted chana flour; 6 g protein per 2 tbsp, cooling, Ayurveda-approved</li>
          <li><b>Peanuts, almonds, til, cashews</b> — fats and iron (winter food)</li>
          <li><b>Dates, banana, jaggery</b> — pre-run fuel, natural sugar only</li>
          <li><b>Poha, rice, roti, khichdi, dalia</b> — carbs are not the enemy; they are the fuel</li>
          <li><b>Ghee (1–2 tsp/day), turmeric, ginger, jeera, hing</b> — digestion (agni) support</li>
          <li><b>Soy chunks / tofu</b> — 2–3× a week if you like them (52 g protein per 100 g dry chunks)</li>
          <li><b>Amla, oranges, guava</b> — vitamin C → iron absorption → red blood cells → stamina</li>
        </ul></div>
        <div className="no"><h3>Avoid or minimise</h3><ul>
          <li><b>Added sugar, sweets, packaged juices</b> — you already started; hold it</li>
          <li><b>Deep-fried, maida, bakery</b> — heavy, slow, no return</li>
          <li><b>Cold drinks, ice cream</b> — kills agni, Ayurveda and sports science agree</li>
          <li><b>Milk + fruit, milk + salty food</b> in the same sitting (viruddha)</li>
          <li><b>Eating after 9 PM</b> — your sleep is your recovery</li>
          <li><b>Heavy food within 90 min before a run</b></li>
          <li><b>Anything new on race week</b> — no experiments</li>
          <li><b>Alcohol</b> — zero until Feb 22</li>
          <li><b>Caffeine after 2 PM</b> — protects sleep</li>
        </ul></div>
      </div>

      <div className="card">
        <h2>Sunday weekly prep (30 min)</h2>
        <ul>
          <li>Soak 1 cup moong Sunday night → drain Monday morning → sprouts by Tuesday. Keep in fridge, lasts 3 days. Repeat Wednesday.</li>
          <li>Boil 2 cups kala chana (pressure cooker, 4 whistles). Fridge, 4 days of evening snacks.</li>
          <li>Buy: dates (500 g), bananas, seasonal fruit, roasted peanuts, sattu (1 kg bag), almonds, cashews, jaggery, milk, turmeric.</li>
          <li>Besan chilla batter: besan + water + salt + jeera + ajwain + chopped onion. Fridge, 2 days.</li>
          <li>Set a standing khichdi/dal order for weeknight dinners if you won't cook.</li>
        </ul>
      </div>

      <div className="card">
        <h2>Where Ayurveda and sports science shake hands — and where they don't</h2>
        <p><b>Agree:</b> warm cooked food, big lunch, light early dinner, no sugar, no fried, ghee in moderation, seasonal food, eat only when hungry, don't drink a litre of water with meals.</p>
        <p><b>Winter (Hemant/Shishir ritu) is on your side:</b> Ayurveda says digestion is strongest now and the body can handle heavier, nourishing food — til, peanuts, ghee, milk, jaggery, dates. Exactly what a runner building volume needs.</p>
        <p><b>Where modern science wins:</b> after a hard run or long run you need carbs + protein <b>within 45–60 minutes</b> — don't wait for an "ideal" meal time; and on a hot race morning cool (not iced) water is fine and necessary.</p>
        <p className="small mut">I'm not a doctor or a registered dietitian. If you want herbs like ashwagandha or shatavari for recovery, ask a qualified Ayurvedic practitioner first; the food plan above needs no supplements.</p>
      </div>

      <div className="card">
        <h2>Hydration</h2>
        <p>Target ~2.5–3 L/day on training days. Pee should be pale yellow by lunch. Add a pinch of salt + lemon to one bottle on hard days and Sunday. <b>On the long run:</b> from 7 km onward, carry 2 dates or a small jaggery piece; practise eating while running — you'll do it on race day.</p>
      </div>
    </>
  );
}
