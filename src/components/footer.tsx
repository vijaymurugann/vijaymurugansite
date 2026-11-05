"use client";

import { DATA } from "@/data/resume";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function Footer() {
  const pathname = usePathname();

  // Root homepage (v2) and /v2 render their own container-scoped footer matching Anand Mohanan's aesthetic
  if (pathname === "/" || pathname?.startsWith("/v2")) {
    return null;
  }

  return (
    <footer className="border-t border-border/50 py-3 text-center text-[11px] text-muted-foreground flex items-center justify-center gap-4">
      <span>© {new Date().getFullYear()} {DATA.name}</span>
      {pathname === "/v1" && (
        <Link href="/" className="hover:underline opacity-80 hover:opacity-100 transition-opacity">
          Switch to v2 (Home) →
        </Link>
      )}
    </footer>
  );
}
