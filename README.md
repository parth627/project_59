# Project 59 — training companion

A personal training site: today's session, the workout library with exercise drawings, the week-by-week plan, fuelling, gym basics, mental prep and race-day pacing. Built with Vite + React and served as a static site on GitHub Pages.

## Run it locally

Needs Node.js 18 or newer (`node --version`). CI uses the version in `.nvmrc`; if you use nvm, `nvm use` picks it up.

```bash
npm install        # first time only
npm run dev        # http://localhost:5173
npm test           # unit tests + data checks
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` tests and builds every push to `main` and every pull request. On a push to `main` it also publishes `dist/` to GitHub Pages.

The repo root is no longer the site itself: the browser can't run the source files, so the site is what the workflow builds. **Switching over (once), in this order:**

1. In the repo, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. Do this *before* pushing; while Source is still "Deploy from a branch", Pages would serve the un-built `index.html` and show a blank page.
2. Commit everything, including `package-lock.json` (the workflow installs from it), and push to `main`.
3. Watch the run under the repo's **Actions** tab; the site is live when the `deploy` job finishes.

The build uses relative asset paths (`base: "./"` in `vite.config.js`), so it works at `https://<user>.github.io/<repo>/` without changes.

## Project layout

```
index.html                     page shell (title, fonts) — Vite entry
src/
  main.jsx                     mounts <App>
  config.js                    brand name, locale
  app/
    App.jsx                    shell: nav + every page (current one shown)
    pages.js                   page registry → drives the nav and the router
    useHashRoute.js            #today, #plan, … routing (works on static hosting)
    TodayContext.jsx           "today", rolls over at midnight
  data/                        ← content you edit; no code changes needed
    library/                   reused across training blocks
      exercises.js             exercise library (machine, sets, steps, cues)
      illustrations.js         stick-figure poses for the drawings
      sessions.js              gym days, home circuit, run types
      yoga.js                  asana library + default asana per weekday
    programs/                  one folder per training block
      index.js                 ACTIVE_PROGRAM — which block the app shows
      10k-feb-2027/            plan.js (week by week), quotes.js, index.js (races, calendar)
    logs/                      runs done, one file per year (2026.js, …)
  lib/                         plain functions, no React: dates, plan lookup, formatting, storage, SVG drawing
  components/                  shared UI: Nav, Illustration, ExerciseCard, SessionBody, Timeline
  pages/<page>/                one folder per tab: its components, helpers and CSS
  styles/                      design tokens, base element styles, shared utility classes
tests/                         Vitest: lib functions + data integrity
```

## Common edits

| To… | Edit |
| --- | --- |
| Log a run | Add an entry to `src/data/logs/<year>.js`. For a new year, create `2027.js` (same shape as `2026.js`); it is picked up automatically. |
| Change a planned day | `src/data/programs/10k-feb-2027/plan.js` (`run`, `t` = prescription, `gym`, `home`) |
| Add an exercise | Add it to `src/data/library/exercises.js`, plus a drawing in `illustrations.js` if needed, then add its key to a session's `ex` list in `sessions.js` |
| Change the asana of the day | Add or edit a pose in `src/data/library/yoga.js`; which weekday shows which pose is `ASANA_WEEK` there, wired in through the program's `asanaByDay` |
| Add a session to the Workouts page | `src/pages/workouts/groups.js` |
| Countdown races, date-picker range | `src/data/programs/10k-feb-2027/index.js` (the Race page's headings, goals and splits are in `src/pages/race/RacePage.jsx`) |
| Start the next training block | See below |
| Colours / fonts | `src/styles/tokens.css` |
| Add a page | Create `src/pages/<name>/`, then add one entry to `src/app/pages.js` |

### Starting the next training block

1. Copy `src/data/programs/10k-feb-2027/` to a new folder (e.g. `half-2027/`), edit its plan, races, calendar range and quotes, and point `ACTIVE_PROGRAM` in `src/data/programs/index.js` at it.
2. Rewrite the copy that talks about this block: Plan heading (`pages/plan/PlanPage.jsx`), the three rules and fuel card on Today (`pages/today/`), Race (`pages/race/RacePage.jsx`), Mind, Fuel and Learn, and the few run descriptions in `data/library/sessions.js` that mention this block (the 13 Dec run, "builds to 11 km").
3. Saved notes are not per block: the "why" text and the race checklist ticks carry over. Clear the checklist in the browser if you want a fresh one.

Run `npm test` after editing data. The data checks fail with a clear message if a plan day points to a missing session, a session lists an unknown exercise, an exercise has no drawing, or a log date is malformed or filed under the wrong year.

## Things to keep stable

- **Saved data keys:** `p59_why` and `p59_chk0…6` live in `src/lib/storage.js`. Renaming them wipes what is already saved in the browser.
- **Checklist order:** checklist ticks are saved by position, so add new items at the end of the list in `src/pages/race/RacePage.jsx`.
