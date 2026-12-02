import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Glyph from "@/components/Glyph";
import Shell from "@/components/Shell";
import { Lines } from "@/components/motion";
import { education, groups, highlights, toolkit } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: "Krishna Gahlod studies Chemical Engineering at IIT Bombay. Education, toolkit, and life outside product work: sport, campus life, community work and markets.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <Shell>
      <section className="pb-[clamp(5rem,11vw,10rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
        <div className="wrap">
          <h1 className="t-mega">
            <Lines onView={false} delay={0.45} lines={["About"]} />
          </h1>
        </div>
          <div className="wrap mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-8 gap-y-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="t-small text-mute">Education</h3>
              <p className="t-big mt-4 font-medium">{education.school}</p>
              <p className="t-body mt-2 text-mute">{education.degree}</p>
              <p className="t-body text-mute">{education.minor}</p>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <h3 className="t-small text-mute">Toolkit</h3>
              <dl className="t-body mt-4">
                {toolkit.map((t) => (
                  <div key={t.group} className="rule grid grid-cols-4 gap-x-4 py-3">
                    <dt className="col-span-1 font-medium">{t.group}</dt>
                    <dd className="col-span-3 text-mute">{t.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

        <div className="h-[clamp(5rem,11vw,10rem)]" aria-hidden />
          <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <h2 className="t-huge">
              <Lines lines={["Outside the build"]} />
            </h2>
            <p className="t-lead max-w-[30ch] text-mute">Sport, campus life, community work and markets. The colour tells you which.</p>
          </div>

          {/* A quilt of tiles: the group sets the colour, and each tile turns over under the pointer */}
          <ul className="wrap mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <li
                key={h.text}
                className="tone tile flex flex-col justify-between gap-5 p-[clamp(0.85rem,1.8vw,1.75rem)] sm:min-h-[22rem] sm:gap-10"
                style={{ "--deep": groups[h.group].deep, "--bright": groups[h.group].bright } as CSSProperties}
              >
                <div className="flex items-start justify-between gap-4">
                  <Glyph name={h.glyph} className="w-10 sm:w-20" />
                  <p className="t-small font-medium">{h.group}</p>
                </div>
                <div>
                  <p className="text-[clamp(1.6rem,3.6vw,3.75rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">{h.n}</p>
                  <p className="mt-2 text-[0.8125rem] leading-snug sm:mt-3 sm:text-[1.0625rem] sm:leading-[1.6]">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>

      </section>
    </Shell>
  );
}
