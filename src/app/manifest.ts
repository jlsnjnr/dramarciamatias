import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Marcia Matias",
    description:
      "Advocacia com excelência e sensibilidade. Direito de Família, Civil, Contratos, Trabalhista e Assessoria Jurídica.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F0E6",
    theme_color: "#0E2A24",
    lang: "pt-BR",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
