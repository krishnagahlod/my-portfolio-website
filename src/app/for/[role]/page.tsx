import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLink } from "@/components/Curtain";
import ScrollWords from "@/components/ScrollWords";
import Shell from "@/components/Shell";
import { Lines } from "@/components/motion";
import { person, projects, roles } from "@/content";

// Only the two roles in the content file have a page; any other address is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map((r) => ({ role: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/for/[role]">): Promise<Metadata> {
  const { role: slug } = await params;
  const role = roles.find((r) => r.slug === slug);
  if (!role) return {};
  return {
    title: "For " + role.title + " roles",
    description: "What a " + role.title.toLowerCase() + " role asks for, and where Krishna Gahlod has already done each part.",
    alternates: { canonical: "/for/" + role.slug },
  };
}

/** The page to send with an application: what the role asks for on the left, where I have done it on the right. */
export default async function RolePage({ params }: PageProps<"/for/[role]">) {
  const { role: slug } = await params;
  const role = roles.find((r) => r.slug === slug);
  if (!role) notFound();
  const other = roles.find((r) => r.slug !== slug)!;
  const deepOf = (href: string) => projects.find((p) => "/work/" + p.slug === href)?.deep;

  return (
    <Shell>
      <section className="wrap pb-[clamp(4rem,8vw,7rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
        <p className="t-small text-mute">Hiring for this role?</p>
        <h1 className="t-mega mt-3">
          <Lines onView={false} delay={0.45} lines={role.title.split(/ (?=deployed|product)/)} />
        </h1>
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-lead max-w-[44ch]">{role.fit}</p>
            <p className="t-body mt-4 max-w-[52ch] text-mute">{role.also}</p>
            <p className="t-body mt-1 max-w-[52ch] text-mute">{person.seeking}.</p>
          </div>
          <a href={role.resume.file} target="_blank" rel="noopener" className="flex items-center justify-between gap-6 self-end bg-black px-[clamp(1rem,1.6vw,1.5rem)] py-[clamp(1rem,1.4vw,1.3rem)] font-medium text-paper transition-opacity duration-300 hover:opacity-80 lg:col-span-5">
            <span className="t-lead">Read the {role.resume.name}</span>
            <span className="t-small">PDF</span>
          </a>
        </div>
      </section>

      <section className="wrap pb-[clamp(5rem,11vw,10rem)]">
        <div className="hidden grid-cols-12 gap-x-8 pb-3 lg:grid">
          <p className="t-small col-span-5 col-start-2 text-mute">What the role asks for</p>
          <p className="t-small col-span-6 text-mute">Where I have done it</p>
        </div>
        <ol>
          {role.asks.map((a, i) => (
            <li key={a.ask} className="rule grid grid-cols-12 gap-x-8 gap-y-3 py-[clamp(1.5rem,3vw,2.75rem)]">
              <p className="t-small col-span-12 pt-1.5 tabular-nums text-mute lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>
              {/* Read as it is scrolled. The line-by-line reveal would hide a heading that wraps, so it is not used here. */}
              <div className="col-span-12 lg:col-span-5">
                <ScrollWords text={a.ask} className="t-big max-w-[22ch] font-medium" />
              </div>
              <div className="col-span-12 lg:col-span-6">
                <p className="t-lead max-w-[50ch] text-mute">{a.proof}</p>
                <PageLink href={a.href} colour={deepOf(a.href)} className="link t-body mt-4 inline-block font-medium">
                  See it in {a.where}
                </PageLink>
              </div>
            </li>
          ))}
        </ol>

        <div className="rule mt-0 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 pt-[clamp(1.5rem,3vw,2.75rem)]">
          <p className="t-lead text-mute">Hiring for a different role?</p>
          <div className="t-lead flex flex-wrap gap-x-8 gap-y-2 font-medium">
            <PageLink href={"/for/" + other.slug} className="link">
              {other.title}
            </PageLink>
            <PageLink href="/resume" className="link">
              All résumés
            </PageLink>
          </div>
        </div>
      </section>
    </Shell>
  );
}
