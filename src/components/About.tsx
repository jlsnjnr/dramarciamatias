"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import marciaPhoto from "@/app/assets/marcia.jpeg";
import { OAB_SP_LABEL } from "@/lib/contact";

export default function About() {
  return (
    <section id="sobre" className="section-pad bg-ivory-soft">
      <div className="container-page grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="md:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-emerald-900/5">
            <Image
              src={marciaPhoto}
              alt="Dra. Marcia Matias, advogada especialista em Direito de Família, em retrato profissional"
              fill
              className="object-cover object-[center_20%]"
              sizes="(max-width: 768px) 100vw, 42vw"
              placeholder="blur"
              quality={82}
              loading="lazy"
            />
            <div className="absolute bottom-6 left-6 right-6 z-10 rounded bg-ivory/95 backdrop-blur p-5">
              <div className="text-xs uppercase tracking-[0.18em] text-gold-500">
                Titular
              </div>
              <div className="font-display text-2xl text-emerald-900 mt-1">
                Dra. Marcia Matias
              </div>
              <div className="text-xs text-ink-500 mt-1">
                {OAB_SP_LABEL} · Direito Civil
              </div>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -top-6 -left-6 h-24 w-24 border border-gold-500/40"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="md:col-span-7"
        >
          <div className="text-xs uppercase tracking-[0.22em] text-gold-500">
            Sobre
          </div>
          <div className="gold-rule mt-3" />

          <h2 className="font-display mt-6 text-4xl md:text-5xl leading-[1.1] text-emerald-900">
            Uma advocacia construída sobre{" "}
            <span className="italic">confiança</span>, técnica e presença.
          </h2>

          <p className="mt-6 text-ink-700 leading-relaxed">
            Atuo há mais de 25 anos ao lado de famílias, profissionais e
            empresas em momentos que exigem clareza jurídica e decisões firmes.
            Meu trabalho é traduzir a complexidade do Direito em caminhos
            objetivos — sempre com escuta atenta, estratégia personalizada e
            compromisso com o resultado.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {[
              {
                k: "Atendimento",
                v: "Direto, próximo, sem intermediários.",
              },
              {
                k: "Discrição",
                v: "Sigilo absoluto em cada etapa do processo.",
              },
              {
                k: "Estratégia",
                v: "Soluções sob medida para cada caso.",
              },
              {
                k: "Resultado",
                v: "Foco em acordos sólidos e vitórias duradouras.",
              },
            ].map((p) => (
              <div key={p.k} className="border-l border-gold-500/60 pl-4">
                <div className="text-xs uppercase tracking-[0.18em] text-emerald-700">
                  {p.k}
                </div>
                <div className="mt-1 text-ink-700">{p.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
