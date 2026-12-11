import { education, experience, golashApps, leadership, person, projects, roles, writing } from "@/content";

// A plain-text summary for AI assistants (llmstxt.org), built from the same content as the site so it never drifts.
export const dynamic = "force-static";

const base = "https://krishna-gahlod.golash.in";

export function GET() {
  const text = [
    `# ${person.name}`,
    "",
    `> ${person.intro}`,
    "",
    `${person.seeking}. ${person.ideal}.`,
    `${education.degree}, ${education.school}. ${education.minor}.`,
    "",
    "## Contact",
    "",
    `- Email: ${person.email}`,
    `- [Book a 30 minute call](${person.booking})`,
    `- [LinkedIn](${person.linkedin})`,
    `- [GitHub](${person.github})`,
    `- [Résumé (PDF)](${base}${person.resume})`,
    "",
    "## Roles I am looking for",
    "",
    ...roles.map((r) => `- [${r.title}](${base}/for/${r.slug}): ${r.fit}`),
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.name}](${base}/work/${p.slug}) (${p.kind}, ${p.when}, ${p.role}): ${p.summary}${p.stage ? ` Stage: ${p.stage.text}` : ""}`),
    "",
    "## Golash apps",
    "",
    ...golashApps.map((a) => `- [${a.name}](${a.url}): ${a.tagline}`),
    "",
    "## Experience",
    "",
    ...experience.map((e) => `- ${e.role}, ${e.company} (${e.when}): ${e.summary}`),
    "",
    "## Positions of responsibility",
    "",
    ...leadership.map((l) => `- ${l.title}, ${l.where} (${l.when})`),
    "",
    "## Writing",
    "",
    ...writing.map((w) => `- [${w.title}](${base}/writing/${w.slug}): ${w.summary}`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
