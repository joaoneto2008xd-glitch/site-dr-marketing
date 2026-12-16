/**
 * Configuração centralizada de integrações reais da DR. MARKETING.
 * Os valores podem ser configurados ou sobrescritos via variáveis de ambiente do Vite (veja .env.example).
 * Nenhum dado fictício é utilizado como valor padrão.
 */

const DEFAULT_WHATSAPP_NUMBER = "5511912669349";
const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/dr_domarketing/";

const rawFormEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() ?? "";
const rawWhatsapp =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, "") ||
  DEFAULT_WHATSAPP_NUMBER;
const rawInstagram =
  (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() || DEFAULT_INSTAGRAM_URL;

export const siteConfig = {
  brandName: "DR. MARKETING",
  formEndpoint: rawFormEndpoint,
  whatsappNumber: rawWhatsapp,
  instagramUrl: rawInstagram,
  hasFormIntegration: rawFormEndpoint.length > 0 && /^https?:\/\//i.test(rawFormEndpoint),
  hasWhatsapp: rawWhatsapp.length >= 10,
  hasInstagram: rawInstagram.length > 0 && /^https?:\/\//i.test(rawInstagram),
} as const;

export function buildWhatsappUrl(message?: string): string | null {
  if (!siteConfig.hasWhatsapp) return null;
  const text =
    message ??
    "Olá! Gostaria de conversar sobre soluções digitais para a minha empresa com a Dr. Marketing.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
