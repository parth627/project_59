import React from "react";
import { SKETCH_VIEWBOX, sketchMarkup } from "../lib/sketch";
import "./Illustration.css";

/** START → FINISH stick-figure drawing for an illustration key (see src/data/library/illustrations.js). */
export default function Illustration({ id, className }) {
  return (
    <svg
      className={className ? "sk " + className : "sk"}
      viewBox={SKETCH_VIEWBOX}
      // Static markup generated from our own data, never from user input.
      dangerouslySetInnerHTML={{ __html: sketchMarkup(id) }}
    />
  );
}
