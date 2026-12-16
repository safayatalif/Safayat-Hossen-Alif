"use client";

import { useState } from "react";

/** Switch between the real photo (shown first) and the cartoon in the hero. */
export function ToonFlip() {
  const [toon, setToon] = useState(false);
  return (
    <button
      type="button"
      className="toon-flip"
      data-toon-flip
      aria-pressed={toon}
      onClick={(e) => {
        const next = !toon;
        setToon(next);
        e.currentTarget.closest(".hero-photo")?.classList.toggle("toon", next);
      }}
    >
      <span className={toon ? "" : "on"}>Photo</span>
      <span className={toon ? "on" : ""}>Cartoon</span>
    </button>
  );
}
