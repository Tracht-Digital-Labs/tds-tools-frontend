import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { m as toVcard } from "./model_BtSyk3Qb.mjs";
import { i as lookupCard, n as cardPath, t as CARD_HEADERS } from "./cardPage_zdkfWQTQ.mjs";
import { i as site } from "./site_B_iA8a1H.mjs";
// src/pages/karte/[slug].vcf.ts
var _slug__vcf_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
/**
* The card's contact as a vCard. No `attachment`: with `text/vcard` a phone
* opens its "add contact" flow, a desktop browser saves the file.
*/
var GET = async ({ params }) => {
	const slug = (params.slug ?? "").toLowerCase();
	const found = await lookupCard(slug);
	if (found.state !== "found") return new Response(null, {
		status: found.state === "missing" ? 404 : 503,
		headers: CARD_HEADERS
	});
	return new Response(toVcard(found.card, `${site.origin}${cardPath(slug, "de")}`), { headers: {
		...CARD_HEADERS,
		"Content-Type": "text/vcard; charset=utf-8",
		"Content-Disposition": `inline; filename="${slug}.vcf"`
	} });
};
// \0virtual:astro:page:src/pages/karte/[slug].vcf@_@ts
var page = () => _slug__vcf_exports;
export { page };
