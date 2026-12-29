import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_B2Fiescb.mjs";
import { a as createComponent } from "./Layout_Q-uI4HlA.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { t as $$CardPageView } from "./CardPageView_CNsSYDd3.mjs";
import { a as respondToCard, i as lookupCard } from "./cardPage_zdkfWQTQ.mjs";
// src/pages/en/karte/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://tools.tracht-digital.de");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = (Astro.params.slug ?? "").toLowerCase();
	const found = await lookupCard(slug);
	respondToCard(Astro.response, found);
	return renderTemplate`${renderComponent($$result, "CardPageView", $$CardPageView, {
		"lang": "en",
		"slug": slug,
		"found": found
	})}`;
}, "/src/pages/en/karte/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-tools-frontend/tds-tools-frontend/src/pages/en/karte/[slug].astro";
var $$url = "/en/karte/[slug]";
// \0virtual:astro:page:src/pages/en/karte/[slug]@_@astro
var page = () => _slug__exports;
export { page };
