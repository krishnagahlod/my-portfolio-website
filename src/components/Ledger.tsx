import type { CSSProperties } from "react";
import { experience, leadership } from "@/content";
import { PageLink } from "./Curtain";
import { Lines } from "./motion";

/** The home page shows experience as a short ledger, one row per role. The full record, with its figures, is on /experience. */
export default function Ledger() {
  return (
    <section id="experience" className="wrap py-[clamp(5rem,11vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 className="t-mega">
          <Lines lines={["Experience"]} />
        </h2>
        <p className="t-lead max-w-[34ch] text-mute">Five roles, from consulting at Accenture to CTO at Tarashio. Each row opens the full record.</p>
      </div>

      <ol className="mt-[clamp(2.5rem,6vw,5rem)]">
        {experience.map((job, i) => (
          <li key={job.company} className="rule">
            <PageLink
              href="/experience"
              colour={job.deep}
              className="ledger-row grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-[clamp(1rem,2vw,1.75rem)]"
              style={{ "--deep": job.deep, "--bright": job.bright } as CSSProperties}
            >
              <span className="ledger-num t-small col-span-2 tabular-nums md:col-span-1">0{i + 1}</span>
              <span className="t-huge col-span-10 md:col-span-5">{job.company}</span>
              <span className="ledger-sub t-body col-span-10 col-start-3 md:col-span-4 md:col-start-auto">{job.role}</span>
              <span className="ledger-sub t-small col-span-10 col-start-3 md:col-span-2 md:col-start-auto md:text-right">{job.when}</span>
            </PageLink>
          </li>
        ))}
        <li className="rule" aria-hidden />
      </ol>

      <p className="t-lead mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap gap-x-8 gap-y-3 font-medium">
        <PageLink href="/experience" className="link">
          The full experience, with {leadership.length} positions of responsibility
        </PageLink>
        <PageLink href="/about" className="link">
          Education, toolkit and life outside work
        </PageLink>
      </p>
    </section>
  );
}
