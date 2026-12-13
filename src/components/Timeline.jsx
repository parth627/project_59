import React from "react";
import "./Timeline.css";

/** Vertical timeline with a dot per entry. */
export function Timeline({ children }) {
  return <div className="tl">{children}</div>;
}

/** One timeline entry: a handwritten time label, a bold title, then free content. */
export function TimelineItem({ time, title, children }) {
  return <div className="t"><div className="h"><span>{time}</span>{title}</div>{children}</div>;
}
