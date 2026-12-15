"use client";

import { Icon } from "./icons";

/**
 * 3D "mail sent" moment: a letter drops into an envelope, the flap closes,
 * the envelope flies off and a small notification slides in.
 * Re-mount it (change `key`) to play again.
 */
export function MailSend({ toast, sub }: { toast: string; sub?: string }) {
  return (
    <div className="mailfx" aria-live="polite">
      <div className="mailfx-stage" aria-hidden="true">
        <div className="env">
          <div className="env-back" />
          <div className="env-paper">
            <i /><i /><i />
          </div>
          <div className="env-front" />
          <div className="env-flap" />
        </div>
        <div className="mailfx-trail"><i /><i /><i /></div>
      </div>
      <div className="mailfx-toast" role="status">
        <span className="mt-ic"><Icon name="check" /></span>
        <span>
          <b>{toast}</b>
          {sub && <small>{sub}</small>}
        </span>
      </div>
    </div>
  );
}

/** Small floating envelope used as decoration beside the form. */
export function EnvelopeIdle() {
  return (
    <div className="env-idle" aria-hidden="true">
      <div className="env">
        <div className="env-back" />
        <div className="env-paper"><i /><i /><i /></div>
        <div className="env-front" />
        <div className="env-flap" />
      </div>
    </div>
  );
}
