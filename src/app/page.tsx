import type { Metadata } from "next";
import Golash from "@/components/Golash";
import Hero from "@/components/Hero";
import Ledger from "@/components/Ledger";
import Roles from "@/components/Roles";
import Shell from "@/components/Shell";
import Wheel from "@/components/Wheel";
import { person } from "@/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines that this site is about one person, and which profiles are the same person.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: "https://krishna-gahlod.golash.in",
  affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Bombay" },
  sameAs: [person.linkedin, person.github],
};

export default function Home() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Golash />
      <Wheel />
      <Ledger />
      <Roles />
    </Shell>
  );
}
