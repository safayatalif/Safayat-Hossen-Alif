import { GITHUB, SITE } from "@/data/site";
import { Icon } from "./icons";

/** Real GitHub numbers instead of placeholder testimonials. */
export function GithubActivity() {
  const max = Math.max(...GITHUB.monthly2026.map((m) => m.n));
  return (
    <div className="gh">
      <div className="card gh-chart">
        <div className="gh-head">
          <div>
            <div className="gh-big">{GITHUB.workCommits2026.toLocaleString("en-US")}</div>
            <div className="gh-lbl">commits across Gigabit&apos;s GitHub organizations in 2026</div>
          </div>
          <a className="btn btn-ghost" href={SITE.github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" /> GitHub
          </a>
        </div>
        <div className="gh-bars" role="img" aria-label="Commits per month in 2026">
          {GITHUB.monthly2026.map((m, i) => (
            <div className="gh-bar" key={m.m} style={{ ["--h" as string]: `${(m.n / max) * 100}%`, ["--i" as string]: i }}>
              <span className="gh-n">{m.n}</span>
              <span className="gh-col" />
              <span className="gh-m">{m.m}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="gh-orgs">
        {GITHUB.orgs.map((o) => (
          <div className="card gh-org" key={o.name}>
            <div className="gh-org-n">{o.commits.toLocaleString("en-US")}</div>
            <div className="gh-org-t">{o.name}</div>
            <p>{o.text}</p>
          </div>
        ))}
        <div className="card gh-org">
          <div className="gh-org-n">{GITHUB.publicRepos}</div>
          <div className="gh-org-t">Public repositories</div>
          <p>Open-source projects and case studies on github.com/{GITHUB.personalLogin}</p>
        </div>
      </div>
    </div>
  );
}
