import { existsSync } from "node:fs";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import Flow from "@/components/Flow";
import ChatReplay from "@/components/ChatReplay";
import Ladder from "@/components/Ladder";
import { PageLink } from "@/components/Curtain";
import { LiveTrigger } from "@/components/Live";
import ScrollWords from "@/components/ScrollWords";
import Strip from "@/components/Strip";
import { Lines, Parallax } from "@/components/motion";
import { anchor, golashApps, projects, writing } from "@/content";

// Only the projects listed in the content file exist; any other address is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const path = "/work/" + project.slug;
  // Each project has its own preview picture in public/og. One added later without a picture falls back to the home preview.
  const picture = existsSync("public/og/" + project.slug + ".jpg") ? "/og/" + project.slug + ".jpg" : "/og/home-v2.jpg";
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      title: project.name + " | Krishna Gahlod",
      description: project.summary,
      url: path,
      type: "article",
      siteName: "Krishna Gahlod",
      images: [{ url: picture, width: 1200, height: 630, alt: project.name + ": " + project.kind }],
    },
  };
}

// Where a project grew out of a role or a position, the case study links to that row of the experience timeline.
const behind: Record<string, { name: string; line: string }> = {
  tarashio: { name: "Tarashio", line: "Chief Technology Officer, Aug 2026 to now" },
  "sustainability-cell": { name: "Manager, Sustainability Cell", line: "Web and Design, May 2025 to Apr 2026" },
  "hostel-affairs": { name: "Institute System Administrator", line: "IIT Bombay, Jul 2026 to now" },
};

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-section={title} className="rule grid gap-x-8 gap-y-6 py-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-12">
      <h2 className="t-big md:sticky md:top-24 md:col-span-4 md:self-start">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index + projects.length - 1) % projects.length];
  const role = behind[project.slug];
  const pieces = writing.filter((w) => w.project === project.slug);
  // The live window is offered when at least one of the project's sites can be shown in a frame.
  const offer = project.live?.some((s) => s.embed) ? { title: project.name, sites: project.live, poster: project.cover, ground: project.deep } : null;

  return (
    <article>
      <header data-section="Top" className="wrap pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(6.5rem,10vw,8.5rem)] text-paper" style={{ background: project.deep }}>
        <p className="t-small flex flex-wrap gap-x-6 gap-y-1">
          <PageLink href="/work" className="link">
            All work
          </PageLink>
          <span style={{ color: project.bright }}>{project.kind}</span>
          {project.draft && <span className="text-[#ffc94a]">Draft: hidden on the live site</span>}
        </p>
        <h1 className="t-mega mt-4">
          <Lines onView={false} delay={0.45} lines={[project.name]} />
        </h1>
        {/* The summary and the proof sit side by side, so both are read before any scrolling */}
        <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-12">
          <p className="t-big max-w-[34ch] md:col-span-7">{project.summary}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-end md:col-span-5">
            {project.numbers.map((n) => (
              <div key={n.label}>
                <dd className="text-[clamp(1.75rem,3.2vw,3.25rem)] font-medium leading-none tracking-[-0.04em] tabular-nums" style={{ color: project.bright }}>
                  {n.value}
                </dd>
                <dt className="t-small mt-2 max-w-[24ch] opacity-80">{n.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap pb-[clamp(3rem,6vw,5rem)]" style={{ background: project.deep }}>
        {project.film ? (
          // A film is shown whole (the parallax would crop its edges) and keeps its own sound button, so the live link sits beside it.
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Cover project={project} sizes="100vw" priority sound />
            {offer && (
              <LiveTrigger offer={offer} className="t-small absolute bottom-4 left-4 flex items-center gap-3 bg-paper px-4 py-3 font-medium text-ink">
                <span aria-hidden className="live-dot" />
                Explore it live
              </LiveTrigger>
            )}
          </div>
        ) : project.cover ? (
          <LiveTrigger offer={offer} className="group relative block w-full text-left">
            <Parallax className="relative aspect-[16/9] w-full">
              <div className="relative h-full w-full">
                <Cover project={project} sizes="100vw" priority />
              </div>
            </Parallax>
            {offer && (
              <span className="t-small absolute bottom-4 left-4 flex items-center gap-3 bg-paper px-4 py-3 font-medium text-ink transition-transform duration-500 group-hover:-translate-y-1.5">
                <span aria-hidden className="live-dot" />
                Explore it live
              </span>
            )}
          </LiveTrigger>
        ) : (
          <div className="relative w-full md:aspect-[16/7]">
            <Cover project={project} sizes="100vw" />
          </div>
        )}
        <dl className="rule t-small mt-[clamp(2rem,4vw,3.5rem)] text-paper grid grid-cols-2 gap-x-6 gap-y-6 pt-5 md:grid-cols-12">
          <div className="md:col-span-3">
            <dt style={{ color: project.bright }}>Role</dt>
            <dd className="t-body mt-1">{project.role}</dd>
          </div>
          <div className="md:col-span-2">
            <dt style={{ color: project.bright }}>When</dt>
            <dd className="t-body mt-1">{project.when}</dd>
            {project.stage && <dd className="t-body opacity-70">{project.stage.label}</dd>}
          </div>
          <div className="col-span-2 md:col-span-4">
            <dt style={{ color: project.bright }}>Built with</dt>
            <dd className="t-body mt-1">{project.stack.join(", ")}</dd>
          </div>
          <div className="col-span-2 md:col-span-3">
            <dt style={{ color: project.bright }}>See it</dt>
            <dd className="t-body mt-1 grid gap-1">
              {project.live ? (
                project.live.map((l, i) =>
                  l.embed && offer ? (
                    <LiveTrigger key={l.url} offer={{ ...offer, index: i }} className="link justify-self-start text-left">
                      Explore {l.label} live
                    </LiveTrigger>
                  ) : (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link justify-self-start">
                      {l.label}
                      {l.note && <span className="opacity-70"> ({l.note.toLowerCase()})</span>}
                    </a>
                  ),
                )
              ) : (
                <span>Not hosted publicly</span>
              )}
            </dd>
          </div>
        </dl>      </div>

      <div className="wrap pb-[clamp(4rem,9vw,8rem)]">
        {project.why && (
          <Row title="Why I built it">
            <p className="t-big max-w-[46ch]">{project.why}</p>
          </Row>
        )}

        <Row title="The problem">
          <ScrollWords text={project.problem} className="t-big max-w-[38ch]" />
        </Row>

        <Row title="What I built">
          <div className="t-lead grid max-w-[62ch] gap-5">
            {project.built.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </Row>

        {/* The steps run the full width of the page as a line that plays itself */}
        <section data-section="How it works" className="rule py-[clamp(2.5rem,5vw,4.5rem)]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 className="t-big">How it works</h2>
            <p className="t-small text-mute">{project.how.length} steps. It plays through once; pick any step to stay on it.</p>
          </div>
          <div className="mt-[clamp(1.5rem,3vw,2.5rem)]">
            <Flow steps={project.how} deep={project.deep} />
          </div>
        </section>


        {(
          [
            ["Decisions I made", project.decisions],
            ["What broke, and how I know it works", project.tested],
          ] as const
        ).map(
          ([title, items]) =>
            items && (
              <Row key={title} title={title}>
                <ul>
                  {items.map((d, i) => (
                    <li key={d.title} className={`grid gap-x-6 gap-y-1 py-5 sm:grid-cols-12 ${i > 0 ? "rule" : "pt-0"}`}>
                      <h3 className="t-lead font-medium sm:col-span-5">{d.title}</h3>
                      <p className="t-body text-mute sm:col-span-7">{d.text}</p>
                      {d.before && d.after && (
                        <dl className="t-small mt-3 grid grid-cols-[4.5rem_1fr] gap-y-1 border-l-2 pl-4 sm:col-span-7 sm:col-start-6" style={{ borderColor: project.deep }}>
                          <dt className="text-mute">Before</dt>
                          <dd className="text-mute">{d.before}</dd>
                          <dt className="font-medium" style={{ color: project.deep }}>Now</dt>
                          <dd className="font-medium" style={{ color: project.deep }}>{d.after}</dd>
                        </dl>
                      )}
                    </li>
                  ))}
                </ul>
              </Row>
            ),
        )}

        {project.chat && (
          <section data-section="A day in the chat" className="rule py-[clamp(2.5rem,5vw,4.5rem)]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 className="t-big">A day in the chat</h2>
              <p className="t-small text-mute">Real messages from the agent, on a demo task list. It plays once when you reach it.</p>
            </div>
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)]">
              <ChatReplay chat={project.chat} deep={project.deep} bright={project.bright} />
            </div>
          </section>
        )}

        {project.ladder && (
          <Row title="How it earns autonomy">
            <Ladder ladder={project.ladder} deep={project.deep} />
          </Row>
        )}

        {pieces.length > 0 && (
          <Row title="I wrote about it">
            <ul>
              {pieces.map((w, i) => (
                <li key={w.slug} className={`py-5 ${i > 0 ? "rule" : "pt-0"}`}>
                  <PageLink href={"/writing/" + w.slug} colour={project.deep} className="link t-lead font-medium">
                    {w.title}
                  </PageLink>
                  <p className="t-body mt-2 max-w-[62ch] text-mute">{w.summary}</p>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {project.stage && (
          <Row title="Where it stands">
            <p className="t-lead max-w-[62ch]">{project.stage.text}</p>
          </Row>
        )}

        {project.slug === "golash" && (
          <Row title="The five apps">
            <ul>
              {golashApps.map((a, i) => (
                <li key={a.name} className={`grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-5 ${i > 0 ? "rule" : "pt-0"}`}>
                  <p className="t-lead col-span-12 flex items-center gap-3 font-medium sm:col-span-4">
                    <span aria-hidden className="h-3 w-3 shrink-0" style={{ background: a.color }} />
                    {a.name}
                  </p>
                  <div className="t-body col-span-12 text-mute sm:col-span-5">
                    <p>{a.what}</p>
                    {a.why && <p className="mt-3 text-ink">{a.why}</p>}
                  </div>
                  <p className="t-small col-span-12 sm:col-span-3 sm:text-right">
                    {a.caseStudy ? (
                      <PageLink href={`/work/${a.caseStudy}`} colour={projects.find((p) => p.slug === a.caseStudy)?.deep} className="link">
                        Read the case study
                      </PageLink>
                    ) : (
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="link">
                        Open {a.name}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {/* Screens run the full width of the page: phones stand upright, wide screens keep their own shape */}
        {project.gallery && (
          <section data-section="Screens" className="rule py-[clamp(2.5rem,5vw,4.5rem)]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 className="t-big">Screens</h2>
              {project.gallery.length > 1 && <p className="t-small text-mute">{project.gallery.length} screens. Use the arrows, or drag sideways.</p>}
            </div>
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)]">
              <Strip label={`${project.name} screens`}>
                {project.gallery.map((g, i, all) => (
                  <figure key={g.src} className={`shrink-0 ${g.phone ? "w-[clamp(12.5rem,19vw,17rem)]" : all.length > 1 ? "w-[min(86%,62rem)]" : "w-full max-w-[62rem]"}`}>
                    {g.phone ? (
                      <div className="relative aspect-[600/1309] drop-shadow-[0_14px_22px_rgba(0,0,0,0.18)]">
                        <Image src={g.src} alt={g.caption} fill sizes="(max-width: 768px) 60vw, 19vw" draggable={false} className="object-contain" />
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                        <Image src={g.src} alt={g.caption} fill sizes="(max-width: 768px) 100vw, 62rem" draggable={false} className="object-cover object-top" />
                      </div>
                    )}
                    <figcaption className="t-small mt-4 flex justify-between gap-4 text-mute">
                      <span>{g.caption}</span>
                      {all.length > 1 && (
                        <span className="shrink-0 tabular-nums">
                          {i + 1} of {all.length}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </Strip>
            </div>
          </section>
        )}
      </div>

      <div className="wrap pb-[clamp(4rem,9vw,8rem)]">
        {role && (
          <Row title="The role behind it">
            <PageLink href={`/experience#${anchor(role.name)}`} className="group block">
              <p className="t-big font-medium">
                <span className="link">{role.name}</span>
              </p>
              <p className="t-body mt-1 text-mute">{role.line}</p>
            </PageLink>
          </Row>
        )}
      </div>

      <nav aria-label="More projects" className="bg-black text-paper">
        <div className="grid md:grid-cols-2">
          {(
            [
              ["Previous project", prev],
              ["Next project", next],
            ] as const
          ).map(([label, p]) => (
            <PageLink key={label} href={`/work/${p.slug}`} colour={p.deep} className={"wrap block py-[clamp(3rem,7vw,6rem)]" + (p === next ? " max-md:order-first" : "")}>
              <p className="t-small text-dim">{label}</p>
              <p className="t-huge mt-4">{p.name}</p>
              <p className="t-body mt-4 max-w-[40ch] text-dim">{p.summary}</p>
            </PageLink>
          ))}
        </div>
        <p className="wrap t-small pb-10">
          <PageLink href="/work" className="link">
            See all {projects.length} projects
          </PageLink>
        </p>
      </nav>
    </article>
  );
}
