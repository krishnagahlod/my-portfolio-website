"use server";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type Skill = { id: string; name: string; next?: string; pm: number; fde: number; level: number; have: string; gap: string; proof: string };
export type Task = { id: string; title: string; doneWhen: string; status: "todo" | "doing" | "done"; count?: number; target?: number; proof: string };
export type Track = { id: string; name: string; priority: number; tasks: Task[] };
export type Lesson = { id: string; kind: "watch" | "read" | "do" | "build"; title: string; url?: string; by?: string; time?: string; note?: string; done?: boolean };
export type Module = { id: string; title: string; goal: string; why: string; proof: string; always?: boolean; lessons: Lesson[] };
export type Course = { intro: string; modules: Module[]; paidNote: string; paid: { name: string; by: string; url: string; cost: string; gives: string; verdict: string }[] };
export type Progress = { totals: { pm: number; fde: number }; skills: Skill[]; tracks: Track[]; log: { date: string; text: string }[]; course?: Course; moves?: { title: string; how: string }[] };

// The data sits one folder above the repository, so it can never be committed or deployed.
const file = path.join(process.cwd(), "..", "admin", "progress.json");

// This page is a private tool for the laptop. A deployed build must never read or write it.
const local = () => process.env.NODE_ENV === "development";

export async function load(): Promise<Progress | null> {
  if (!local()) return null;
  return JSON.parse(await readFile(file, "utf8"));
}

export async function save(next: Progress) {
  if (!local()) throw new Error("Not available");
  if (!Array.isArray(next?.skills) || !Array.isArray(next?.tracks) || !Array.isArray(next?.log)) throw new Error("Unexpected shape");
  await writeFile(file, JSON.stringify(next, null, 2) + "\n");
}

/** Ticks one lesson. It reads the file again first, so it cannot undo a change made on the tracker page. */
export async function tick(moduleId: string, lessonId: string, done: boolean) {
  if (!local()) throw new Error("Not available");
  const data: Progress = JSON.parse(await readFile(file, "utf8"));
  const lesson = data.course?.modules.find((m) => m.id === moduleId)?.lessons.find((l) => l.id === lessonId);
  if (!lesson) throw new Error("No such lesson");
  lesson.done = done === true;
  await writeFile(file, JSON.stringify(data, null, 2) + "\n");
}
