import type { APIRoute } from "astro";
import { toVcard } from "@tracht-digital-labs/tds-tool-businesscard/cardpage/model.ts";
import { CARD_HEADERS, cardPath, lookupCard } from "~/lib/cardPage";
import { site } from "~/lib/site";

export const prerender = false;

/**
 * The card's contact as a vCard. No `attachment`: with `text/vcard` a phone
 * opens its "add contact" flow, a desktop browser saves the file.
 */
export const GET: APIRoute = async ({ params }) => {
  const slug = (params.slug ?? "").toLowerCase();
  const found = await lookupCard(slug);
  if (found.state !== "found") {
    return new Response(null, { status: found.state === "missing" ? 404 : 503, headers: CARD_HEADERS });
  }
  return new Response(toVcard(found.card, `${site.origin}${cardPath(slug, "de")}`), {
    headers: { ...CARD_HEADERS, "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": `inline; filename="${slug}.vcf"` },
  });
};
