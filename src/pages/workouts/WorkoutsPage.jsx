import React, { Fragment } from "react";
import { WORKOUT_GROUPS } from "./groups";
import WorkoutCard from "./WorkoutCard";
import WorkoutDetail from "./WorkoutDetail";
import "./workouts.css";

/** Session library: cards grouped by where you train; tapping one opens its detail. */
export default function WorkoutsPage({ openWorkoutId, openWorkout, closeWorkout }) {
  if (openWorkoutId) return <WorkoutDetail id={openWorkoutId} onBack={closeWorkout} />;
  return (
    <>
      <h1>Workouts</h1>
      <p className="mut">Tap a card. Every session has illustrations so you know which machine to walk to.</p>
      {WORKOUT_GROUPS.map((group) => (
        <Fragment key={group.title}>
          <h3 className="wgroup">{group.title}</h3>
          <div className="grid">{group.ids.map((id) => <WorkoutCard key={id} id={id} onOpen={openWorkout} />)}</div>
        </Fragment>
      ))}
    </>
  );
}
