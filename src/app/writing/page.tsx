import type { Metadata } from "next";
import { PageLink } from "@/components/Curtain";
import Shell from "@/components/Shell";
import { Lines } from "@/components/motion";
import { projects, writing } from "@/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Short pieces by Krishna Gahlod about what broke, what changed and what the numbers said while building AI products.",
  alternates: { canonical: "/writing" },
};

/** Every piece as a poster: the one figure it turns on, in the colours of its project. The newest takes the full width. */
export default function WritingPage() {
  return (
    <Shell>
      <section className="wrap pb-[clamp(5rem,11vw,10rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h1 className="t-mega">
            <Lines onView={false} delay={0.45} lines={["Writing"]} />
          </h1>
          <p className="t-lead max-w-[34ch] text-mute">What broke, what I changed and what the numbers said. Newest first.</p>
        </div>
        <ul className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-[clamp(1rem,2vw,2rem)] md:grid-cols-3">
          {writing.map((w, i) => {
            const project = projects.find((p) => p.slug === w.project)!;
            return (
              <li key={w.slug} className={i === 0 ? "md:col-span-3" : ""}>
                <PageLink
                  href={"/writing/" + w.slug}
                  colour={project.deep}
                  className="group flex h-full min-h-[clamp(20rem,30vw,30rem)] flex-col justify-between gap-10 p-[clamp(1.25rem,2.4vw,2.5rem)] text-paper"
                  style={{ background: project.deep }}
                >
                  <p className="t-small flex flex-wrap justify-between gap-x-6 gap-y-1">
                    <span>{project.name}</span>
                    <span className="opacity-80">{w.date}</span>
                  </p>
                  <div>
                    <p className={"font-medium leading-[0.9] tracking-[-0.05em] tabular-nums " + (i === 0 ? "text-[clamp(3.5rem,13vw,15rem)]" : "text-[clamp(3rem,6vw,7rem)]")} style={{ color: project.bright }}>
                      {w.figure.n}
                    </p>
                    <p className="t-small mt-3 opacity-80">{w.figure.text}</p>
                  </div>
                  <div>
                    <h2 className="t-big max-w-[26ch] font-medium">
                      <span className="link">{w.title}</span>
                    </h2>
                    <p className="t-body mt-3 max-w-[52ch] opacity-80">{w.summary}</p>
                  </div>
                </PageLink>
              </li>
            );
          })}
        </ul>
      </section>
    </Shell>
  );
}
