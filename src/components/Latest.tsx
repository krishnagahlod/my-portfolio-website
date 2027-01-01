import type { CSSProperties } from "react";
import { projects, writing } from "@/content";
import { PageLink } from "./Curtain";
import { Lines } from "./motion";

/** The newest pieces of writing as full-width rows that fill with the colour of their project. */
export default function Latest() {
  return (
    <section data-section="Writing" className="wrap pb-[clamp(5rem,11vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 className="t-mega">
          <Lines lines={["What I found out"]} />
        </h2>
        <p className="t-lead">
          <PageLink href="/writing" className="link font-medium">
            All writing
          </PageLink>
        </p>
      </div>
      <ul className="mt-[clamp(2rem,4vw,3.5rem)]">
        {writing.slice(0, 3).map((w) => {
          const project = projects.find((p) => p.slug === w.project)!;
          return (
            <li key={w.slug} className="rule">
              <PageLink
                href={"/writing/" + w.slug}
                colour={project.deep}
                className="ledger-row grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-[clamp(1.25rem,2.4vw,2.25rem)]"
                style={{ "--deep": project.deep, "--bright": project.bright } as CSSProperties}
              >
                <h3 className="ledger-num t-big col-span-12 font-medium md:col-span-6">{w.title}</h3>
                <p className="ledger-sub t-body col-span-12 md:col-span-4">{w.summary}</p>
                <p className="ledger-sub t-small col-span-12 md:col-span-2 md:text-right">{project.name}</p>
              </PageLink>
            </li>
          );
        })}
        <li className="rule" aria-hidden />
      </ul>
    </section>
  );
}
