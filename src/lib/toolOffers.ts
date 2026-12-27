/**
 * The service that fits each tool (2026-12-15, tds-tools-frontend#2, mapping
 * confirmed by Julian): the tools bring most of the domain's impressions, and
 * this is their one way to the offer behind them. One list, keyed by tool slug;
 * the targets are pages of the shop and the landing page, not part of the tool
 * packs, so they live here and not in the catalog contract.
 *
 * Every URL is copied from those sites' sitemaps, the English one from the
 * German page's hreflang. `npm run check:offers` fetches the sitemaps and
 * fails on any URL they do not list.
 */
import type { Lang } from "./seo";

export interface ToolOffer {
  label: string;
  href: string;
}

const SHOP = "https://shop.tracht-digital.de";
const LANDING = "https://tracht-digital.de";

/** The targets, each once. */
const offers = {
  invoicing: {
    de: { label: "Rechnungen digital schreiben", href: `${SHOP}/produkt/rechnungen-digital-schreiben` },
    en: { label: "Digital invoicing setup", href: `${SHOP}/en/product/digital-invoicing-setup` },
  },
  accessibilityStatement: {
    de: { label: "Erklärung zur Barrierefreiheit einbinden", href: `${SHOP}/produkt/erklaerung-zur-barrierefreiheit` },
    en: { label: "Accessibility statement setup", href: `${SHOP}/en/product/accessibility-statement-setup` },
  },
  speed: {
    de: { label: "Ladezeit optimieren", href: `${SHOP}/produkt/ladezeit-optimieren` },
    en: { label: "Website speed optimisation", href: `${SHOP}/en/product/website-speed-optimisation` },
  },
  filing: {
    de: { label: "Digitale Ablage einrichten", href: `${SHOP}/produkt/digitale-ablage-einrichten` },
    en: { label: "Digital filing system setup", href: `${SHOP}/en/product/digital-filing-system-setup` },
  },
  legalPages: {
    de: { label: "Impressum und Datenschutzerklärung einbinden", href: `${SHOP}/produkt/impressum-und-datenschutz-einbinden` },
    en: { label: "Legal notice and privacy policy setup", href: `${SHOP}/en/product/legal-notice-and-privacy-policy-setup` },
  },
  aiWorkshop: {
    de: { label: "KI im Büro: Praxis-Workshop", href: `${SHOP}/produkt/ki-im-buero-workshop` },
    en: { label: "AI at work: hands-on workshop", href: `${SHOP}/en/product/ai-at-work-workshop` },
  },
  accessibilityCheck: {
    de: { label: "Barrierefreiheits-Check (BFSG)", href: `${SHOP}/produkt/barrierefreiheits-check-bfsg` },
    en: { label: "Accessibility check", href: `${SHOP}/en/product/accessibility-check` },
  },
  passwordManager: {
    de: { label: "Passwortmanager für das Team", href: `${SHOP}/produkt/passwortmanager-fuer-das-team` },
    en: { label: "Password manager for your team", href: `${SHOP}/en/product/password-manager-for-your-team` },
  },
  businessProfile: {
    de: { label: "Google-Unternehmensprofil einrichten", href: `${SHOP}/produkt/google-unternehmensprofil-einrichten` },
    en: { label: "Google Business Profile setup", href: `${SHOP}/en/product/google-business-profile-setup` },
  },
  seo: {
    de: { label: "SEO & Sichtbarkeit", href: `${SHOP}/kategorie/seo-sichtbarkeit` },
    en: { label: "SEO & visibility", href: `${SHOP}/en/category/seo-sichtbarkeit` },
  },
  webPresence: {
    de: { label: "Websites und Webauftritt", href: `${LANDING}/leistungen/webauftritt` },
    en: { label: "Websites and web presence", href: `${LANDING}/en/services/web-presence` },
  },
  processes: {
    de: { label: "Digitale Abläufe und Prozessoptimierung", href: `${LANDING}/leistungen/prozessoptimierung` },
    en: { label: "Digital workflows and process optimisation", href: `${LANDING}/en/services/process-optimization` },
  },
  tailored: {
    de: { label: "Individuelle Software und Automatisierung", href: `${LANDING}/leistungen/individuelle-loesungen` },
    en: { label: "Custom software and automation", href: `${LANDING}/en/services/tailored-solutions` },
  },
} satisfies Record<string, Record<Lang, ToolOffer>>;

export type OfferId = keyof typeof offers;

/** Tool slug → its service. */
export const TOOL_OFFERS: Record<string, OfferId> = {
  "anfahrtskosten-rechner": "invoicing",
  "barrierefreiheitserklaerung-generator": "accessibilityStatement",
  "bild-auf-bearbeitung-pruefen": "aiWorkshop",
  "bild-komprimieren": "speed",
  "bilder-zu-pdf": "filing",
  "datenschutzerklaerung-generator": "legalPages",
  "designsystem-studio": "webPresence",
  "digitale-visitenkarte": "webPresence",
  "etiketten-drucken": "processes",
  "impressum-generator": "legalPages",
  "json-formatter": "tailored",
  "ki-kennzeichnung-bilder": "aiWorkshop",
  "kontrast-checker": "accessibilityCheck",
  "passwort-generator": "passwordManager",
  "pdf-komprimieren": "filing",
  "pdf-wasserzeichen": "filing",
  "pdf-werkzeuge": "filing",
  "pdf-zu-bildern": "filing",
  "qr-code-generator": "businessProfile",
  stundenzettel: "processes",
  "texte-vergleichen": "filing",
  texterkennung: "filing",
  "utm-link-generator": "seo",
  "visitenkarten-designer": "webPresence",
};

export function toolOffer(slug: string, lang: Lang): ToolOffer | null {
  const id = TOOL_OFFERS[slug];
  return id ? offers[id][lang] : null;
}

/** Every target URL, for the sitemap check. */
export function allOfferUrls(): string[] {
  return Object.values(offers).flatMap((o) => [o.de.href, o.en.href]);
}
