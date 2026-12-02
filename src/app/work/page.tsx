import type { Metadata } from "next";
import Cover from "@/components/Cover";
import { PageLink } from "@/components/Curtain";
import { Lines } from "@/components/motion";
import { projects } from "@/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Every project by Krishna Gahlod in one place: AI products, campus platforms and the company behind them, each with a case study.",
  alternates: { canonical: "/work" },
};

/** Every case study on one page, so no project is more than one click away. */
export default function Work() {
  return (
    <div className="wrap min-h-screen bg-black pb-[clamp(4rem,9vw,8rem)] pt-[clamp(6.5rem,10vw,8.5rem)] text-paper">
      <p className="t-small text-dim">{projects.length} projects, each with a case study</p>
      <h1 className="t-mega mt-4">
        <Lines onView={false} delay={0.45} lines={["All work"]} />
      </h1>
      <ul className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-8 gap-y-[clamp(3rem,6vw,5rem)] md:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <PageLink href={`/work/${p.slug}`} colour={p.deep} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]" style={{ background: p.deep }}>
                <Cover project={p} sizes="(max-width: 768px) 100vw, 50vw" priority={i < 2} play={false} />
              </div>
              <h2 className="t-big mt-5 font-medium">{p.name}</h2>
              <p className="t-small mt-2" style={{ color: p.bright }}>
                {p.kind}, {p.when}
              </p>
              <p className="t-body mt-3 max-w-[46ch] text-dim">{p.summary}</p>
            </PageLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
