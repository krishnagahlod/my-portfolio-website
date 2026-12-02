import type { Metadata } from "next";
import Roles from "@/components/Roles";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Four résumés by role: product, engineering, consulting and finance, with the evidence for the two roles Krishna Gahlod would like most.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <Shell>
      <h1 className="sr-only">Résumé</h1>
      <div className="pt-[clamp(1.5rem,3vw,3rem)]">
        <Roles />
      </div>
    </Shell>
  );
}
