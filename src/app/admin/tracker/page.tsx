import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Board from "../Board";
import { load } from "../data";

export const metadata: Metadata = { title: "Tracker", robots: { index: false, follow: false } };

/** A private progress tracker. It exists only when the site runs on the laptop: a deployed build answers "not found". */
export default async function Admin() {
  const data = await load();
  if (!data) notFound();
  return <Board initial={data} />;
}
