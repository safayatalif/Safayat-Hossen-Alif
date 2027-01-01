"use client";

/** Footer link that starts a call with the robot. Browsers that can't call get the chat. */
export function BotCall() {
  return (
    <button type="button" className="fx-bot" onClick={() => window.dispatchEvent(new Event("bot:call"))}>
      Call my robot
    </button>
  );
}
