"use client";

import { useState } from "react";
import { dailyDone, signOut, tick, type Course as CourseData, type Lesson } from "../data";
import { KIND, Linked } from "./[id]/Player";

const result = (l: Lesson) => (l.score === undefined ? "" : l.kind === "quiz" ? `Best ${l.score} of ${l.quiz?.length}` : l.kind === "explain" ? `${l.score} of 5` : "");

/** The syllabus: every module and lesson in order, with progress. Each lesson opens in the player. */
export default function Course({ initial }: { initial: CourseData }) {
  const [course, setCourse] = useState(initial);
  const [failed, setFailed] = useState(false);

  // Only the one tick is sent, so the tracker page open in another tab is never overwritten.
  const toggle = (m: number, l: number) => {
    const next = structuredClone(course);
    const lesson = next.modules[m].lessons[l];
    lesson.done = !lesson.done;
    setCourse(next);
    tick(lesson.id, lesson.done).then(
      () => setFailed(false),
      () => setFailed(true),
    );
  };

  // Optional lessons are extra depth: they never count towards progress or hold up "continue".
  const core = (lessons: Lesson[]) => lessons.filter((l) => !l.optional);
  const steps = course.modules.filter((m) => !m.always);
  const here = steps.find((m) => core(m.lessons).some((l) => !l.done));
  const upNext = here && core(here.lessons).find((l) => !l.done);
  const total = core(course.modules.flatMap((m) => m.lessons));
  const done = total.filter((l) => l.done);
  // Dates are counted in India time, as the server does.
  const day = (back: number) => new Date(Date.now() + 5.5 * 36e5 - back * 864e5).toISOString().slice(0, 10);
  const weekAgo = day(7);
  const days = course.days ?? [];
  // The run of days in a row, ending today, or yesterday if today is still open.
  let streak = 0;
  for (let back = days.includes(day(0)) ? 0 : 1; days.includes(day(back)); back++) streak++;
  const setDaily = (done: boolean) =>
    dailyDone(done).then(
      (next) => (setCourse({ ...course, days: next }), setFailed(false)),
      () => setFailed(true),
    );
  const checks = total.filter((l) => l.kind === "quiz" || l.kind === "explain");

  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="t-mega">Course</h1>
        <p className="t-small text-mute" role="status">
          {failed ? "Could not save. Check the connection and try again. · " : ""}
          <a href="/admin" className="link">
            Where I stand
          </a>
          {" · "}
          <a href="/admin/tracker" className="link">
            Tracker
          </a>
          {" · "}
          <a href="/admin/backup" className="link">
            Download my data
          </a>
          {" · "}
          <button type="button" className="link" onClick={() => signOut()}>
            Sign out
          </button>
        </p>
      </header>
      <p className="t-body mt-4 max-w-[62ch] text-mute">{course.intro}</p>

      <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-px bg-black sm:grid-cols-3">
        {[
          [Math.round((done.length / total.length) * 100) + "%", `${done.length} of ${total.length} lessons done`],
          [String(done.filter((l) => (l.doneAt ?? "") >= weekAgo).length), "lessons in the last 7 days"],
          [checks.filter((l) => l.done).length + "/" + checks.length, "quizzes and marked answers passed"],
        ].map(([figure, label]) => (
          <li key={label} className="bg-paper p-5">
            <p className="t-huge tabular-nums">{figure}</p>
            <p className="t-small mt-1 text-mute">{label}</p>
          </li>
        ))}
      </ul>

      {here && upNext && (
        <a href={"/admin/course/" + upNext.id} className="mt-px block bg-black p-[clamp(1.25rem,2.4vw,2.5rem)] text-paper">
          <p className="t-small text-dim">Continue where I left off</p>
          <p className="t-lead mt-2 font-medium">
            {KIND[upNext.kind]}: {upNext.title}
          </p>
          <p className="t-small mt-1 text-dim">{here.title}</p>
        </a>
      )}

      <div className="mt-px flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border border-black p-[clamp(1.25rem,2.4vw,2.5rem)]">
        <div>
          <p className="t-small text-mute">Daily set: one case, three SQL questions, five aptitude or puzzle questions</p>
          <p className="t-lead mt-2 font-medium tabular-nums">
            {streak} {streak === 1 ? "day" : "days"} in a row · {days.length} in all
          </p>
          <p className="mt-3 flex gap-1" role="img" aria-label={"Done on " + days.filter((d) => d > day(14)).length + " of the last 14 days"}>
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} className={"size-3 border border-black " + (days.includes(day(13 - i)) ? "bg-black" : "")} />
            ))}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href="/admin/course/daily-14" className="link t-small">
            What the set is
          </a>
          <button type="button" className="t-small border border-black px-4 py-2 hover:bg-black hover:text-paper" onClick={() => setDaily(!days.includes(day(0)))}>
            {days.includes(day(0)) ? "Done today. Undo" : "I did today's set"}
          </button>
        </div>
      </div>

      {course.modules.map((m, mi) => {
        const size = core(m.lessons).length;
        const n = core(m.lessons).filter((l) => l.done).length;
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
                <div className="h-2 border border-black" role="img" aria-label={n + " of " + size + " done"}>
                  <div className="h-full bg-black" style={{ width: (n / size) * 100 + "%" }} />
                </div>
                <p className="t-small mt-2 tabular-nums text-mute">
                  {n} of {size} done
                </p>
              </div>
            </div>
            <ol className="mt-6">
              {m.lessons.map((l, li) => {
                const auto = l.kind === "quiz" || l.kind === "explain";
                return (
                  <li key={l.id} className={"rule grid grid-cols-[1.75rem_6.5rem_1fr] items-start gap-x-3 py-4 " + (l.done ? "text-mute" : "")}>
                    {/* A quiz or a marked answer is ticked by passing it, not by hand. */}
                    <input type="checkbox" checked={!!l.done} disabled={auto} onChange={() => toggle(mi, li)} aria-label={"Done: " + l.title} className="mt-1 size-5 accent-black" />
                    <span className="t-small pt-0.5 text-mute">{l.optional ? "Optional" : KIND[l.kind]}</span>
                    <div>
                      <p className="t-body">
                        <a href={"/admin/course/" + l.id} className="link">
                          {l.title}
                        </a>
                      </p>
                      {(l.by || l.time || result(l)) && <p className="t-small text-mute">{[l.by, l.time, result(l)].filter(Boolean).join(" · ")}</p>}
                      {l.note && l.kind !== "explain" && (
                        <p className="t-small mt-1 text-mute">
                          <Linked text={l.note} />
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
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
