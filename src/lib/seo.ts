import {
  CONTACT_CITY,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  OAB_SP_LABEL,
  OAB_SP_NUMBER,
  WHATSAPP_HREF,
} from "@/lib/contact";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://marciamatias.adv.br"
).replace(/\/$/, "");

export const SITE_NAME = "Marcia Matias Advocacia";

export const SITE_TITLE =
  "Marcia Matias — Advocacia com Excelência e Sensibilidade";

export const SITE_DESCRIPTION = `Advocacia estratégica e humanizada. ${OAB_SP_LABEL}. Mais de 25 anos de atuação em direito civil, contratos, direito de família, trabalhista e assessoria jurídica, com especialização em direito de família. Atendimento em São José dos Campos e todo o Brasil.`;

export const SITE_KEYWORDS = [
  "Marcia Matias",
  "advogada São José dos Campos",
  "advogada direito de família",
  "direito civil",
  "contratos",
  "direito trabalhista",
  "assessoria jurídica",
  "divórcio",
  "guarda de filhos",
  "pensão alimentícia",
  "inventário",
  "OAB SP",
];

export const OG_IMAGE = `${SITE_URL}/opengraph-image`;

/**
 * JSON-LD principal: LegalService + Attorney (Person) + WebSite.
 * Retorna um grafo (@graph) único para inserir em uma tag <script type="application/ld+json">.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${SITE_URL}/#legalservice`,
      name: SITE_NAME,
      url: SITE_URL,
      image: OG_IMAGE,
      logo: `${SITE_URL}/icon.svg`,
      description: SITE_DESCRIPTION,
      priceRange: "$$",
      telephone: `+${CONTACT_PHONE_E164}`,
      email: CONTACT_EMAIL,
      areaServed: { "@type": "Country", name: "Brasil" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "São José dos Campos",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      sameAs: [WHATSAPP_HREF],
      founder: { "@id": `${SITE_URL}/#attorney` },
      provider: { "@id": `${SITE_URL}/#attorney` },
      makesOffer: [
        "Direito de Família",
        "Direito Civil",
        "Contratos",
        "Direito Trabalhista",
        "Assessoria Jurídica",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    {
      "@type": "Attorney",
      "@id": `${SITE_URL}/#attorney`,
      name: "Marcia Matias",
      givenName: "Marcia",
      familyName: "Matias",
      honorificPrefix: "Dra.",
      jobTitle: "Advogada",
      description:
        "Advogada com mais de 25 anos de atuação, especialista em Direito de Família, com prática consolidada em Direito Civil, Contratos, Direito Trabalhista e Assessoria Jurídica.",
      image: `${SITE_URL}/_next/image?url=%2Fmarcia.jpeg&w=640&q=80`,
      url: SITE_URL,
      telephone: `+${CONTACT_PHONE_E164}`,
      email: CONTACT_EMAIL,
      worksFor: { "@id": `${SITE_URL}/#legalservice` },
      memberOf: {
        "@type": "Organization",
        name: "Ordem dos Advogados do Brasil — Seção São Paulo",
        alternateName: "OAB/SP",
      },
      identifier: {
        "@type": "PropertyValue",
        propertyID: "OAB/SP",
        value: OAB_SP_NUMBER,
      },
      knowsAbout: [
        "Direito de Família",
        "Direito Civil",
        "Contratos",
        "Direito Trabalhista",
        "Assessoria Jurídica Empresarial",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "São José dos Campos",
        addressRegion: "SP",
        addressCountry: "BR",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#legalservice` },
    },
  ],
} as const;

/** Exibição pública do contato — pronto para uso em componentes/Schema */
export const SEO_CONTACT_DISPLAY = {
  phone: CONTACT_PHONE_DISPLAY,
  email: CONTACT_EMAIL,
  city: CONTACT_CITY,
};
