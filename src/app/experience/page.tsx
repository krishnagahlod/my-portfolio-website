import type { Metadata } from "next";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles at Accenture, Gnaan U, Tarashio, Hinduja Group and EdMe, and the positions of responsibility Krishna Gahlod has held at IIT Bombay.",
  alternates: { canonical: "/experience" },
};

/** The full record: every role with its figures, then the positions of responsibility. */
export default function ExperiencePage() {
  return (
    <Shell>
      <h1 className="sr-only">Experience</h1>
      <Experience />
      <div className="h-[clamp(4rem,9vw,8rem)]" aria-hidden />
      <Leadership />
    </Shell>
  );
}
