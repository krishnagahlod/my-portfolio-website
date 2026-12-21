"use server";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type Skill = { id: string; name: string; next?: string; pm: number; fde: number; level: number; have: string; gap: string; proof: string };
export type Task = { id: string; title: string; doneWhen: string; status: "todo" | "doing" | "done"; count?: number; target?: number; proof: string };
export type Track = { id: string; name: string; priority: number; tasks: Task[] };
/** review: the lessons to go back over when the question is missed. */
export type Question = { q: string; options: string[]; answer: number; why: string; review?: string[] };
/** watch, read, do and build are ticked by hand. A quiz is done at 80%, and an explain answer is marked by the tutor and done at 4 of 5. */
export type Lesson = {
  id: string;
  kind: "watch" | "read" | "do" | "build" | "quiz" | "explain";
  title: string;
  url?: string;
  by?: string;
  time?: string;
  note?: string;
  done?: boolean;
  doneAt?: string;
  mine?: string; // my own notes on the lesson
  quiz?: Question[];
  rubric?: string; // what the tutor marks an explain answer against
  score?: number;
  answer?: string;
  feedback?: string;
  optional?: boolean; // extra depth: not counted in progress
  review?: string[]; // lessons to go back over when a marked answer does not pass
};
export type Module = { id: string; title: string; goal: string; why: string; proof: string; always?: boolean; lessons: Lesson[] };
/** days: the dates on which the daily set was done. */
export type Course = { intro: string; days?: string[]; modules: Module[]; paidNote: string; paid: { name: string; by: string; url: string; cost: string; gives: string; verdict: string }[] };
export type Progress = { totals: { pm: number; fde: number }; skills: Skill[]; tracks: Track[]; log: { date: string; text: string }[]; course?: Course; moves?: { title: string; how: string }[] };
export type Turn = { role: "user" | "assistant"; content: string };

// On the laptop the data is a file one folder above the repository, so it can never be committed or deployed.
const file = path.join(process.cwd(), "..", "admin", "progress.json");

// Hosted, it lives in a private Redis store (Upstash, through Vercel), reached over its REST interface.
const store = { url: process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL, token: process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN };

async function redis(...command: (string | number)[]) {
  const r = await fetch(store.url!, { method: "POST", headers: { Authorization: "Bearer " + store.token }, body: JSON.stringify(command), cache: "no-store" });
  if (!r.ok) throw new Error("The data store did not answer (" + r.status + ").");
  return (await r.json()).result;
}

const read = async (): Promise<Progress> => JSON.parse(store.url ? await redis("GET", "progress") : await readFile(file, "utf8"));
const write = (data: Progress) => (store.url ? redis("SET", "progress", JSON.stringify(data)) : writeFile(file, JSON.stringify(data, null, 2) + "\n"));

// These pages are private. On the laptop they are open; hosted, they need the password, and stay switched off until a password and a store are set.
const password = process.env.ADMIN_PASSWORD ?? "";
const hosted = password.length >= 12 && !!store.url;
const sign = (expires: string) => createHmac("sha256", password).update("admin:" + expires).digest("hex");
// Compared as hashes so the time taken says nothing about how much of a guess was right.
const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

async function allowed() {
  if (process.env.NODE_ENV === "development") return true;
  if (!hosted) return false;
  const [expires, mac] = ((await cookies()).get("admin")?.value ?? "").split(".");
  return !!mac && Number(expires) > Date.now() && same(mac, sign(expires));
}

/** Signs in on the hosted site. Eight wrong passwords lock the door for 15 minutes, for everyone. */
export async function signIn(form: FormData) {
  if (!hosted) throw new Error("Not available");
  const tries = await redis("INCR", "login-tries");
  if (tries === 1) await redis("EXPIRE", "login-tries", 900);
  if (tries > 8) redirect("/admin/login?e=locked");
  if (!same(String(form.get("password") ?? ""), password)) redirect("/admin/login?e=wrong");
  await redis("DEL", "login-tries");
  const expires = String(Date.now() + 30 * 864e5);
  (await cookies()).set("admin", expires + "." + sign(expires), { httpOnly: true, secure: true, sameSite: "lax", path: "/admin", maxAge: 30 * 86400 });
  redirect("/admin/course");
}

export async function signOut() {
  (await cookies()).delete({ name: "admin", path: "/admin" });
  redirect("/");
}

export async function load(): Promise<Progress | null> {
  if (!(await allowed())) {
    if (hosted) redirect("/admin/login");
    return null;
  }
  return read();
}

export async function save(next: Progress) {
  if (!(await allowed())) throw new Error("Not available");
  if (!Array.isArray(next?.skills) || !Array.isArray(next?.tracks) || !Array.isArray(next?.log)) throw new Error("Unexpected shape");
  // The tracker page never edits the course, so its copy may be stale: keep the one in the file.
  await write({ ...next, course: (await read()).course });
}

/** Changes one lesson. It reads the file again first, so it cannot undo a change made on another page. */
async function edit(lessonId: string, change: (lesson: Lesson) => void): Promise<Lesson> {
  if (!(await allowed())) throw new Error("Not available");
  const data = await read();
  const lesson = data.course?.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
  if (!lesson) throw new Error("No such lesson");
  change(lesson);
  await write(data);
  return lesson;
}

// The date in India, where the day changes five and a half hours before it does in UTC.
const today = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

const finish = (lesson: Lesson, done: boolean) => {
  lesson.done = done;
  if (done) lesson.doneAt ??= today();
  else delete lesson.doneAt;
};

/** Marks today's daily set as done, or not. Returns every day it was done. */
export async function dailyDone(done: boolean): Promise<string[]> {
  if (!(await allowed())) throw new Error("Not available");
  const data = await read();
  if (!data.course) throw new Error("No course");
  const days = new Set(data.course.days);
  if (done === true) days.add(today());
  else days.delete(today());
  data.course.days = [...days].sort();
  await write(data);
  return data.course.days;
}

export async function tick(lessonId: string, done: boolean) {
  await edit(lessonId, (l) => finish(l, done === true));
}

export async function keepNotes(lessonId: string, mine: string) {
  await edit(lessonId, (l) => void (l.mine = String(mine).slice(0, 20000)));
}

/** Records a quiz attempt: the best score is kept, and 80% passes. */
export async function quizScore(lessonId: string, correct: number) {
  await edit(lessonId, (l) => {
    const total = l.quiz?.length ?? 0;
    if (!total || !Number.isInteger(correct) || correct < 0 || correct > total) throw new Error("Not a quiz score");
    l.score = Math.max(l.score ?? 0, correct);
    if (l.score / total >= 0.8) finish(l, true);
  });
}

const MODEL = "openai/gpt-oss-120b";

async function llm(messages: { role: string; content: string }[], maxTokens: number): Promise<string> {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("The tutor is not set up: add GROQ_API_KEY to site/.env.local and restart the site.");
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, temperature: 0.3, max_tokens: maxTokens, messages }),
    signal: AbortSignal.timeout(60000),
  });
  if (r.status === 429) throw new Error("The tutor is busy (rate limit). Try again in a minute.");
  if (!r.ok) throw new Error("The tutor could not answer (" + r.status + ").");
  const text = (await r.json()).choices?.[0]?.message?.content;
  if (!text) throw new Error("The tutor sent an empty reply. Try again.");
  return text;
}

const LEARNER =
  "The learner is a final-year engineering student in India who has shipped several LLM products (RAG, agents, an eval suite) and is preparing for AI product manager, " +
  "forward deployed and deployment strategist roles. They are not preparing data structures and algorithms. They learn best from plain words and concrete examples.";

/** The tutor: answers questions about the lesson that is open. The conversation lives in the browser and is not saved. */
export async function ask(lessonId: string, turns: Turn[]): Promise<string> {
  if (!(await allowed())) throw new Error("Not available");
  const course = (await read()).course;
  const mod = course?.modules.find((m) => m.lessons.some((l) => l.id === lessonId));
  const lesson = mod?.lessons.find((l) => l.id === lessonId);
  if (!mod || !lesson) throw new Error("No such lesson");
  const clean = (Array.isArray(turns) ? turns : []).slice(-12).map((t) => ({ role: t.role === "assistant" ? "assistant" : "user", content: String(t.content).slice(0, 4000) }));
  if (!clean.length) throw new Error("Nothing to answer");
  const system =
    `You are a patient, direct tutor inside a private course. ${LEARNER}\n\n` +
    `MODULE: ${mod.title}. Goal: ${mod.goal}\nLESSON OPEN NOW (${lesson.kind}): ${lesson.title}${lesson.by ? " by " + lesson.by : ""}${lesson.url ? " (" + lesson.url + ")" : ""}\n` +
    (lesson.note ? `Course note on this lesson: ${lesson.note}\n` : "") +
    "\nRULES: Answer in plain words, short paragraphs, under 180 words unless asked for more. Give one concrete example when it helps. " +
    "You have not seen the video or article itself: teach the topic from what you know, and say so if asked what the video says. " +
    "If asked to quiz, ask ONE question at a time, wait for the answer, then say what was right, what was missing and the model answer. " +
    "If the lesson is a quiz or a marked answer, give hints and explain ideas but do not hand over the answer. " +
    "When a topic links to interviews, say how it is asked there. If you are not sure of a fact, say so. " +
    "Write plain text only: no markdown, no asterisks, no headings, no tables. For a list, start each line with a hyphen.";
  return llm([{ role: "system", content: system }, ...clean], 900);
}

/** Marks a written answer against the lesson's rubric: a score out of 5 and feedback, both saved. 4 or more passes. */
export async function mark(lessonId: string, answer: string): Promise<{ score: number; feedback: string }> {
  if (!(await allowed())) throw new Error("Not available");
  const text = String(answer).trim().slice(0, 6000);
  if (text.length < 40) throw new Error("Write a fuller answer first.");
  const lesson = (await read()).course?.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
  if (!lesson?.rubric) throw new Error("This lesson is not a marked answer");
  const reply = await llm(
    [
      {
        role: "system",
        content:
          `You mark one written answer in a private course. ${LEARNER}\nBe honest and specific: a generous mark does not help them. ` +
          'Reply with JSON only: {"score": 1 to 5, "good": "one or two sentences on what works", "missing": "one or two sentences on what is missing or wrong", "better": "a model answer in under 120 words"}. ' +
          "5 means every rubric point is met clearly; 4 means one small gap; 3 means the idea is right but a rubric point is missing; 2 means vague or partly wrong; 1 means it does not answer the question.",
      },
      { role: "user", content: `QUESTION:\n${lesson.note}\n\nRUBRIC (what a full answer contains):\n${lesson.rubric}\n\nANSWER TO MARK:\n${text}` },
    ],
    900,
  );
  let parsed: { score?: unknown; good?: unknown; missing?: unknown; better?: unknown };
  try {
    parsed = JSON.parse(reply.match(/\{[\s\S]*\}/)?.[0] ?? "");
  } catch {
    throw new Error("The tutor's marking could not be read. Try again.");
  }
  const score = Math.round(Number(parsed.score));
  if (!(score >= 1 && score <= 5)) throw new Error("The tutor's marking could not be read. Try again.");
  const feedback = [`What works: ${parsed.good ?? ""}`, `What is missing: ${parsed.missing ?? ""}`, `A stronger answer: ${parsed.better ?? ""}`].join("\n\n");
  await edit(lessonId, (l) => {
    l.answer = text;
    l.feedback = feedback;
    l.score = score;
    if (score >= 4) finish(l, true);
  });
  return { score, feedback };
}
