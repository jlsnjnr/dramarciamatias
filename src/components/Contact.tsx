"use client";

import { motion } from "framer-motion";
import { Clock, Lock, Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";
import {
  CONTACT_CITY,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  MAILTO_HREF,
  OAB_SP_LABEL,
  TEL_HREF,
  WHATSAPP_HREF,
} from "@/lib/contact";

export default function Contact() {
  return (
    <section id="contato" className="section-pad bg-ivory-soft">
      <div className="container-page grid md:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-5"
        >
          <div className="text-xs uppercase tracking-[0.22em] text-gold-500">
            Contato
          </div>
          <div className="gold-rule mt-3" />
          <h2 className="font-display mt-6 text-4xl md:text-5xl leading-[1.1] text-emerald-900">
            Vamos conversar sobre o seu caso.
          </h2>
          <p className="mt-6 text-ink-700 leading-relaxed">
            O atendimento inicial é pelo WhatsApp: você conta com calma o que
            precisa e seguimos a partir daí.
          </p>

          <ul className="mt-10 space-y-5 text-ink-700">
            <li className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-[0.15em] text-ink-500">
                  Telefone
                </div>
                <a
                  href={TEL_HREF}
                  className="hover:text-emerald-900 transition-colors"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-[0.15em] text-ink-500">
                  E-mail
                </div>
                <a
                  href={MAILTO_HREF}
                  className="hover:text-emerald-900 transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs uppercase tracking-[0.15em] text-ink-500">
                  Sede
                </div>
                <div>{CONTACT_CITY}</div>
              </div>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:col-span-7 relative bg-ivory border border-emerald-900/10 p-8 md:p-10 flex flex-col"
        >
          {/* gold corner accent, ecoando o retrato da About */}
          <div
            aria-hidden
            className="absolute -top-px -right-px h-16 w-16 border-t border-r border-gold-500/60"
          />

          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-[0.22em] text-gold-500">
              Canal direto
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-ink-500">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-emerald-600 animate-ping opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-700" />
              </span>
              Atendimento disponível
            </div>
          </div>
          <div className="gold-rule mt-3" />

          <h3 className="font-display mt-6 text-3xl md:text-[2rem] leading-tight text-emerald-900">
            Atendimento pelo WhatsApp, direto com a Dra. Marcia.
          </h3>

          {/* Preview elegante de mensagem */}
          <div className="mt-8 rounded-md bg-emerald-900/[0.04] border border-emerald-900/10 p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-emerald-900/10">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-800 text-ivory">
                <UserRound className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-medium text-emerald-900">
                  Dra. Marcia Matias
                </div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-ink-500">
                  Advocacia · {OAB_SP_LABEL}
                </div>
              </div>
            </div>
            <p className="mt-4 font-display italic text-lg leading-relaxed text-ink-700">
              “Me conte, com suas próprias palavras, o que te trouxe até aqui.
              A partir daí, traçamos juntos o melhor caminho.”
            </p>
          </div>

          {/* Garantias */}
          <ul className="mt-8 grid sm:grid-cols-3 gap-5 text-sm">
            {[
              { icon: Clock, k: "Resposta em até 24h" },
              { icon: UserRound, k: "Atendimento pessoal" },
              { icon: Lock, k: "Sigilo absoluto" },
            ].map(({ icon: Icon, k }) => (
              <li key={k} className="flex items-center gap-2 text-ink-700">
                <Icon className="h-4 w-4 text-gold-500 shrink-0" />
                <span>{k}</span>
              </li>
            ))}
          </ul>

          {/* Ações */}
          <div className="mt-8 pt-8 border-t border-emerald-900/10 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-7 py-3.5 text-sm font-medium text-ivory hover:bg-emerald-900 transition-colors"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Iniciar conversa no WhatsApp
            </a>
            <a
              href={MAILTO_HREF}
              className="inline-flex items-center justify-center gap-2 text-sm text-emerald-900 hover:text-gold-500 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden />
              ou envie por e-mail
            </a>
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Ao clicar, o WhatsApp abrirá com uma mensagem de abertura — você
            pode editar antes de enviar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
