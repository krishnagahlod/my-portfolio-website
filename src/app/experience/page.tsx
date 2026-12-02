import type { Metadata } from "next";
import Shell from "@/components/Shell";
import type { CSSProperties } from "react";
import { PageLink } from "@/components/Curtain";
import Timeline from "@/components/Timeline";
import { Lines } from "@/components/motion";
import { experience, groups, leadership } from "@/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles at Accenture, Gnaan U, Tarashio, Hinduja Group and EdMe, and the positions of responsibility Krishna Gahlod has held at IIT Bombay, on one time line.",
  alternates: { canonical: "/experience" },
};

const tone = (name: string) => experience.find((j) => j.company === name) ?? leadership.find((r) => r.title === name)!;

// Each line restates something already on the site, next to the role or group it came from.
const recognition = [
  { what: "Letter of Recommendation", from: "Chief Sustainability Officer of the $40B+ Hinduja Group", n: "CSO", ...tone("Hinduja Group") },
  { what: "Special Recognition by the Dean", from: "Given to 3 of the 45 mentors in the Student Mentorship Program", n: "3 of 45", ...tone("ISMP and DAMP Mentor") },
  { what: "Hostel Sophomore of the Year", from: "One of 200+ residents, for 5+ inter-hostel General Championships and work as Design Secretary", n: "1 of 200+", ...groups.Campus },
  { what: "Inter-IIT athletics camp team", from: "One of 28 athletes selected through institute-wide trials, in the 200 m sprint", n: "1 of 28", ...groups.Sport },
];

export default function ExperiencePage() {
  return (
    <Shell>
      <Timeline />

      <section className="wrap pb-[clamp(5rem,11vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="t-huge">
            <Lines lines={["Recognition"]} />
          </h2>
          <p className="t-lead max-w-[34ch] text-mute">What other people said about the work, in their own decisions.</p>
        </div>
        <ul className="mt-[clamp(2rem,4vw,3.5rem)]">
          {recognition.map((r) => (
            <li key={r.what} className="rule">
              <div tabIndex={0} className="ledger-row grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-[clamp(1rem,1.8vw,1.5rem)]" style={{ "--deep": r.deep, "--bright": r.bright } as CSSProperties}>
                <p className="ledger-num col-span-12 text-[clamp(1.75rem,3.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums md:col-span-3">{r.n}</p>
                <p className="t-big col-span-12 font-medium md:col-span-4">{r.what}</p>
                <p className="ledger-sub t-body col-span-12 md:col-span-5">{r.from}</p>
              </div>
            </li>
          ))}
          <li className="rule" aria-hidden />
        </ul>

        <div className="mt-[clamp(4rem,8vw,7rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <p className="t-huge max-w-[16ch]">The same record, on one page.</p>
          <p className="t-lead flex flex-wrap gap-x-8 gap-y-3 font-medium">
            <PageLink href="/resume" className="link">
              Pick a résumé by role
            </PageLink>
            <PageLink href="/work" className="link">
              See the projects
            </PageLink>
          </p>
        </div>
      </section>
    </Shell>
  );
}
