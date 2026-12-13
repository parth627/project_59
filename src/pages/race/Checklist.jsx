import React, { useState } from "react";
import { STORAGE_KEYS, lsGet, lsSet } from "../../lib/storage";

/** Tick list whose state is saved on this device, one storage key per item position. */
export default function Checklist({ items }) {
  const [checked, setChecked] = useState(() => items.map((_, i) => lsGet(STORAGE_KEYS.checklistItem(i)) === "1"));

  const setItem = (i, value) => {
    setChecked((prev) => prev.map((c, j) => (j === i ? value : c)));
    lsSet(STORAGE_KEYS.checklistItem(i), value ? "1" : "0");
  };

  return items.map((text, i) => (
    <label key={i}><input type="checkbox" checked={checked[i]} onChange={(e) => setItem(i, e.target.checked)} />{text}</label>
  ));
}
