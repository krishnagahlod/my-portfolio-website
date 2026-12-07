import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLink } from "@/components/Curtain";
import Shell from "@/components/Shell";
import { Lines } from "@/components/motion";
import { projects, writing } from "@/content";

// Only the pieces in the content file exist; any other address is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return writing.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = writing.find((w) => w.slug === slug);
  if (!piece) return {};
  return { title: piece.title, description: piece.summary, alternates: { canonical: "/writing/" + piece.slug }, openGraph: { title: piece.title + " | Krishna Gahlod", description: piece.summary, type: "article" } };
}

/** One short piece of writing: a narrow column of text, with tables where the numbers are. */
export default async function Piece({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const piece = writing.find((w) => w.slug === slug);
  if (!piece) notFound();
  const project = projects.find((p) => p.slug === piece.project);

  return (
    <Shell>
      <article className="wrap pb-[clamp(5rem,11vw,10rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
        <p className="t-small text-mute">
          {piece.kind} · {piece.date}
        </p>
        <h1 className="t-huge mt-3 max-w-[18ch]">
          <Lines onView={false} delay={0.45} lines={[piece.title]} />
        </h1>
        <p className="t-lead mt-6 max-w-[52ch] text-mute">{piece.summary}</p>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-8 lg:grid-cols-12">
          <div className="max-w-[68ch] lg:col-span-8 lg:col-start-5">
            {piece.body.map((block, i) => {
              if ("h" in block)
                return (
                  <h2 key={i} className="t-big rule mt-12 pt-6 font-medium first:mt-0">
                    {block.h}
                  </h2>
                );
              if ("p" in block)
                return (
                  <p key={i} className="t-lead mt-5">
                    {block.p}
                  </p>
                );
              if ("list" in block)
                return (
                  <ul key={i} className="mt-5">
                    {block.list.map((item) => (
                      <li key={item} className="t-body rule py-3 text-mute">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              return (
                <div key={i} className="mt-6 overflow-x-auto">
                  <table className="t-body w-full text-left tabular-nums">
                    <thead>
                      <tr>
                        {block.head.map((cell) => (
                          <th key={cell} scope="col" className="t-small pb-2 pr-6 font-normal text-mute">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row[0]} className="rule">
                          {row.map((cell, c) => (
                            <td key={c} className={"py-3 pr-6 align-top " + (c === 0 ? "font-medium" : "text-mute")}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rule mt-[clamp(3rem,6vw,5rem)] flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 pt-6">
          {project && (
            <PageLink href={"/work/" + project.slug} colour={project.deep} className="link t-lead font-medium">
              The {project.name} case study
            </PageLink>
          )}
          {writing.length > 1 && (
            <PageLink href="/writing" className="link t-lead font-medium">
              All writing
            </PageLink>
          )}
        </div>
      </article>
    </Shell>
  );
}
