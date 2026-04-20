"use client";

import { isNavSectionId, sectionPath } from "@/lib/sections";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = {
  /** Element `id` na página (ex.: `sobre`); `null` = topo. */
  section: string | null;
};

/**
 * Rola até a seção indicada pela rota e migra URLs antigas `#secao` para `/secao`.
 */
export default function ScrollToSection({ section }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && isNavSectionId(hash)) {
      router.replace(sectionPath(hash));
    }
  }, [router]);

  useEffect(() => {
    if (section && isNavSectionId(section)) {
      const el = document.getElementById(section);
      if (el) {
        const frame = requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return () => cancelAnimationFrame(frame);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [section, pathname]);

  return null;
}
