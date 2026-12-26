import { normalize, slugError, type CardPageData } from "@tracht-digital-labs/tds-tool-businesscard/cardpage/model.ts";
import { apiBase } from "./connection";
import { PublicHttpError, readPublicJson } from "./publicFetch";
import type { Lang } from "./seo";

/**
 * A published digital business card, read at request time from
 * `tds-ext-tools-pkg` (`GET /tools/card`, public, no site key).
 *
 * The API answers only for a card that is published and whose owner still has
 * the premium; everything else is a 404 there and "missing" here. Nothing is
 * cached on this side: the page and its vCard send `no-store`, so a deleted
 * card or an ended subscription takes the page down at once.
 */
export type CardLookup = { state: "found"; card: CardPageData } | { state: "missing" } | { state: "unavailable" };

export async function lookupCard(slug: string): Promise<CardLookup> {
  if (slugError(slug) !== null) return { state: "missing" };
  try {
    const res = await readPublicJson<{ card?: { data?: unknown } }>(`${apiBase()}/tools/card?slug=${encodeURIComponent(slug)}`);
    const card = normalize(res.card?.data);
    return card ? { state: "found", card } : { state: "missing" };
  } catch (e) {
    return e instanceof PublicHttpError && e.status === 404 ? { state: "missing" } : { state: "unavailable" };
  }
}

/** The headers of every card response: never stored, never indexed. */
export const CARD_HEADERS = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } as const;

/** Status and headers of a card page, set by the page before anything renders. */
export function respondToCard(response: ResponseInit & { headers: Headers }, found: CardLookup): void {
  for (const [name, value] of Object.entries(CARD_HEADERS)) response.headers.set(name, value);
  if (found.state !== "found") response.status = found.state === "missing" ? 404 : 503;
}

export function cardPath(slug: string, lang: Lang): string {
  return `${lang === "en" ? "/en" : ""}/karte/${slug}`;
}

export const cardVcardPath = (slug: string) => `/karte/${slug}.vcf`;
