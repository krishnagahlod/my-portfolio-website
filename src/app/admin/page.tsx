import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { load, type Skill } from "./data";

export const metadata: Metadata = { title: "Where I stand", robots: { index: false, follow: false } };

const LEVELS = ["Not started", "Early", "Can do it, not shown yet", "Proven"];
const GROUPS = [
  { title: "Needs work", note: "Start here, from the top: the most asked-for skills come first.", has: (s: Skill) => s.level <= 1 },
  { title: "Can do it, but nothing public shows it", note: "The skill is there. Each one needs a piece of proof a recruiter can open.", has: (s: Skill) => s.level === 2 },
  { title: "Already strong", note: "Proof exists. Lead with these.", has: (s: Skill) => s.level >= 3 },
];

/** A private one-page answer to: what do the roles ask for, how often, and where do I stand. Laptop only, like the tracker. */
export default async function Admin() {
  const data = await load();
  if (!data) notFound();
  const { pm, fde } = data.totals;
  // How much a skill is asked for: its share in whichever of the two role types asks for it more.
  const demand = (s: Skill) => Math.max(s.pm / pm, s.fde / fde);
  const asked = (s: Skill) => (demand(s) >= 0.6 ? "Asked almost everywhere" : demand(s) >= 0.3 ? "Asked often" : "Asked sometimes");

  // Optional lessons do not count towards progress.
  const steps = (data.course?.modules ?? []).filter((m) => !m.always).map((m) => ({ ...m, lessons: m.lessons.filter((l) => !l.optional) }));
  // The module I am on: the first one that still has something not ticked.
  const open = steps.findIndex((m) => m.lessons.some((l) => !l.done));
  const current = open < 0 ? steps.length : open;

  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="t-mega">Where I stand</h1>
        <p className="t-small">
          <a href="/admin/course" className="link">
            Course
          </a>
          {" · "}
          <a href="/admin/tracker" className="link">
            Tasks, levels and log
          </a>
        </p>
      </header>
      <p className="t-body mt-4 max-w-[62ch] text-mute">
        {data.skills.length} skills from {pm} product and {fde} forward deployed job descriptions. The levels are estimates from the portfolio and resumes until the baseline is sat.
      </p>

      <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-px bg-black sm:grid-cols-3">
        {GROUPS.map((g) => (
          <li key={g.title} className="bg-paper p-5">
            <p className="t-huge tabular-nums">{data.skills.filter(g.has).length}</p>
            <p className="t-small mt-1 text-mute">{g.title}</p>
          </li>
        ))}
      </ul>

      <section className="mt-[clamp(3.5rem,7vw,6rem)]">
        <h2 className="t-huge">The gap at a glance</h2>
        <p className="t-body mt-2 max-w-[62ch] text-mute">One bar per skill, most asked-for first. The length is how often the roles ask for it. The black part is how much of it I can show today, and the empty part is the gap.</p>
        <ul className="mt-6 grid gap-2">
          {[...data.skills]
            .sort((a, b) => demand(b) - demand(a))
            .map((s) => (
              <li key={s.id} className="grid grid-cols-12 items-center gap-x-4">
                <span className="t-small col-span-12 sm:col-span-4">{s.name}</span>
                <span className="col-span-9 sm:col-span-6">
                  <span className="block h-4 border border-black" style={{ width: demand(s) * 100 + "%" }}>
                    <span className="block h-full bg-black" style={{ width: (s.level / 3) * 100 + "%" }} />
                  </span>
                </span>
                <span className="t-small col-span-3 text-right tabular-nums text-mute sm:col-span-2">
                  {Math.round(demand(s) * 100)}% ask · {s.level}/3
                </span>
              </li>
            ))}
        </ul>
      </section>

      {steps.length > 0 && (
        <section className="mt-[clamp(3.5rem,7vw,6rem)]">
          <h2 className="t-huge">The path</h2>
          <p className="t-body mt-2 max-w-[62ch] text-mute">
            The modules of the course, in order. The black one is where I am now. Tick lessons in the course and this moves on by itself.
          </p>
          <ol className="mt-6 border-l border-black">
            {steps.map((m, i) => {
              const here = i === current;
              const done = m.lessons.filter((l) => l.done).length;
              return (
                <li key={m.id} className={"relative ml-6 grid grid-cols-12 items-center gap-x-8 gap-y-3 p-5 " + (here ? "bg-black text-paper" : i < current ? "text-mute" : "")}>
                  <span className={"absolute -left-[2.35rem] top-5 grid size-7 place-items-center rounded-full border border-black text-xs tabular-nums " + (i <= current ? "bg-black text-paper" : "bg-paper text-ink")}>{i + 1}</span>
                  <div className="col-span-12 lg:col-span-8">
                    <h3 className="t-lead font-medium">
                      <a href={"/admin/course#" + m.id} className="link">
                        {m.title}
                      </a>
                      {here && <span className="t-small ml-3 font-normal">You are here</span>}
                      {i < current && <span className="t-small ml-3 font-normal">Done</span>}
                    </h3>
                    <p className={"t-small mt-2 " + (here ? "" : "text-mute")}>{m.goal}</p>
                  </div>
                  <div className="col-span-12 lg:col-span-4">
                    <div className={"h-2 border " + (here ? "border-paper" : "border-black")} role="img" aria-label={done + " of " + m.lessons.length + " done"}>
                      <div className={"h-full " + (here ? "bg-paper" : "bg-black")} style={{ width: (done / m.lessons.length) * 100 + "%" }} />
                    </div>
                    <p className="t-small mt-2 tabular-nums">
                      {done} of {m.lessons.length} done
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {data.moves && (
        <section className="mt-[clamp(3.5rem,7vw,6rem)]">
          <h2 className="t-huge">Moves that set me apart</h2>
          <p className="t-body mt-2 max-w-[62ch] text-mute">Not more skills: ways to present the ones I have so the application is hard to mistake for anyone else&apos;s.</p>
          <ol className="mt-6 grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
            {data.moves.map((m, i) => (
              <li key={m.title} className="bg-paper p-5">
                <p className="t-small tabular-nums text-mute">{i + 1}</p>
                <h3 className="t-lead mt-1 font-medium">{m.title}</h3>
                <p className="t-small mt-3 text-mute">{m.how}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {GROUPS.map((g) => (
        <section key={g.title} className="mt-[clamp(3.5rem,7vw,6rem)]">
          <h2 className="t-huge">{g.title}</h2>
          <p className="t-body mt-2 text-mute">{g.note}</p>
          <ul className="mt-6">
            {data.skills
              .filter(g.has)
              .sort((a, b) => demand(b) - demand(a))
              .map((s) => (
                <li key={s.id} className="rule grid grid-cols-12 gap-x-8 gap-y-4 py-6">
                  <div className="col-span-12 lg:col-span-4">
                    <h3 className="t-lead font-medium">{s.name}</h3>
                    <p className="t-small mt-2">{asked(s)}</p>
                    <p className="t-small text-mute">
                      {s.pm} of {pm} product roles · {s.fde} of {fde} deployment roles
                    </p>
                  </div>
                  <div className="col-span-12 lg:col-span-3">
                    <div className="flex gap-1" role="img" aria-label={"Level " + s.level + " of 3"}>
                      {[1, 2, 3].map((step) => (
                        <span key={step} className={"h-2 flex-1 border border-black " + (step <= s.level ? "bg-black" : "")} />
                      ))}
                    </div>
                    <p className="t-small mt-2 text-mute">{LEVELS[s.level]}</p>
                  </div>
                  <dl className="t-small col-span-12 grid content-start gap-2 lg:col-span-5">
                    {(
                      [
                        ["You have", s.have || "Nothing yet"],
                        ["Do next", s.next || s.gap],
                      ] as const
                    ).map(([term, text]) => (
                      <div key={term} className="grid grid-cols-[5.5rem_1fr] gap-3">
                        <dt className="text-mute">{term}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
