"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "A Dra. Marcia conduziu meu divórcio com uma serenidade que eu não imaginava ser possível. Técnica impecável e uma humanidade rara.",
    name: "Ana Paula R.",
    role: "Cliente · Direito de Família",
  },
  {
    quote:
      "Resolveu em três meses um contrato travado há dois anos. Objetiva, estratégica e absolutamente confiável.",
    name: "Ricardo Lemos",
    role: "Empresário",
  },
  {
    quote:
      "Conduziu o inventário da minha família com discrição total. Recomendo sem hesitar.",
    name: "Helena C.",
    role: "Cliente · Sucessões",
  },
];

export default function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-gold-500">
            Depoimentos
          </div>
          <div className="gold-rule mt-3" />
          <h2 className="font-display mt-6 text-4xl md:text-5xl leading-[1.1] text-emerald-900">
            A confiança dos clientes é o melhor parecer.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative bg-ivory-soft border border-emerald-900/10 p-8 flex flex-col"
            >
              <Quote className="h-6 w-6 text-gold-500" />
              <blockquote className="mt-5 text-ink-700 leading-relaxed flex-1">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 pt-5 border-t border-emerald-900/10">
                <div className="font-display text-lg text-emerald-900">
                  {t.name}
                </div>
                <div className="text-xs uppercase tracking-[0.15em] text-ink-500 mt-1">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
