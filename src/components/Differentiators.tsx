"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { sectionPath } from "@/lib/sections";

const items = [
  "Atendimento 100% personalizado — sem terceirizações.",
  "Comunicação clara, sem juridiquês desnecessário.",
  "Relatórios periódicos sobre o andamento do processo.",
  "Honorários transparentes, acordados previamente.",
  "Atuação em todo o território nacional.",
  "Sigilo profissional absoluto garantido por contrato.",
];

export default function Differentiators() {
  return (
    <section id="diferenciais" className="section-pad bg-emerald-900 text-ivory relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-page relative grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <div className="text-xs uppercase tracking-[0.22em] text-gold-400">
            Diferenciais
          </div>
          <div className="h-px w-12 bg-gold-400 mt-3" />
          <h2 className="font-display mt-6 text-4xl md:text-5xl leading-[1.1]">
            O que torna cada caso{" "}
            <span className="italic text-gold-400">único</span>.
          </h2>
          <p className="mt-6 text-ivory/80 leading-relaxed">
            Acredito que boa advocacia começa na escuta. E termina quando o
            cliente sai do escritório mais tranquilo do que entrou.
          </p>

          <Link
            href={sectionPath("contato")}
            scroll={false}
            className="mt-8 inline-flex items-center rounded-full bg-gold-500 px-6 py-3 text-sm font-medium text-emerald-900 hover:bg-gold-400 transition-colors"
          >
            Conversar com a Dra. Marcia
          </Link>
        </div>

        <ul className="md:col-span-7 divide-y divide-ivory/10">
          {items.map((it, i) => (
            <motion.li
              key={it}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex items-start gap-4 py-5"
            >
              <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-gold-400/60">
                <Check className="h-3.5 w-3.5 text-gold-400" />
              </span>
              <span className="text-ivory/90 text-[17px] leading-relaxed">
                {it}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
