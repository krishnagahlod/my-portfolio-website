"use client";

import { useEffect, useRef, useState } from "react";
import { ask, keepNotes, mark, quizScore, tick, type Course, type Lesson, type Turn } from "../../data";

export const KIND = { watch: "Watch", read: "Read", do: "Do", build: "Build", quiz: "Quiz", explain: "Marked answer" } as const;
const button = "t-small border border-black px-4 py-2 hover:bg-black hover:text-paper disabled:opacity-40";
const solid = "t-small border border-black bg-black px-5 py-2 text-paper hover:bg-transparent hover:text-ink disabled:opacity-40";
const QUICK = ["Explain this topic simply, with one example", "Quiz me on this, one question at a time", "How does this come up in interviews for my target roles?"];

/** A YouTube video or playlist plays inside the page. Anything else opens in a new tab. */
const embed = (url?: string) => {
  const list = url?.match(/youtube\.com\/playlist\?list=([\w-]+)/);
  if (list) return "https://www.youtube-nocookie.com/embed/videoseries?list=" + list[1];
  const video = url?.match(/youtube\.com\/(?:watch\?v=|shorts\/)([\w-]+)/);
  return video ? "https://www.youtube-nocookie.com/embed/" + video[1] : null;
};

/** Text with its web addresses turned into links. */
export function Linked({ text }: { text: string }) {
  return text.split(/(https?:\/\/\S+?)(?=[.,]?(?:\s|$))/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noreferrer" className="link break-all">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** The fallback after a weak quiz or marked answer: the lessons to go back over. */
function Back({ lead, ids, all }: { lead: string; ids: string[]; all: Lesson[] }) {
  const lessons = [...new Set(ids)].flatMap((id) => all.find((l) => l.id === id) ?? []);
  if (!lessons.length) return null;
  return (
    <div className="mt-5 border border-black p-4">
      <p className="t-body font-medium">{lead}</p>
      <ul className="mt-2 grid gap-1">
        {lessons.map((l) => (
          <li key={l.id} className="t-body">
            <a href={"/admin/course/" + l.id} className="link">
              {KIND[l.kind]}: {l.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Quiz({ lesson, all, onPass, onAsk }: { lesson: Lesson; all: Lesson[]; onPass: () => void; onAsk: (question: string) => void }) {
  const questions = lesson.quiz ?? [];
  const [picked, setPicked] = useState<(number | undefined)[]>([]);
  const [checked, setChecked] = useState(false);
  // The order the options are shown in. It changes on every retake, so a pass cannot come from remembering positions.
  const [order, setOrder] = useState(() => questions.map((q) => q.options.map((_, o) => o)));
  const retake = () => {
    setOrder(order.map((o) => o.map((n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(([, n]) => n)));
    setPicked([]);
    setChecked(false);
  };
  const [best, setBest] = useState(lesson.score ?? 0);
  const correct = questions.filter((q, i) => picked[i] === q.answer).length;
  const pass = Math.ceil(questions.length * 0.8);
  const missed = questions.filter((q, i) => picked[i] !== q.answer);

  const check = () => {
    setChecked(true);
    setBest(Math.max(best, correct));
    quizScore(lesson.id, correct).then(() => correct >= pass && onPass());
  };

  return (
    <div>
      <p className="t-small text-mute">
        {questions.length} questions · {pass} to pass · best so far {best} of {questions.length}
      </p>
      <ol className="mt-4">
        {questions.map((q, i) => (
          <li key={q.q} className="rule py-5">
            <fieldset disabled={checked}>
              <legend className="t-body font-medium">
                {i + 1}. {q.q}
              </legend>
              <div className="mt-3 grid gap-2">
                {order[i].map((o) => (
                  <label key={o} className={"t-body flex cursor-pointer items-start gap-3 border px-3 py-2 " + (checked && o === q.answer ? "border-black bg-black text-paper" : checked && picked[i] === o ? "border-black line-through" : "border-black/20")}>
                    <input type="radio" name={"q" + i} checked={picked[i] === o} onChange={() => setPicked((p) => Object.assign([...p], { [i]: o }))} className="mt-1.5 accent-black" />
                    <span>{q.options[o]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {checked && (
              <p className="t-small mt-3">
                <span className="font-medium">{picked[i] === q.answer ? "Right. " : "Not quite. "}</span>
                <span className="text-mute">{q.why}</span>
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="rule flex flex-wrap items-center gap-4 pt-5" role="status">
        {checked ? (
          <>
            <p className="t-lead font-medium">
              {correct} of {questions.length}. {correct >= pass ? "Passed." : "Not passed yet: read the explanations and try again."}
            </p>
            <button type="button" className={button} onClick={retake}>
              Try again
            </button>
            {correct < pass && (
              <button type="button" className={button} onClick={() => onAsk("I have checked my quiz answers and seen the right ones. Explain the idea behind each question I got wrong, simply, with one example each:\n" + missed.map((q) => "- " + q.q).join("\n"))}>
                Ask the tutor to explain what I missed
              </button>
            )}
          </>
        ) : (
          <button type="button" className={solid} disabled={questions.some((_, i) => picked[i] === undefined)} onClick={check}>
            Check my answers
          </button>
        )}
      </div>
      {checked && correct < pass && (
        <Back
          all={all}
          ids={missed.flatMap((q) => q.review ?? [])}
          lead={correct < questions.length / 2 ? "Under half. Go through these again before another attempt, they cover what you missed:" : "Close. These cover the questions you missed:"}
        />
      )}
    </div>
  );
}

function Explain({ lesson, all, onPass }: { lesson: Lesson; all: Lesson[]; onPass: () => void }) {
  const [answer, setAnswer] = useState(lesson.answer ?? "");
  const box = useRef<HTMLTextAreaElement>(null);
  const [result, setResult] = useState(lesson.feedback ? { score: lesson.score ?? 0, feedback: lesson.feedback } : null);
  const [state, setState] = useState<"idle" | "marking" | string>("idle");

  const send = () => {
    setState("marking");
    // The box is read directly, so text that arrived before the page was ready still counts.
    mark(lesson.id, box.current?.value ?? answer).then(
      (r) => (setResult(r), setState("idle"), r.score >= 4 && onPass()),
      (e: Error) => setState(e.message),
    );
  };

  return (
    <div>
      <p className="t-small text-mute">Write it as you would say it. The tutor marks it out of 5 against a fixed list of points; 4 passes. You can rewrite and send it again.</p>
      <textarea ref={box} aria-label="My answer" defaultValue={answer} onChange={(e) => setAnswer(e.target.value)} rows={9} className="t-body mt-4 w-full border border-black/30 bg-transparent p-3 outline-none focus:border-black" />
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <button type="button" className={solid} disabled={state === "marking"} onClick={send}>
          {state === "marking" ? "Marking" : "Get it marked"}
        </button>
        <span className="t-small text-mute">{answer.trim() ? answer.trim().split(/\s+/).length : 0} words</span>
        {state !== "idle" && state !== "marking" && (
          <span className="t-small" role="alert">
            {state}
          </span>
        )}
      </div>
      {result && (
        <div className="rule mt-6 pt-5" role="status">
          <p className="t-lead font-medium">
            {result.score} of 5. {result.score >= 4 ? "Passed." : "Not passed yet."}
          </p>
          <p className="t-body mt-3 whitespace-pre-line text-mute">{result.feedback}</p>
          {result.score < 4 && <Back all={all} ids={lesson.review ?? []} lead={result.score <= 2 ? "Go through these again, then rewrite it from a blank box:" : "Nearly there. Check these, then fix the missing point:"} />}
        </div>
      )}
    </div>
  );
}

function Tutor({ lessonId, nudge }: { lessonId: string; nudge: { text: string } | null }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "thinking" | string>("idle");

  const send = (content: string) => {
    if (!content.trim() || state === "thinking") return;
    const next: Turn[] = [...turns, { role: "user", content: content.trim() }];
    setTurns(next);
    setText("");
    setState("thinking");
    ask(lessonId, next).then(
      (reply) => (setTurns([...next, { role: "assistant", content: reply }]), setState("idle")),
      (e: Error) => setState(e.message),
    );
  };

  // A question sent from the quiz ("explain what I missed").
  useEffect(() => {
    if (nudge) send(nudge.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nudge]);

  return (
    <section id="tutor" className="scroll-mt-24 border border-black p-5" aria-label="Tutor">
      <h2 className="t-lead font-medium">Ask the tutor</h2>
      <p className="t-small mt-1 text-mute">It knows which lesson is open. It has not watched the video, and it can be wrong: check anything that matters.</p>
      {turns.length === 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK.map((q) => (
            <button key={q} type="button" className={button} onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 grid gap-4" aria-live="polite">
        {turns.map((t, i) => (
          <div key={i} className={t.role === "user" ? "ml-auto max-w-[80%] bg-black px-4 py-2 text-paper" : "max-w-[90%]"}>
            <p className="t-body whitespace-pre-line">{t.content}</p>
          </div>
        ))}
        {state === "thinking" && <p className="t-small text-mute">Thinking</p>}
        {state !== "idle" && state !== "thinking" && (
          <p className="t-small" role="alert">
            {state}
          </p>
        )}
      </div>
      <form
        className="mt-4 flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
      >
        <input aria-label="Question for the tutor" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything about this lesson" className="t-body w-full border-b border-black/30 bg-transparent py-2 outline-none placeholder:text-dim focus:border-black" />
        <button type="submit" className={button} disabled={!text.trim() || state === "thinking"}>
          Ask
        </button>
      </form>
    </section>
  );
}

export default function Player({ course, id }: { course: Course; id: string }) {
  const all = course.modules.flatMap((m) => m.lessons);
  const at = all.findIndex((l) => l.id === id);
  const lesson = all[at];
  const mod = course.modules.find((m) => m.lessons.includes(lesson))!;
  const next = all[at + 1];
  const previous = all[at - 1];
  const [done, setDone] = useState(!!lesson.done);
  const [saved, setSaved] = useState<"" | "Saved" | "Could not save">("");
  const [nudge, setNudge] = useState<{ text: string } | null>(null);
  const core = (lessons: Lesson[]) => lessons.filter((l) => !l.optional);
  const frame = embed(lesson.url);
  const auto = lesson.kind === "quiz" || lesson.kind === "explain";
  const go = (to?: Lesson) => location.assign(to ? "/admin/course/" + to.id : "/admin/course");

  const finish = () => tick(lesson.id, true).then(() => go(next), () => setSaved("Could not save"));

  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <div className="grid grid-cols-12 gap-x-10 gap-y-10">
        <aside className="order-last col-span-12 lg:order-first lg:col-span-3">
          <a href="/admin/course" className="link t-small">
            All modules
          </a>
          <nav aria-label="Lessons" className="mt-4 lg:sticky lg:top-24 lg:max-h-[75vh] lg:overflow-y-auto">
            {course.modules.map((m) => (
              <details key={m.id} open={m === mod} className="rule py-3">
                <summary className="t-small cursor-pointer font-medium">
                  {m.title}{" "}
                  <span className="font-normal tabular-nums text-mute">
                    {core(m.lessons).filter((l) => l.done).length}/{core(m.lessons).length}
                  </span>
                </summary>
                <ol className="mt-2 grid gap-1">
                  {m.lessons.map((l) => (
                    <li key={l.id}>
                      <a href={"/admin/course/" + l.id} aria-current={l.id === id ? "page" : undefined} className={"t-small grid grid-cols-[1rem_1fr] gap-2 px-2 py-1 " + (l.id === id ? "bg-black text-paper" : "hover:bg-black/10")}>
                        <span aria-hidden>{(l.id === id ? done : l.done) ? "●" : "○"}</span>
                        <span>
                          <span className={l.id === id ? "" : "text-mute"}>{KIND[l.kind]}: </span>
                          {l.title}
                          {l.optional ? " (optional)" : ""}
                          <span className="sr-only">{l.done ? ", done" : ""}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </nav>
        </aside>

        <div className="col-span-12 lg:col-span-9">
          <p className="t-small text-mute">
            {mod.title} · {KIND[lesson.kind]} · lesson {mod.lessons.indexOf(lesson) + 1} of {mod.lessons.length}
            {lesson.optional ? " · Optional" : ""}
            {done ? " · Done" : ""}
          </p>
          <h1 className="t-huge mt-2 max-w-[24ch]">{lesson.title}</h1>
          {(lesson.by || lesson.time) && <p className="t-small mt-2 text-mute">{[lesson.by, lesson.time].filter(Boolean).join(" · ")}</p>}
          {lesson.note && (
            <p className={"mt-4 max-w-[70ch] " + (lesson.kind === "explain" ? "t-lead" : "t-body text-mute")}>
              <Linked text={lesson.note} />
            </p>
          )}

          <div className="mt-6">
            {frame && <iframe src={frame} title={lesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="aspect-video w-full border border-black bg-black" />}
            {lesson.url && (
              <p className="mt-3">
                <a href={lesson.url} target="_blank" rel="noreferrer" className={frame ? "link t-small" : solid + " inline-block"}>
                  {frame ? "Open on YouTube if it does not play here" : lesson.kind === "read" ? "Open the reading in a new tab" : "Open it in a new tab"}
                </a>
              </p>
            )}
            {lesson.kind === "quiz" && (
              <Quiz
                lesson={lesson}
                all={all}
                onPass={() => setDone(true)}
                onAsk={(question) => {
                  setNudge({ text: question });
                  document.getElementById("tutor")?.scrollIntoView();
                }}
              />
            )}
            {lesson.kind === "explain" && <Explain lesson={lesson} all={all} onPass={() => setDone(true)} />}
          </div>

          <div className="rule mt-8 flex flex-wrap items-center gap-3 pt-5">
            {previous && (
              <button type="button" className={button} onClick={() => go(previous)}>
                Previous
              </button>
            )}
            {auto || done ? (
              <button type="button" className={done ? solid : button} onClick={() => go(next)}>
                {next ? "Next lesson" : "Back to the course"}
              </button>
            ) : (
              <button type="button" className={solid} onClick={finish}>
                {next ? "Mark done and continue" : "Mark done"}
              </button>
            )}
            {lesson.optional && !done && next && (
              <button type="button" className={button} onClick={() => go(next)}>
                Skip, it is optional
              </button>
            )}
            {done && !auto && (
              <button type="button" className={button} onClick={() => tick(lesson.id, false).then(() => setDone(false))}>
                Mark not done
              </button>
            )}
          </div>

          <section className="mt-10">
            <label htmlFor="mine" className="t-lead font-medium">
              My notes
            </label>
            <span className="t-small ml-3 text-mute" role="status">
              {saved}
            </span>
            <textarea
              id="mine"
              defaultValue={lesson.mine ?? ""}
              rows={5}
              placeholder="What I want to remember from this lesson. Saved when I click outside the box."
              onBlur={(e) => e.target.value !== (lesson.mine ?? "") && keepNotes(lesson.id, e.target.value).then(() => setSaved("Saved"), () => setSaved("Could not save"))}
              className="t-body mt-3 w-full border border-black/30 bg-transparent p-3 outline-none placeholder:text-dim focus:border-black"
            />
          </section>

          <div className="mt-10">
            <Tutor lessonId={lesson.id} nudge={nudge} />
          </div>
        </div>
      </div>
    </main>
  );
}
