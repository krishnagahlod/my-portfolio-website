import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageLink } from "@/components/Curtain";
import Glyph from "@/components/Glyph";
import { MumbaiTime } from "@/components/Hero";
import Shell from "@/components/Shell";
import ScrollWords from "@/components/ScrollWords";
import Toolkit from "@/components/Toolkit";
import { Lines } from "@/components/motion";
import { education, groups, highlights, person, projects } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: "Krishna Gahlod studies Chemical Engineering at IIT Bombay. Education, toolkit, and life outside product work: sport, campus life, community work and markets.",
  alternates: { canonical: "/about" },
};

const deepOf = (slug: string) => projects.find((p) => p.slug === slug)?.deep;

export default function About() {
  return (
    <Shell>
      <section className="pb-[clamp(5rem,11vw,10rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
        <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <h1 className="t-mega lg:col-span-5">
            <Lines onView={false} delay={0.45} lines={["About"]} />
          </h1>
          {/* The short facts, in place of a paragraph about myself */}
          <dl className="lg:col-span-7">
            <div className="rule grid grid-cols-12 gap-x-6 gap-y-1 py-4">
              <dt className="t-small col-span-12 pt-1.5 text-mute sm:col-span-3">Studying</dt>
              <dd className="col-span-12 sm:col-span-9">
                <p className="t-big font-medium">{education.school}</p>
                <p className="t-body mt-1 text-mute">{education.degree}</p>
                <p className="t-body text-mute">{education.minor}</p>
              </dd>
            </div>
            <div className="rule grid grid-cols-12 gap-x-6 gap-y-1 py-4">
              <dt className="t-small col-span-12 pt-1.5 text-mute sm:col-span-3">Building</dt>
              <dd className="t-big col-span-12 flex flex-wrap gap-x-6 gap-y-1 font-medium sm:col-span-9">
                <PageLink href="/work/golash" colour={deepOf("golash")} className="link">
                  Golash, as founder
                </PageLink>
                <PageLink href="/work/tarashio" colour={deepOf("tarashio")} className="link">
                  Tarashio, as CTO
                </PageLink>
              </dd>
            </div>
            <div className="rule grid grid-cols-12 gap-x-6 gap-y-1 py-4">
              <dt className="t-small col-span-12 pt-1.5 text-mute sm:col-span-3">Looking for</dt>
              <dd className="col-span-12 sm:col-span-9">
                <p className="t-big font-medium">{person.seeking}</p>
                <p className="t-body mt-1 text-mute">{person.ideal}</p>
              </dd>
            </div>
            <div className="rule grid grid-cols-12 gap-x-6 gap-y-1 py-4">
              <dt className="t-small col-span-12 pt-1.5 text-mute sm:col-span-3">Based in</dt>
              <dd className="col-span-12 sm:col-span-9">
                <p className="t-big font-medium">Mumbai, India</p>
                <p className="t-body mt-1 text-mute">
                  <MumbaiTime />
                </p>
              </dd>
            </div>
            <div className="rule" aria-hidden />
          </dl>
        </div>

        <div className="wrap mt-[clamp(5rem,11vw,10rem)]">
          <h2 className="t-lead text-mute">Why I build</h2>
          <ScrollWords text={person.why} className="t-huge mt-6 max-w-[24ch]" />
        </div>

        <div className="wrap mt-[clamp(5rem,11vw,10rem)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <h2 className="t-huge">
              <Lines lines={["Toolkit, and where", "it was used"]} />
            </h2>
            <p className="t-lead max-w-[34ch] text-mute">Point at an underlined tool to see the projects built with it, or at a project to see what it is made of.</p>
          </div>
          <div className="mt-[clamp(2rem,4vw,3.5rem)]">
            <Toolkit />
          </div>
        </div>

        <div className="wrap mt-[clamp(5rem,11vw,10rem)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <h2 className="t-huge">
              <Lines lines={["Outside the build"]} />
            </h2>
            <p className="t-lead max-w-[30ch] text-mute">Sport, campus life, community work and markets.</p>
          </div>
          <ul className="mt-[clamp(2rem,4vw,3.5rem)]">
            {highlights.map((h) => (
              <li key={h.text} className="rule">
                <div
                  tabIndex={0}
                  className="ledger-row grid grid-cols-12 items-center gap-x-6 gap-y-2 py-[clamp(1rem,1.8vw,1.5rem)]"
                  style={{ "--deep": groups[h.group].deep, "--bright": groups[h.group].bright } as CSSProperties}
                >
                  <Glyph name={h.glyph} className="ledger-num col-span-2 w-8 sm:w-10 md:col-span-1" />
                  <p className="col-span-10 text-[clamp(1.75rem,3.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums md:col-span-3">{h.n}</p>
                  <p className="ledger-sub t-body col-span-10 col-start-3 md:col-span-6 md:col-start-auto">{h.text}</p>
                  <p className="ledger-sub t-small col-span-10 col-start-3 font-medium md:col-span-2 md:col-start-auto md:text-right">{h.group}</p>
                </div>
              </li>
            ))}
            <li className="rule" aria-hidden />
          </ul>
        </div>
      </section>
    </Shell>
  );
}
