"use client";

/** Footer link that opens the robot's chat. */
export function BotCall() {
  return (
    <button type="button" className="fx-bot" onClick={() => window.dispatchEvent(new Event("bot:open"))}>
      Talk to my robot
    </button>
  );
}
