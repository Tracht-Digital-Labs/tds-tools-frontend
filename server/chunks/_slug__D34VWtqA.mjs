import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, j as renderTemplate } from "./sequence_B2Fiescb.mjs";
import { a as createComponent } from "./Layout_Q-uI4HlA.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { n as $$ToolPage, t as resolveToolRoute } from "./toolRoute_BNbzOQjN.mjs";
// src/pages/en/tools/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://tools.tracht-digital.de");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const data = await resolveToolRoute(String(Astro.params.slug ?? ""), "en");
	if (!data) return new Response("Not found", { status: 404 });
	return renderTemplate`${renderComponent($$result, "ToolPage", $$ToolPage, {
		"tool": data.tool,
		"allTools": data.allTools,
		"lang": "en",
		"overrides": data.overrides
	})}`;
}, "/src/pages/en/tools/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-tools-frontend/tds-tools-frontend/src/pages/en/tools/[slug].astro";
var $$url = "/en/tools/[slug]";
// \0virtual:astro:page:src/pages/en/tools/[slug]@_@astro
var page = () => _slug__exports;
export { page };
