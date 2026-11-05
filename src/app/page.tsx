import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import V2Portfolio from "@/components/v2-portfolio";

export const metadata: Metadata = {
  title: `${DATA.name} - Full-Stack Engineer, Web3 Specialist & AI Builder`,
  description: `${DATA.description} - Minimalist portfolio of ${DATA.name}, Full-Stack Engineer and Web3 Specialist.`,
  openGraph: {
    title: `${DATA.name} - Full-Stack Engineer, Web3 Specialist & AI Builder`,
    description: "Full-Stack Engineer, Web3 Specialist, and AI Builder.",
    url: DATA.url,
  },
};

export default function Page() {
  return (
    <div className="font-figtree min-h-screen v2-bg transition-colors duration-200 antialiased">
      <V2Portfolio />
    </div>
  );
}
