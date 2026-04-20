"use client";

import { motion } from "framer-motion";
import {
  HeartHandshake,
  Scale,
  FileSignature,
  Briefcase,
  ClipboardList,
} from "lucide-react";

const services = [
  {
    icon: HeartHandshake,
    title: "Direito de Família",
    desc: "Área de especialização: divórcios, guarda, alimentos e inventários no âmbito familiar, com sensibilidade e firmeza.",
  },
  {
    icon: Scale,
    title: "Direito Civil",
    desc: "Obrigações, responsabilidade civil e disputas patrimoniais conduzidas com estratégia e clareza.",
  },
  {
    icon: FileSignature,
    title: "Contratos",
    desc: "Redação, revisão e negociação de contratos com segurança jurídica do início ao cumprimento.",
  },
  {
    icon: Briefcase,
    title: "Direito Trabalhista",
    desc: "Defesa de direitos em relações de trabalho, com foco em soluções viáveis e bem fundamentadas.",
  },
  {
    icon: ClipboardList,
    title: "Assessoria jurídica",
    desc: "Consultoria preventiva, pareceres e acompanhamento estratégico para decisões com respaldo legal.",
  },
];

export default function Services() {
  return (
    <section id="areas" className="section-pad">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-gold-500">
              Áreas de Atuação
            </div>
            <div className="gold-rule mt-3" />
            <h2 className="font-display mt-6 text-4xl md:text-5xl leading-[1.1] text-emerald-900 max-w-2xl">
              Soluções jurídicas pensadas para cada momento da sua vida.
            </h2>
          </div>
          <p className="text-ink-700 max-w-sm">
            Atuação em civil, contratos, família, trabalho e assessoria — com
            especialização em direito de família, onde técnica e cuidado humano
            fazem diferença real no resultado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-emerald-900/10 border border-emerald-900/10">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative bg-ivory p-8 md:p-10 hover:bg-emerald-900 transition-colors duration-500 cursor-default"
            >
              <s.icon className="h-7 w-7 text-gold-500" strokeWidth={1.4} />
              <h3 className="font-display text-2xl mt-6 text-emerald-900 group-hover:text-ivory transition-colors">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700 group-hover:text-ivory/80 transition-colors">
                {s.desc}
              </p>
              <div className="mt-8 text-xs uppercase tracking-[0.2em] text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity">
                Saiba mais →
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
