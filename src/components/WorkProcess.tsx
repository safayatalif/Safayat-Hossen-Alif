import { Icon } from "./icons";
import { PROCESS } from "@/data/site";

export function WorkProcess() {
  return (
    <div className="proc">
      <div className="procline" aria-hidden="true" />
      <div className="procsteps">
        {PROCESS.map((s) => (
          <div className="step" key={s.num}>
            <div className="sc">
              <Icon name={s.icon} />
            </div>
            <div className="snum">{s.num}</div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
