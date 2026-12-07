"use server";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type Skill = { id: string; name: string; next?: string; pm: number; fde: number; level: number; have: string; gap: string; proof: string };
export type Task = { id: string; title: string; doneWhen: string; status: "todo" | "doing" | "done"; count?: number; target?: number; proof: string };
export type Track = { id: string; name: string; priority: number; tasks: Task[] };
export type Progress = { totals: { pm: number; fde: number }; skills: Skill[]; tracks: Track[]; log: { date: string; text: string }[]; path?: { title: string; why: string; tasks: string[] }[]; moves?: { title: string; how: string }[] };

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
