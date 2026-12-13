import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css"; // global styles first, so component styles come after them in the cascade
import App from "./app/App";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
