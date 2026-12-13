// The bottom-nav pages, in order. To add a page: build it under src/pages/<name>/ and add one entry here.
// Every page component receives the same props from <App>: { openWorkoutId, openWorkout(id), closeWorkout() }.
import TodayPage from "../pages/today/TodayPage";
import WorkoutsPage from "../pages/workouts/WorkoutsPage";
import PlanPage from "../pages/plan/PlanPage";
import FuelPage from "../pages/fuel/FuelPage";
import LearnPage from "../pages/learn/LearnPage";
import MindPage from "../pages/mind/MindPage";
import RacePage from "../pages/race/RacePage";

export const PAGES = [
  { id: "today", icon: "🔥", label: "Today", Component: TodayPage },
  { id: "workouts", icon: "🏋️", label: "Workouts", Component: WorkoutsPage },
  { id: "plan", icon: "🗓️", label: "Plan", Component: PlanPage },
  { id: "fuel", icon: "🥗", label: "Fuel", Component: FuelPage },
  { id: "learn", icon: "📘", label: "Learn", Component: LearnPage },
  { id: "mind", icon: "🧠", label: "Mind", Component: MindPage },
  { id: "race", icon: "🏁", label: "Race", Component: RacePage },
];

export const PAGE_IDS = PAGES.map((p) => p.id);
export const HOME_PAGE = "today";
export const WORKOUTS_PAGE = "workouts";
