import React, { useCallback, useState } from "react";
import Nav from "../components/Nav";
import { TodayProvider } from "./TodayContext";
import { useHashRoute } from "./useHashRoute";
import { HOME_PAGE, PAGE_IDS, PAGES, WORKOUTS_PAGE } from "./pages";

const scrollToTop = () => window.scrollTo(0, 0);

export default function App() {
  // Which session's detail view is open on the Workouts page (null = the card list).
  const [openWorkoutId, setOpenWorkoutId] = useState(null);

  const [route, navigate] = useHashRoute(PAGE_IDS, HOME_PAGE, (next) => {
    if (next !== WORKOUTS_PAGE) setOpenWorkoutId(null);
    scrollToTop();
  });

  /** Open a session's detail on the Workouts page, from any page. */
  const openWorkout = useCallback((id) => {
    setOpenWorkoutId(id);
    navigate(WORKOUTS_PAGE);
    scrollToTop();
  }, [navigate]);

  const closeWorkout = useCallback(() => {
    setOpenWorkoutId(null);
    scrollToTop();
  }, []);

  // All pages stay mounted (only the current one is shown), so each keeps its state —
  // selected day, open accordions, scroll-free tab switching — exactly like the original single page.
  return (
    <TodayProvider>
      <Nav pages={PAGES} current={route} />
      {PAGES.map(({ id, Component }) => (
        <section key={id} id={"p-" + id} className={id === route ? "page on" : "page"}>
          <Component openWorkoutId={openWorkoutId} openWorkout={openWorkout} closeWorkout={closeWorkout} />
        </section>
      ))}
    </TodayProvider>
  );
}
