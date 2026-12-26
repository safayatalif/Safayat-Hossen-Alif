import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./icons";

export type SceneKind =
  | "agent" | "assistant" | "flow" | "inbox" | "call" | "leads" | "solar" | "hospital"
  | "code" | "erp" | "saas" | "design" | "migrate" | "browser" | "api" | "deploy" | "shop"
  | "audit" | "serp" | "answer" | "places" | "docs" | "evals" | "rescue" | "mvp" | "modernize";

/** CSS delay helper */
const d = (s: number, extra?: CSSProperties) => ({ ["--d" as string]: `${s}s`, ...extra }) as CSSProperties;

function Chip({ icon, children, className = "", style }: { icon?: IconName; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`sc-chip ${className}`} style={style}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}

function Bars({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span className={`sc-bars ${className}`}>
      {Array.from({ length: n }).map((_, i) => (
        <i key={i} style={d(i * 0.07)} />
      ))}
    </span>
  );
}

/** a list that gets ticked off line by line */
function Checks({ icon, title, items, done }: { icon: IconName; title: string; items: string[]; done: string }) {
  return (
    <>
      <div className="sp ck">
        <div className="ck-h"><Icon name={icon} /><b>{title}</b></div>
        {items.map((t, i) => (
          <span key={t} className="ck-r" style={d(i * 0.6)}><i /><b>{t}</b></span>
        ))}
      </div>
      <Chip icon="check" className="ck-ok ok seq" style={d(2.8)}>{done}</Chip>
    </>
  );
}

function Body({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case "agent":
      return (
        <>
          <div className="sa-orbit" />
          <div className="sa-core"><Icon name="sparkles" /><b>agent</b></div>
          <Chip icon="search" className="sa-n n1 lit" style={d(0)}>plan</Chip>
          <Chip icon="terminal" className="sa-n n2 lit" style={d(1)}>tool call</Chip>
          <Chip icon="shield" className="sa-n n3 lit" style={d(2)}>check</Chip>
          <Chip icon="send" className="sa-n n4 lit" style={d(3)}>reply</Chip>
          <div className="sp sa-log">
            <span className="lit-t" style={d(0)}>› plan: find unpaid invoices</span>
            <span className="lit-t" style={d(1)}>› tool: crm.search(status=&quot;due&quot;)</span>
            <span className="lit-t" style={d(2)}>› check: 12 found, totals match</span>
            <span className="lit-t" style={d(3)}>› reply: reminders drafted ✓</span>
          </div>
        </>
      );
    case "assistant":
      return (
        <>
          <div className="sp sx-phone">
            <div className="sx-top"><i /><b>My agent</b><em>online</em></div>
            <p className="sx-b me seq" style={d(0)}>Move my 3 pm call to tomorrow</p>
            <p className="sx-b ai seq" style={d(1.2)}>Done. Friday 11:00 works for everyone.</p>
            <p className="sx-b ai seq" style={d(2.4)}>Invite updated and a reminder is set.</p>
          </div>
          <Chip icon="search" className="sx-c c1 seq" style={d(1.4)}>calendar checked</Chip>
          <Chip icon="mail" className="sx-c c2 seq" style={d(2)}>invite sent</Chip>
          <Chip icon="check" className="sx-c c3 seq ok" style={d(2.6)}>reminder set</Chip>
        </>
      );
    case "flow":
      return (
        <svg className="sf-svg" viewBox="0 0 400 300" aria-hidden="true">
          <path id="sf1" className="sf-edge" d="M70 70 C150 70 150 150 200 150" />
          <path id="sf2" className="sf-edge" d="M70 230 C150 230 150 150 200 150" />
          <path id="sf3" className="sf-edge" d="M200 150 C260 150 270 80 330 80" />
          <path id="sf4" className="sf-edge" d="M200 150 C260 150 270 220 330 220" />
          {["sf1", "sf2", "sf3", "sf4"].map((id, i) => (
            <rect key={id} x="-9" y="-6" width="18" height="12" rx="3" className="sf-msg">
              <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite"><mpath href={`#${id}`} /></animateMotion>
            </rect>
          ))}
          <g className="sf-node"><rect x="20" y="48" width="100" height="44" rx="12" /><text x="70" y="75">Form</text></g>
          <g className="sf-node"><rect x="20" y="208" width="100" height="44" rx="12" /><text x="70" y="235">Email</text></g>
          <g className="sf-node hub"><circle cx="200" cy="150" r="34" /><text x="200" y="155">AI</text></g>
          <g className="sf-node"><rect x="280" y="58" width="100" height="44" rx="12" /><text x="330" y="85">CRM</text></g>
          <g className="sf-node"><rect x="280" y="198" width="100" height="44" rx="12" /><text x="330" y="225">Slack</text></g>
          <circle className="sf-ring" cx="200" cy="150" r="34" />
        </svg>
      );
    case "inbox":
      return (
        <>
          <Chip className="si-src wa" style={d(0)}><i />WhatsApp</Chip>
          <Chip className="si-src ig" style={d(0.8)}><i />Instagram</Chip>
          <Chip className="si-src msgr" style={d(1.6)}><i />Messenger</Chip>
          <span className="si-fly wa" style={d(0)} />
          <span className="si-fly ig" style={d(0.8)} />
          <span className="si-fly msgr" style={d(1.6)} />
          <div className="sp si-box">
            <div className="si-head"><Icon name="mail" /><b>One inbox</b><em>auto-reply on</em></div>
            {["wa", "ig", "msgr", "wa"].map((c, i) => (
              <div key={i} className={`si-row lit-r ${c}`} style={d(i * 0.8)}>
                <i /><span><b /><em /></span><small>{i === 3 ? "replied" : "new"}</small>
              </div>
            ))}
          </div>
        </>
      );
    case "call":
      return (
        <>
          <div className="sc-call">
            <span className="ring" style={d(0)} /><span className="ring" style={d(0.8)} /><span className="ring" style={d(1.6)} />
            <b><Icon name="phone" /></b>
          </div>
          <Bars n={22} className="sc-wave" />
          <div className="sp sc-tx">
            <span className="seq" style={d(0)}><b>Caller</b> Any slot on Friday?</span>
            <span className="seq" style={d(1.3)}><b>Agent</b> Yes, 4 pm is free. Booking it.</span>
          </div>
          <Chip icon="check" className="sc-booked seq ok" style={d(2.6)}>booked</Chip>
          <Chip icon="phone" className="sc-live">live call 00:42</Chip>
        </>
      );
    case "leads":
      return (
        <>
          <span className="sl-col l">New</span>
          <span className="sl-col r">Qualified</span>
          <span className="sl-lane" />
          {[0, 1, 2].map((i) => (
            <div key={i} className={`sp sl-card k${i}`} style={d(i * 1.4)}>
              <i className="av" />
              <span><b /><em /></span>
              <small className="sc-score">{[82, 91, 76][i]}</small>
            </div>
          ))}
          <Chip icon="sparkles" className="sl-ai">AI scoring</Chip>
        </>
      );
    case "solar":
      return (
        <>
          <div className="ss-sun"><i /></div>
          <div className="ss-panel"><span className="ss-shine" /></div>
          <div className="sp ss-chart">
            <div className="ss-ch"><b>38.4 kWh</b><em>today</em></div>
            <svg viewBox="0 0 200 70" aria-hidden="true">
              <path className="ss-area" d="M0 66 C30 64 40 40 70 26 S120 6 140 18 S180 52 200 62 V70 H0Z" />
              <path className="ss-line" d="M0 66 C30 64 40 40 70 26 S120 6 140 18 S180 52 200 62" />
            </svg>
          </div>
          <Chip icon="zap" className="ss-c">+12% vs last week</Chip>
        </>
      );
    case "hospital":
      return (
        <>
          <div className="sorb sorb-h" style={{ ["--n" as string]: 6 }}>
            <i className="sorb-ring r1" />
            <i className="sorb-ring r2" />
            <div className="sorb-spin">
              {["OPD", "IPD", "Pharmacy", "Lab", "Billing", "EMR"].map((m, i) => (
                <span key={m} className="sorb-i" style={d(i * 0.6, { ["--i" as string]: i })}>
                  <b className="sorb-l">{m}</b>
                </span>
              ))}
            </div>
            <div className="sorb-core">
              <span className="sh-plus" />
              <em>72 bpm</em>
            </div>
          </div>
          <svg className="sh-ecg2" viewBox="0 0 240 60" aria-hidden="true">
            <path d="M0 34 H60 L70 34 L78 12 L88 54 L96 26 L104 34 H150 L158 34 L166 16 L176 50 L184 30 L190 34 H240" />
          </svg>
          <span className="sc-note sh-c">live in real hospitals</span>
        </>
      );
    case "code":
      return (
        <>
          <div className="sp sk-ed">
            <div className="sk-top"><em>app/page.tsx</em></div>
            {[62, 44, 78, 36, 58, 70, 30].map((w, i) => (
              <span key={i} className={`sk-l c${i % 4}`} style={d(i * 0.35, { ["--w" as string]: `${w}%`, ["--x" as string]: `${(i % 3) * 7}%` })} />
            ))}
            <span className="sk-caret" />
          </div>
          <Chip icon="check" className="sk-ok ok seq" style={d(2.6)}>build passed</Chip>
          <Chip icon="server" className="sk-api">API · DB · UI</Chip>
        </>
      );
    case "erp":
      return (
        <div className="sorb sorb-e" style={{ ["--n" as string]: 8 }}>
          <i className="sorb-ring r1" />
          <i className="sorb-ring r2" />
          <div className="sorb-spin">
            {["Sales", "Stock", "HR", "Billing", "Reports", "Purchase", "Payroll", "Assets"].map((m, i) => (
              <span key={m} className="sorb-i" style={d(i * 0.5, { ["--i" as string]: i })}>
                <b className="sorb-l">{m}</b>
              </span>
            ))}
          </div>
          <div className="sorb-core"><b>Core</b></div>
        </div>
      );
    case "saas":
      return (
        <div className="sv-stack">
          {["Tenant C", "Tenant B", "Tenant A", "Shared core"].map((t, i) => (
            <div key={t} className={`sv-l v${i}`} style={d(i * 0.25)}><b>{t}</b><i /><i /><i /></div>
          ))}
        </div>
      );
    case "design":
      return (
        <>
          <div className="sd-board">
            <span className="sd-nav" />
            <span className="sd-hero" />
            <span className="sd-btn" />
            <span className="sd-c c1" /><span className="sd-c c2" /><span className="sd-c c3" />
            <span className="sd-guide" />
          </div>
          <span className="sd-cursor"><Icon name="cursor" /></span>
          <div className="sd-sw"><i /><i /><i /><i /></div>
          <Chip icon="layout" className="sd-chip">Auto layout</Chip>
        </>
      );
    case "migrate":
      return (
        <>
          <div className="sm-t wpr"><b>W</b><em>WordPress</em></div>
          <div className="sm-t cu"><b>{"</>"}</b><em>Custom app</em></div>
          <div className="sm-pipe">{[0, 1, 2, 3].map((i) => <i key={i} style={d(i * 0.5)} />)}</div>
          <div className="sp sm-prog">
            <span>pages · users · SEO</span>
            <div><i /></div>
          </div>
          <Chip icon="check" className="sm-ok ok seq" style={d(2.8)}>0 broken links</Chip>
        </>
      );
    case "browser":
      return (
        <>
          <div className="sp sb-win">
            <div className="sk-top"><em>supplier-portal</em></div>
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className="sb-row" />)}
            <span className="sb-scan" />
          </div>
          <span className="sb-cursor"><Icon name="cursor" /></span>
          <div className="sp sb-tab">
            {[0, 1, 2, 3].map((i) => <span key={i} className="seq" style={d(0.5 + i * 0.6)}><b /><em /></span>)}
          </div>
          <Chip icon="zap" className="sb-c">bot running</Chip>
        </>
      );
    case "api":
      return (
        <>
          <svg className="sf-svg" viewBox="0 0 400 300" aria-hidden="true">
            <path id="sa1" className="sf-edge" d="M90 150 H200" />
            <path id="sa2" className="sf-edge" d="M200 150 L320 70" />
            <path id="sa3" className="sf-edge" d="M200 150 L320 230" />
            {["sa1", "sa2", "sa3"].map((id, i) => (
              <rect key={id} x="-9" y="-6" width="18" height="12" rx="3" className="sf-msg">
                <animateMotion dur="1.8s" begin={`${i * 0.45}s`} repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"><mpath href={`#${id}`} /></animateMotion>
              </rect>
            ))}
            <g className="sf-node"><rect x="20" y="126" width="80" height="48" rx="12" /><text x="60" y="155">App</text></g>
            <g className="sf-node hub"><circle cx="200" cy="150" r="34" /><text x="200" y="155">API</text></g>
            <g className="sf-node"><rect x="290" y="46" width="90" height="48" rx="12" /><text x="335" y="75">DB</text></g>
            <g className="sf-node"><rect x="290" y="206" width="90" height="48" rx="12" /><text x="335" y="235">Stripe</text></g>
          </svg>
          <div className="sp sapi-log">
            <span className="lit-t" style={d(0)}><b>GET</b> /orders <em>200</em></span>
            <span className="lit-t" style={d(1)}><b>POST</b> /pay <em>201</em></span>
            <span className="lit-t" style={d(2)}><b>PUT</b> /stock <em>200</em></span>
          </div>
        </>
      );
    case "deploy":
      return (
        <>
          <div className="sdp-pipe">
            {["build", "test", "deploy"].map((s, i) => <Chip key={s} className="lit" style={d(i * 1.2)}>{s}</Chip>)}
          </div>
          <div className="sdp-cubes">
            {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="cube" style={d(i * 0.3)}><i /><i /><i /></span>)}
          </div>
          <Chip icon="check" className="sdp-live">live · 200 OK</Chip>
        </>
      );
    case "shop":
      return (
        <>
          <div className="sp sshop-p">
            <span className="img" />
            <b />
            <em>$49.00</em>
            <span className="buy">Add to cart</span>
          </div>
          <span className="sshop-fly" />
          <div className="sshop-cart"><Icon name="boxes" /><i>1</i></div>
          <div className="sp sshop-pay">
            <span>Checkout</span>
            <div><i /></div>
          </div>
          <Chip icon="check" className="sshop-ok ok seq" style={d(2.4)}>paid</Chip>
        </>
      );
    case "audit":
      return <Checks icon="search" title="Site check" items={["Pages can be crawled", "One address per page", "Sitemap is current", "Old links redirect", "Loads fast on phones"]} done="ready to index" />;
    case "evals":
      return <Checks icon="shield" title="Agent tests" items={["Finds the right order", "Asks before a refund", "Refuses private data", "Hands off to a person", "Logs every step"]} done="safe to release" />;
    case "rescue":
      return <Checks icon="code" title="App review" items={["Keys out of the browser", "Users see only their data", "Errors are caught", "Backups are on", "Tests before deploy"]} done="ready for users" />;
    case "serp":
      return (
        <>
          <div className="sp rk">
            <div className="rk-q"><Icon name="search" /><b>roof repair near me</b></div>
            <div className="rk-l">
              <span className="rk-r me"><i /><b>Your page</b><em /></span>
              {[1, 2, 3].map((i) => <span key={i} className="rk-r" style={{ ["--i" as string]: i }}><i /><b /><em /></span>)}
            </div>
          </div>
          <Chip icon="check" className="rk-c1">clear title</Chip>
          <Chip icon="code" className="rk-c2">structured data</Chip>
        </>
      );
    case "answer":
      return (
        <>
          <div className="sp an">
            <p className="sx-b me">Who fixes WordPress sites?</p>
            <div className="an-a">
              <span className="an-h"><Icon name="sparkles" /><b>AI answer</b></span>
              {[96, 88, 72].map((w, i) => <i key={w} style={d(i * 0.35, { ["--w" as string]: `${w}%` })} />)}
              <span className="an-s seq" style={d(1.4)}><b>1</b>yoursite.com</span>
            </div>
          </div>
          <Chip icon="link" className="an-c ok seq" style={d(2)}>your page, quoted</Chip>
        </>
      );
    case "places":
      return (
        <>
          <div className="pl-map" />
          {["North", "Harbor", "Old Town", "West"].map((n, i) => (
            <span key={n} className={`pl-p p${i}`} style={d(i * 0.7)}><Icon name="mapPin" /><b>{n}</b></span>
          ))}
          <Chip icon="layout" className="pl-c">one page per area</Chip>
        </>
      );
    case "docs":
      return (
        <>
          {[2, 1, 0].map((i) => <div key={i} className={`sp dc-f f${i}`}><b /><i /><i /><i className={i === 0 ? "hit" : undefined} /><i /></div>)}
          <div className="sp dc-a">
            <p className="sx-b me">What is the refund rule?</p>
            <p className="sx-b ai seq" style={d(0.9)}>30 days, with a receipt.</p>
            <span className="an-s seq" style={d(1.8)}><b>1</b>policy.pdf, page 4</span>
          </div>
        </>
      );
    case "mvp":
      return (
        <>
          <div className="mv">
            {["first version", "after feedback", "ready to grow"].map((n, i) => (
              <span key={n} className="mv-c" style={d(i * 0.9)}>
                {Array.from({ length: i * 2 + 1 }).map((_, k) => <i key={k} />)}
                <b>{n}</b>
              </span>
            ))}
          </div>
          <Chip icon="rocket" className="mv-c1 ok">people can try it</Chip>
        </>
      );
    case "modernize":
      return (
        <>
          <span className="sl-col l">Old system</span>
          <span className="sl-col r">New system</span>
          <span className="sl-lane" />
          {["Orders", "Billing", "Reports"].map((n, i) => (
            <div key={n} className={`sp sl-card k${i} mz`} style={d(i * 1.4)}><Icon name="database" /><strong>{n}</strong></div>
          ))}
          <Chip icon="check" className="sl-ai">work goes on</Chip>
        </>
      );
  }
}

/** Animated, text-light illustration for a service or focus area. Pure CSS / SVG, no JS. */
export function Scene({ kind, className = "" }: { kind: SceneKind; className?: string }) {
  return (
    <div className={`scn scn-${kind} ${className}`} aria-hidden="true">
      <div className="scn-glow" />
      <div className="scn-stage">
        <div className="scn-3d">
          <Body kind={kind} />
        </div>
      </div>
    </div>
  );
}
