import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Differentiators from "@/components/Differentiators";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ScrollToSection from "@/components/ScrollToSection";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import { isNavSectionId, type NavSectionId } from "@/lib/sections";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

type PageProps = {
  params: Promise<{ section?: string[] }>;
};

const SECTION_META: Record<
  NavSectionId,
  { title: string; description: string }
> = {
  sobre: {
    title: "Sobre a Dra. Marcia Matias",
    description:
      "Conheça a Dra. Marcia Matias: mais de 25 anos dedicados ao Direito, com especialização em Direito de Família e atendimento personalizado.",
  },
  areas: {
    title: "Áreas de Atuação",
    description:
      "Direito de Família, Direito Civil, Contratos, Direito Trabalhista e Assessoria Jurídica — soluções jurídicas para cada momento da sua vida.",
  },
  diferenciais: {
    title: "Diferenciais do Escritório",
    description:
      "Atendimento personalizado, honorários transparentes, sigilo absoluto e comunicação clara. Conheça os diferenciais do escritório.",
  },
  contato: {
    title: "Contato · WhatsApp",
    description:
      "Fale diretamente com a Dra. Marcia Matias pelo WhatsApp, e-mail ou telefone. Atendimento em até 24 horas.",
  },
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { section: segments } = await params;
  const first = segments?.[0];
  if (!first || !isNavSectionId(first)) {
    return {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      alternates: { canonical: "/" },
    };
  }
  const meta = SECTION_META[first];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${first}` },
  };
}

export async function generateStaticParams() {
  return [
    { section: [] as string[] },
    { section: ["sobre"] },
    { section: ["areas"] },
    { section: ["diferenciais"] },
    { section: ["contato"] },
  ];
}

export default async function Home({ params }: PageProps) {
  const { section: segments } = await params;
  if (segments && segments.length > 1) {
    notFound();
  }
  const first = segments?.[0];
  if (first && !isNavSectionId(first)) {
    notFound();
  }
  const scrollTo = first && isNavSectionId(first) ? first : null;

  return (
    <>
      <ScrollToSection section={scrollTo} />
      <Navbar />
      <main id="main" className="flex-1" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Differentiators />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
