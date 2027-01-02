/** True while the page is being scrolled. Decorations rest then, so the scrolling itself stays smooth. */
export const scroll = { on: false };
const after = new Set<() => void>();
let timer = 0, begun = false;

/** calls `go` each time the page comes to rest */
export function atRest(go: () => void) {
  after.add(go);
  if (!begun && typeof window !== "undefined") {
    begun = true;
    window.addEventListener("scroll", () => {
      if (!scroll.on) { scroll.on = true; document.documentElement.classList.add("scrolling"); }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scroll.on = false;
        document.documentElement.classList.remove("scrolling");
        after.forEach((f) => f());
      }, 140);
    }, { passive: true });
  }
  return () => { after.delete(go); };
}
