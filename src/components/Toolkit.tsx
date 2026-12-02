"use client";

import { useState, type CSSProperties } from "react";
import { projects, toolkit } from "@/content";
import { PageLink } from "./Curtain";

// A few tools are written differently in the project stacks.
const alias: Record<string, string> = { PostgreSQL: "Postgres", "RAG pipelines": "RAG" };
const uses = (stack: string[], tool: string) => stack.some((s) => s.toLowerCase().includes((alias[tool] ?? tool).toLowerCase()));

const groups = toolkit.map((g) => ({
  group: g.group,
  tools: g.items.split(", ").map((tool) => ({ tool, used: projects.some((p) => uses(p.stack, tool)) })),
}));

type Pick = { tool: string } | { slug: string } | null;

/**
 * The toolkit and the projects, cross-referenced: point at a tool and the projects built with it fill with their colour;
 * point at a project and the tools it is made of stay dark while the rest fade. A click keeps the choice, for touch screens.
 */
export default function Toolkit() {
  const [pick, setPick] = useState<Pick>(null);
  const [held, setHeld] = useState(false); // a click or tap holds the choice until the next one
  const point = (p: Pick) => !held && setPick(p);
  const hold = (p: NonNullable<Pick>, same: boolean) => {
    setHeld(!same);
    setPick(same ? null : p);
  };

  const project = pick && "slug" in pick ? projects.find((p) => p.slug === pick.slug) : undefined;
  const tool = pick && "tool" in pick ? pick.tool : undefined;

  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12" onPointerLeave={() => point(null)}>
      <dl className="lg:col-span-7">
        {groups.map((g) => (
          <div key={g.group} className="rule grid grid-cols-12 gap-x-6 gap-y-2 py-5">
            <dt className="t-small col-span-12 pt-2 text-mute sm:col-span-2">{g.group}</dt>
            <dd className="col-span-12 flex flex-wrap gap-x-5 gap-y-1 sm:col-span-10">
              {g.tools.map(({ tool: t, used }) => {
                const lit = tool === t || (project ? uses(project.stack, t) : false);
                const style = { opacity: pick && !lit ? 0.22 : 1 };
                return used ? (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={tool === t}
                    onPointerEnter={(e) => e.pointerType === "mouse" && point({ tool: t })}
                    onFocus={() => point({ tool: t })}
                    onClick={() => hold({ tool: t }, held && tool === t)}
                    className="t-big link font-medium transition-opacity duration-300"
                    style={style}
                  >
                    {t}
                  </button>
                ) : (
                  <span key={t} className="t-big transition-opacity duration-300" style={style}>
                    {t}
                  </span>
                );
              })}
            </dd>
          </div>
        ))}
        <div className="rule" aria-hidden />
      </dl>

      <div className="lg:col-span-4 lg:col-start-9">
        <p className="t-small pb-5 pt-7 text-mute" aria-live="polite">
          {tool ? `Built with ${tool}` : project ? `What ${project.name} is made of` : "Projects"}
        </p>
        <ul>
          {projects.map((p) => {
            const lit = project?.slug === p.slug || (tool ? uses(p.stack, tool) : false);
            return (
              <li key={p.slug} className="rule">
                <PageLink
                  href={`/work/${p.slug}`}
                  colour={p.deep}
                  data-on={lit}
                  onPointerEnter={(e) => e.pointerType === "mouse" && point({ slug: p.slug })}
                  onFocus={() => point({ slug: p.slug })}
                  className="ledger-row flex items-baseline justify-between gap-4 py-3"
                  style={{ "--deep": p.deep, "--bright": p.bright, opacity: pick && !lit ? 0.3 : 1 } as CSSProperties}
                >
                  <span className="t-lead font-medium">{p.name}</span>
                  <span className="ledger-sub t-small text-right">{p.when}</span>
                </PageLink>
              </li>
            );
          })}
          <li className="rule" aria-hidden />
        </ul>
      </div>
    </div>
  );
}
