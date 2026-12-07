"use client";

import { useState } from "react";
import { save, type Progress, type Task } from "./data";

const LEVELS = ["Not started", "Learning", "Can do it", "Proven in public"];
const STATUS = { todo: "To do", doing: "Doing", done: "Done" } as const;
const NEXT = { todo: "doing", doing: "done", done: "todo" } as const;
const field = "w-full border-b border-black/20 bg-transparent py-1 outline-none placeholder:text-dim focus:border-black";

/** How often a requirement appears in the job descriptions, as a bar. */
function Share({ n, of, label }: { n: number; of: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="t-small w-8 text-mute">{label}</span>
      <span className="h-1.5 flex-1 bg-black/10">
        <span className="block h-full bg-black" style={{ width: (n / of) * 100 + "%" }} />
      </span>
      <span className="t-small w-12 text-right tabular-nums text-mute">
        {n}/{of}
      </span>
    </div>
  );
}

export default function Board({ initial }: { initial: Progress }) {
  const [data, setData] = useState(initial);
  const [state, setState] = useState<"saved" | "saving" | "failed">("saved");
  const [note, setNote] = useState("");

  // Every change is written to the file on the laptop straight away.
  const change = (edit: (draft: Progress) => void) => {
    const next = structuredClone(data);
    edit(next);
    setData(next);
    setState("saving");
    save(next).then(
      () => setState("saved"),
      () => setState("failed"),
    );
  };
  const task = (draft: Progress, track: number, i: number) => draft.tracks[track].tasks[i];

  // A counted task follows its count: started at 1, done at its target.
  const step = (t: Task, by: number) => {
    t.count = Math.max(0, (t.count ?? 0) + by);
    t.status = t.target && t.count >= t.target ? "done" : t.count > 0 ? "doing" : "todo";
  };

  const all = data.tracks.flatMap((t) => t.tasks);
  const done = all.filter((t) => t.status === "done").length;
  const upNext = data.tracks
    .filter((t) => t.priority === 1)
    .flatMap((t) => t.tasks.filter((x) => x.status !== "done").slice(0, 1))
    .slice(0, 4);

  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="t-mega">Tracker</h1>
        <a href="/admin" className="link t-small">Back to where I stand</a>
        <p className="t-small text-mute" role="status">
          {done} of {all.length} tasks done · {state === "saved" ? "Saved on this laptop" : state === "saving" ? "Saving" : "Could not save. Is the admin folder there?"}
        </p>
      </header>

      <section className="mt-[clamp(2rem,5vw,4rem)] bg-black p-[clamp(1.25rem,2.4vw,2.5rem)] text-paper">
        <h2 className="t-small text-dim">Next up</h2>
        <ul className="mt-4 grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {upNext.map((t) => (
            <li key={t.id} className="t-body">
              <span className="text-dim">{t.id}</span> {t.title}
            </li>
          ))}
          {upNext.length === 0 && <li className="t-body">Every first-priority task is done.</li>}
        </ul>
      </section>

      <section className="mt-[clamp(4rem,8vw,7rem)]">
        <h2 className="t-huge">Role map</h2>
        <p className="t-body mt-3 max-w-[60ch] text-mute">What the job descriptions ask for, how often, and where I stand. PM is out of {data.totals.pm} product roles, FDE out of {data.totals.fde} forward deployed and applied AI roles.</p>
        <ul className="mt-8">
          {data.skills.map((s, i) => (
            <li key={s.id} className="rule grid grid-cols-12 gap-x-8 gap-y-4 py-6">
              <div className="col-span-12 lg:col-span-4">
                <h3 className="t-lead font-medium">{s.name}</h3>
                <div className="mt-3 grid gap-1.5">
                  <Share n={s.pm} of={data.totals.pm} label="PM" />
                  <Share n={s.fde} of={data.totals.fde} label="FDE" />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-3">
                <div className="flex gap-1" role="group" aria-label={"Level for " + s.name}>
                  {LEVELS.map((label, level) => (
                    <button key={label} type="button" title={label} aria-pressed={s.level === level} onClick={() => change((d) => void (d.skills[i].level = level))} className={"h-9 flex-1 border border-black text-sm tabular-nums transition-colors " + (level <= s.level ? "bg-black text-paper" : "hover:bg-black/10")}>
                      {level}
                    </button>
                  ))}
                </div>
                <p className="t-small mt-2 text-mute">{LEVELS[s.level]}</p>
              </div>
              <div className="t-small col-span-12 grid content-start gap-2 lg:col-span-5">
                {s.have && (
                  <p>
                    <span className="text-mute">Have: </span>
                    {s.have}
                  </p>
                )}
                {s.gap && (
                  <p>
                    <span className="text-mute">Gap: </span>
                    {s.gap}
                  </p>
                )}
                <input aria-label={"Proof link for " + s.name} placeholder="Proof link" defaultValue={s.proof} onBlur={(e) => e.target.value !== s.proof && change((d) => void (d.skills[i].proof = e.target.value))} className={field} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-[clamp(4rem,8vw,7rem)]">
        <h2 className="t-huge">Tasks</h2>
        {data.tracks.map((track, ti) => (
          <div key={track.id} className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-black pb-3">
              <h3 className="t-big font-medium">
                {track.id}. {track.name}
              </h3>
              <p className="t-small tabular-nums text-mute">
                Priority {track.priority} · {track.tasks.filter((t) => t.status === "done").length} of {track.tasks.length} done
              </p>
            </div>
            <ul>
              {track.tasks.map((t, i) => (
                <li key={t.id} className={"rule grid grid-cols-12 items-start gap-x-6 gap-y-3 py-5 first:border-t-0 " + (t.status === "done" ? "opacity-50" : "")}>
                  <button type="button" onClick={() => change((d) => void (task(d, ti, i).status = NEXT[t.status]))} className={"t-small col-span-4 h-9 border border-black px-3 text-left transition-colors sm:col-span-2 lg:col-span-1 " + (t.status === "done" ? "bg-black text-paper" : t.status === "doing" ? "bg-black/15" : "hover:bg-black/10")}>
                    {STATUS[t.status]}
                  </button>
                  <div className="col-span-12 sm:col-span-10 lg:col-span-6">
                    <p className="t-body">
                      <span className="text-mute">{t.id}</span> {t.title}
                    </p>
                    <p className="t-small mt-1 text-mute">Done when: {t.doneWhen}</p>
                  </div>
                  <div className="col-span-6 flex items-center gap-2 lg:col-span-2">
                    {t.count !== undefined && (
                      <>
                        <button type="button" aria-label={"One less for " + t.id} onClick={() => change((d) => step(task(d, ti, i), -1))} className="size-9 border border-black hover:bg-black/10">
                          −
                        </button>
                        <span className="t-body min-w-14 text-center tabular-nums">
                          {t.count}
                          {t.target ? "/" + t.target : ""}
                        </span>
                        <button type="button" aria-label={"One more for " + t.id} onClick={() => change((d) => step(task(d, ti, i), 1))} className="size-9 border border-black hover:bg-black/10">
                          +
                        </button>
                      </>
                    )}
                  </div>
                  <input aria-label={"Proof link for " + t.id} placeholder="Proof link or note" defaultValue={t.proof} onBlur={(e) => e.target.value !== t.proof && change((d) => void (task(d, ti, i).proof = e.target.value))} className={"t-small col-span-6 lg:col-span-3 " + field} />
                </li>
              ))}
            </ul>
            <form
              className="rule flex gap-3 pt-4"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem("title") as HTMLInputElement;
                const title = input.value.trim();
                if (!title) return;
                change((d) => void d.tracks[ti].tasks.push({ id: track.id + (track.tasks.length + 1) + "+", title, doneWhen: "You decide", status: "todo", proof: "" }));
                input.value = "";
              }}
            >
              <input name="title" aria-label={"New task in " + track.name} placeholder="Add a task" className={"t-small " + field} />
              <button type="submit" className="t-small border border-black px-4 hover:bg-black hover:text-paper">
                Add
              </button>
            </form>
          </div>
        ))}
      </section>

      <section className="mt-[clamp(4rem,8vw,7rem)]">
        <h2 className="t-huge">Log</h2>
        <form
          className="mt-6 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!note.trim()) return;
            // Local date, not UTC: a note written after midnight in India belongs to that day.
            change((d) => void d.log.unshift({ date: new Date().toLocaleDateString("en-CA"), text: note.trim() }));
            setNote("");
          }}
        >
          <textarea aria-label="New note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="What I did, what I learned, a score" className="t-body w-full border border-black/30 bg-transparent p-3 outline-none focus:border-black" />
          <button type="submit" className="t-small justify-self-start border border-black bg-black px-5 py-2 text-paper hover:bg-transparent hover:text-ink">
            Add note
          </button>
        </form>
        <ul className="mt-6">
          {data.log.map((entry, i) => (
            <li key={entry.date + i} className="rule grid grid-cols-12 gap-x-6 py-4">
              <p className="t-small col-span-12 tabular-nums text-mute sm:col-span-2">{entry.date}</p>
              <p className="t-body col-span-12 whitespace-pre-wrap sm:col-span-10">{entry.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
