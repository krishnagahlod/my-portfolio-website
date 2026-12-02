import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageLink } from "@/components/Curtain";
import WorkIndex from "@/components/WorkIndex";
import { Lines } from "@/components/motion";
import { plainTool, projects } from "@/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Every project by Krishna Gahlod in one place: AI products, campus platforms and the company behind them, each with a case study.",
  alternates: { canonical: "/work" },
};

// Every address a visitor can open today, and how many projects each tool appears in.
const live = projects.flatMap((p) => (p.live ?? []).map((l) => ({ ...l, project: p })));
const counts = new Map<string, number>();
for (const p of projects) for (const t of new Set(p.stack.map(plainTool))) counts.set(t, (counts.get(t) ?? 0) + 1);
const shared = [...counts].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1]);

/** Every case study on one page, so no project is more than one click away. */
export default function Work() {
  return (
    <div className="wrap min-h-screen bg-black pb-[clamp(4rem,9vw,8rem)] pt-[clamp(6.5rem,10vw,8.5rem)] text-paper">
      <WorkIndex />

      <section className="mt-[clamp(5rem,11vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="t-huge">
            <Lines lines={["Open one now"]} />
          </h2>
          <p className="t-lead max-w-[36ch] text-dim">
            {live.length} addresses are live today. Each opens the real product in a new tab.
          </p>
        </div>
        <ul className="mt-[clamp(2rem,4vw,3.5rem)]">
          {live.map((l) => (
            <li key={l.url} className="rule">
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ledger-row grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-[clamp(0.9rem,1.5vw,1.25rem)]"
                style={{ "--deep": l.project.deep, "--bright": l.project.bright } as CSSProperties}
              >
                <span className="t-big col-span-12 flex items-center gap-4 font-medium md:col-span-5">
                  <span aria-hidden className="live-dot shrink-0" />
                  {l.label}
                </span>
                <span className="ledger-sub t-body col-span-12 md:col-span-4">{l.project.name}</span>
                <span className="ledger-sub t-small col-span-12 md:col-span-3 md:text-right">{l.note ?? l.project.stage?.label ?? "Live"}</span>
              </a>
            </li>
          ))}
          <li className="rule" aria-hidden />
        </ul>
      </section>

      <section className="mt-[clamp(5rem,11vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="t-huge">
            <Lines lines={["What they share"]} />
          </h2>
          <p className="t-lead max-w-[36ch] text-dim">The tools that appear in more than one project, by how many of the {projects.length} use them.</p>
        </div>
        <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-y-3">
          {shared.map(([tool, count]) => (
            <li key={tool} className="grid grid-cols-12 items-center gap-x-6">
              <span className="t-lead col-span-5 font-medium md:col-span-3">{tool}</span>
              <span className="col-span-4 md:col-span-8">
                <span className="block h-3 bg-paper" style={{ width: `${(count / projects.length) * 100}%` }} />
              </span>
              <span className="t-small col-span-3 whitespace-nowrap text-right tabular-nums text-dim md:col-span-1">
                {count} of {projects.length}
              </span>
            </li>
          ))}
        </ul>
        <p className="t-lead mt-[clamp(2rem,4vw,3.5rem)]">
          <PageLink href="/about" className="link font-medium">
            See the whole toolkit, tool by tool
          </PageLink>
        </p>
      </section>
    </div>
  );
}
