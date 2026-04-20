/** Inscrição OAB São Paulo (exibição em rodapé, hero e identificação profissional) */
export const OAB_SP_NUMBER = "179.458";
export const OAB_SP_LABEL = `OAB/SP ${OAB_SP_NUMBER}`;

export const CONTACT_EMAIL = "marcia1matias@adv.oabsp.org.br";

/** DDI + DDD + número, apenas dígitos (wa.me / tel) */
export const CONTACT_PHONE_E164 = "5512997828490";

export const CONTACT_PHONE_DISPLAY = "+55 (12) 99782-8490";

export const CONTACT_CITY = "São José dos Campos · SP";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Vim pelo site e gostaria de falar com a Dra. Márcia Matias.";

export const WHATSAPP_HREF = `https://wa.me/${CONTACT_PHONE_E164}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE,
)}`;

export const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;

export const TEL_HREF = `tel:+${CONTACT_PHONE_E164}`;
