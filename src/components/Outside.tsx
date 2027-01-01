import type { CSSProperties } from "react";
import { education, groups, highlights, toolkit } from "@/content";
import Glyph from "./Glyph";
import { Lines } from "./motion";

/** Life outside product work as a quilt of coloured tiles, then education and the toolkit. */
export default function Outside() {
  return (
    <section data-section="Outside the build" className="py-[clamp(5rem,11vw,10rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 className="t-mega">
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

      <div className="wrap mt-[clamp(4rem,8vw,7rem)] grid gap-x-8 gap-y-12 md:grid-cols-12">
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
    </section>
  );
}
