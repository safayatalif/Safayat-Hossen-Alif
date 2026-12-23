export type Edge = "bottom" | "left" | "top" | "right";

const rad = Math.PI / 180;

/**
 * Which way is down on the screen, from a deviceorientation event's beta and gamma.
 * x is towards the screen's right edge and y towards its top; both shrink to 0 as the phone lies flat.
 * `angle` is screen.orientation.angle, because the page may have turned with the phone.
 */
export function downOnScreen(beta: number, gamma: number, angle: number) {
  const x = Math.cos(beta * rad) * Math.sin(gamma * rad);
  const y = -Math.sin(beta * rad);
  const a = angle * rad;
  return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
}

/** The edge something would fall to. Null while the phone is near flat or halfway between two edges. */
export function lowestEdge({ x, y }: { x: number; y: number }): Edge | null {
  const ax = Math.abs(x), ay = Math.abs(y);
  if (Math.max(ax, ay) < 0.45 || Math.abs(ax - ay) < 0.15) return null;
  if (ax > ay) return x > 0 ? "right" : "left";
  return y > 0 ? "top" : "bottom";
}
