import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { load } from "../../data";
import Player from "./Player";

export const metadata: Metadata = { title: "Lesson", robots: { index: false, follow: false } };

/** One lesson of the private course: the video or task, my notes, the quiz, and the tutor. Laptop only. */
export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await load();
  if (!data?.course?.modules.some((m) => m.lessons.some((l) => l.id === id))) notFound();
  return <Player key={id} course={data.course} id={id} />;
}
