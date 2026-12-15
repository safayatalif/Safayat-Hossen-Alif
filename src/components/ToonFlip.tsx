"use client";

import { useState } from "react";

/** Switch between the cartoon and the real photo in the hero. */
export function ToonFlip() {
  const [real, setReal] = useState(false);
  return (
    <button
      type="button"
      className="toon-flip"
      data-toon-flip
      aria-pressed={real}
      onClick={(e) => {
        const next = !real;
        setReal(next);
        e.currentTarget.closest(".hero-photo")?.classList.toggle("real", next);
      }}
    >
      <span className={real ? "" : "on"}>Toon</span>
      <span className={real ? "on" : ""}>Photo</span>
    </button>
  );
}
