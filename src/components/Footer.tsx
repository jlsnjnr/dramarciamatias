import {
  CONTACT_CITY,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  MAILTO_HREF,
  OAB_SP_LABEL,
  TEL_HREF,
  WHATSAPP_HREF,
} from "@/lib/contact";
import { sectionPath, type NavSectionId } from "@/lib/sections";
import Link from "next/link";

const footerNav: { id: NavSectionId; label: string }[] = [
  { id: "sobre", label: "Sobre" },
  { id: "areas", label: "Áreas" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-ivory/80">
      <div className="container-page py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="font-display text-3xl text-ivory">Marcia Matias</div>
          <div className="text-xs uppercase tracking-[0.2em] text-gold-400 mt-1">
            Advocacia
          </div>
          <p className="mt-6 text-sm leading-relaxed max-w-sm text-ivory/70">
            Advocacia personalizada, discreta e estratégica. {OAB_SP_LABEL}.
          </p>
        </div>
        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.18em] text-gold-400 mb-4">
            Navegação
          </div>
          <ul className="space-y-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.id}>
                <Link
                  href={sectionPath(item.id)}
                  scroll={false}
                  className="hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.18em] text-gold-400 mb-4">
            Contato
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={MAILTO_HREF} className="hover:text-ivory break-all">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={TEL_HREF} className="hover:text-ivory">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li>{CONTACT_CITY}</li>
            <li>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-ivory/60">
          <span>© {new Date().getFullYear()} Marcia Matias Advocacia. Todos os direitos reservados.</span>
          <span>Política de Privacidade · LGPD</span>
        </div>
      </div>
    </footer>
  );
}
