"use client";

import { useRef, useState } from "react";
import { loadToon } from "./Toon";

/** Switch between the real photo (shown first) and the 3D cartoon in the hero. */
export function ToonFlip() {
  const [toon, setToon] = useState(false);
  const want = useRef(false);
  const ready = useRef<Promise<void> | null>(null);
  const load = () => (ready.current ??= loadToon());
  return (
    <button
      type="button"
      className="toon-flip"
      aria-pressed={toon}
      onPointerEnter={load}
      onFocus={load}
      onClick={async (e) => {
        const photo = e.currentTarget.closest(".hero-photo");
        want.current = !want.current;
        setToon(want.current);
        if (want.current) await load(); // the photo stays until the cartoon can be shown
        photo?.classList.toggle("toon", want.current);
      }}
    >
      <span className={toon ? "" : "on"}>Photo</span>
      <span className={toon ? "on" : ""}>Cartoon</span>
    </button>
  );
}
