import React from "react";
import "./Nav.css";

/** Fixed bottom tab bar. */
export default function Nav({ pages, current }) {
  return (
    <nav className="nav" id="nav">
      {pages.map(({ id, icon, label }) => (
        <a key={id} href={"#" + id} className={id === current ? "on" : undefined}><span>{icon}</span>{label}</a>
      ))}
    </nav>
  );
}
