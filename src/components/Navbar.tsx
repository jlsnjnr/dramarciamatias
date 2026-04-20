"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type NavSectionId, sectionPath } from "@/lib/sections";

const links: { id: NavSectionId; label: string }[] = [
  { id: "sobre", label: "Sobre" },
  { id: "areas", label: "Áreas" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-md border-b border-ink-900/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between py-5">
        <Link href="/" scroll={false} className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight text-emerald-900">
            Marcia Matias
          </span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-gold-500">
            Advocacia
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.id}
              href={sectionPath(l.id)}
              scroll={false}
              className="text-sm text-ink-700 hover:text-emerald-800 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href={sectionPath("contato")}
          scroll={false}
          className="inline-flex items-center rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-medium text-ivory hover:bg-emerald-900 transition-colors"
        >
          Agendar consulta
        </Link>
      </div>
    </header>
  );
}
