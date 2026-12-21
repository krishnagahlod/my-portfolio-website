"use client";

import { useState } from "react";
import { tick, type Course as CourseData } from "../data";

const KIND = { watch: "Watch", read: "Read", do: "Do", build: "Build" } as const;

export default function Course({ initial }: { initial: CourseData }) {
  const [course, setCourse] = useState(initial);
  const [failed, setFailed] = useState(false);

  // Only the one tick is sent, so the tracker page open in another tab is never overwritten.
  const toggle = (m: number, l: number) => {
    const next = structuredClone(course);
    const lesson = next.modules[m].lessons[l];
    lesson.done = !lesson.done;
    setCourse(next);
    tick(next.modules[m].id, lesson.id, lesson.done).then(
      () => setFailed(false),
      () => setFailed(true),
    );
  };

  const steps = course.modules.filter((m) => !m.always);
  const here = steps.find((m) => m.lessons.some((l) => !l.done));
  const upNext = here?.lessons.find((l) => !l.done);
  const total = steps.flatMap((m) => m.lessons);

  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="t-mega">Course</h1>
        <p className="t-small text-mute" role="status">
          {total.filter((l) => l.done).length} of {total.length} done{failed ? " · Could not save. Is the admin folder there?" : ""} ·{" "}
          <a href="/admin" className="link">
            Where I stand
          </a>
        </p>
      </header>
      <p className="t-body mt-4 max-w-[62ch] text-mute">{course.intro}</p>

      {here && upNext && (
        <a href={"#" + here.id} className="mt-[clamp(2rem,4vw,3.5rem)] block bg-black p-[clamp(1.25rem,2.4vw,2.5rem)] text-paper">
          <p className="t-small text-dim">Continue</p>
          <p className="t-lead mt-2 font-medium">
            {KIND[upNext.kind]}: {upNext.title}
          </p>
          <p className="t-small mt-1 text-dim">{here.title}</p>
        </a>
      )}

      {course.modules.map((m, mi) => {
        const done = m.lessons.filter((l) => l.done).length;
        return (
          <section key={m.id} id={m.id} className="mt-[clamp(3.5rem,7vw,6rem)] scroll-mt-24">
            <div className="grid grid-cols-12 gap-x-8 gap-y-3">
              <div className="col-span-12 lg:col-span-8">
                <p className="t-small text-mute">{m.always ? "Every day" : "Module " + (steps.indexOf(m) + 1)}</p>
                <h2 className="t-huge mt-1">{m.title}</h2>
                <p className="t-body mt-3 max-w-[62ch]">{m.goal}</p>
                <p className="t-small mt-2 max-w-[70ch] text-mute">{m.why}</p>
              </div>
              <div className="col-span-12 self-end lg:col-span-4">
                <div className="h-2 border border-black" role="img" aria-label={done + " of " + m.lessons.length + " done"}>
                  <div className="h-full bg-black" style={{ width: (done / m.lessons.length) * 100 + "%" }} />
                </div>
                <p className="t-small mt-2 tabular-nums text-mute">
                  {done} of {m.lessons.length} done
                </p>
              </div>
            </div>
            <ol className="mt-6">
              {m.lessons.map((l, li) => (
                <li key={l.id} className={"rule grid grid-cols-[1.75rem_4.5rem_1fr] items-start gap-x-3 py-4 " + (l.done ? "text-mute" : "")}>
                  <input type="checkbox" checked={!!l.done} onChange={() => toggle(mi, li)} aria-label={"Done: " + l.title} className="mt-1 size-5 accent-black" />
                  <span className="t-small pt-0.5 text-mute">{KIND[l.kind]}</span>
                  <div>
                    <p className="t-body">
                      {l.url ? (
                        <a href={l.url} target="_blank" rel="noreferrer" className="link">
                          {l.title}
                        </a>
                      ) : (
                        l.title
                      )}
                    </p>
                    {(l.by || l.time) && <p className="t-small text-mute">{[l.by, l.time].filter(Boolean).join(" · ")}</p>}
                    {l.note && (
                      <p className="t-small mt-1 text-mute">
                        {l.note.split(/(https?:\/\/\S+?)(?=[.,]?(?:\s|$))/).map((part, i) =>
                          i % 2 ? (
                            <a key={i} href={part} target="_blank" rel="noreferrer" className="link break-all">
                              {part}
                            </a>
                          ) : (
                            part
                          ),
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="t-small rule pt-4">
              <span className="text-mute">You finish with: </span>
              {m.proof}
            </p>
          </section>
        );
      })}

      <section className="mt-[clamp(3.5rem,7vw,6rem)]">
        <h2 className="t-huge">Paid options</h2>
        <p className="t-body mt-3 max-w-[62ch] text-mute">{course.paidNote}</p>
        <ul className="mt-6">
          {course.paid.map((p) => (
            <li key={p.name} className="rule grid grid-cols-12 gap-x-8 gap-y-2 py-5">
              <div className="col-span-12 lg:col-span-4">
                <a href={p.url} target="_blank" rel="noreferrer" className="link t-lead font-medium">
                  {p.name}
                </a>
                <p className="t-small text-mute">{p.by}</p>
              </div>
              <p className="t-small col-span-12 tabular-nums lg:col-span-2">{p.cost}</p>
              <div className="t-small col-span-12 grid gap-1 lg:col-span-6">
                <p>{p.gives}</p>
                <p className="text-mute">{p.verdict}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
