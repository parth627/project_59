import React, { useState } from "react";
import { STORAGE_KEYS, lsGet, lsSet } from "../../lib/storage";
import { formatTime } from "../../lib/dates";

/** "Your why" — free text saved on this device as you type. */
export default function WhyNote() {
  const [why, setWhy] = useState(() => lsGet(STORAGE_KEYS.why) || "");
  const [status, setStatus] = useState("Saved only on this device.");

  const onChange = (e) => {
    const value = e.target.value;
    setWhy(value);
    setStatus(lsSet(STORAGE_KEYS.why, value)
      ? "Saved on this device · " + formatTime(new Date(), { hour: "2-digit", minute: "2-digit" })
      : "Couldn't save here — keep it in your notes too.");
  };

  return (
    <div className="card">
      <h2>Your why (write it once, read it on hard days)</h2>
      <textarea
        className="why"
        value={why}
        onChange={onChange}
        placeholder="e.g. I'm doing this because last year I stopped after the race and let it go. This time I want to be the person who doesn't stop."
      />
      <p className="small mut">{status}</p>
    </div>
  );
}
