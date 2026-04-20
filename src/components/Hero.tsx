import { ArrowRight, Scale } from "lucide-react";
import Link from "next/link";
import { OAB_SP_LABEL } from "@/lib/contact";
import { sectionPath } from "@/lib/sections";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Apresentação — Marcia Matias Advocacia"
      className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-28"
    >
      {/* Background watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="font-display text-[22vw] md:text-[18vw] leading-none font-semibold text-emerald-900/[0.04] whitespace-nowrap select-none">
          JUSTIÇA
        </span>
      </div>

      <div className="container-page relative">
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="hero-enter inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-ivory-soft px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-emerald-800"
          >
            <Scale className="h-3.5 w-3.5" aria-hidden />
            {OAB_SP_LABEL} · +25 anos de atuação
          </div>

          <h1 className="font-display mt-8 text-5xl md:text-7xl leading-[1.02] font-medium text-emerald-900">
            Defesa que escuta.{" "}
            <span className="italic text-gold-500">Estratégia</span> que resolve.
          </h1>

          <p className="mt-8 text-lg md:text-xl text-ink-700 leading-relaxed max-w-2xl mx-auto">
            Atuação em direito civil, contratos, direito de família, direito
            trabalhista e assessoria jurídica — com especialização em direito
            de família. Cada causa tratada com rigor técnico, discrição e a
            sensibilidade que momentos decisivos exigem.
          </p>

          <div
            className="hero-enter hero-enter-delay-sm mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href={sectionPath("contato")}
              scroll={false}
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-800 px-7 py-3.5 text-sm font-medium text-ivory hover:bg-emerald-900 transition-colors"
            >
              Agendar consulta
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href={sectionPath("areas")}
              scroll={false}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 px-7 py-3.5 text-sm font-medium text-emerald-900 hover:bg-emerald-900/5 transition-colors"
            >
              Áreas de atuação
            </Link>
          </div>
        </div>

        <dl className="hero-enter hero-enter-delay-md mt-20 md:mt-28 mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-y-10 sm:gap-y-8 sm:gap-x-6 md:gap-x-10 border-t border-b border-emerald-900/10 py-8">
          {[
            { value: "+500", label: "Clientes atendidos" },
            { value: "+25", label: "Anos de experiência" },
            { value: "24h", label: "Resposta inicial" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="m-0">
                <span className="font-display text-4xl md:text-5xl font-medium text-emerald-900 block">
                  {s.value}
                </span>
                <span
                  aria-hidden
                  className="mt-2 block text-xs uppercase tracking-[0.18em] text-ink-500"
                >
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
