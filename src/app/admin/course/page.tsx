import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { load } from "../data";
import Course from "./Course";

export const metadata: Metadata = { title: "Course", robots: { index: false, follow: false } };

/** The private course: modules in order, each a list of things to watch, read, do and build. Laptop only, like the tracker. */
export default async function CoursePage() {
  const data = await load();
  if (!data?.course) notFound();
  return <Course initial={data.course} />;
}
