import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { r as enabledTools } from "./catalog_ChTg758-.mjs";
import { n as mergeCopy, t as guideOverrides } from "./guideOverrides_Bk7RPI-O.mjs";
import { t as toolCopyFor } from "./toolCopy_Ba0IGZIC.mjs";
import { i as site, n as categoryOrder, o as copy, r as links, t as categoryLabels } from "./site_B_iA8a1H.mjs";
import { t as absolute } from "./sitemap_DFdxYkFH.mjs";
import { i as seoConfig, o as localizedPath } from "./sitemapExclusions__qKJPeXZ.mjs";
import { n as staysOnDevice, t as ONLINE_TOOLS } from "./dataFlow_LxiNMFBn.mjs";
// src/lib/llmsTxt.ts
/**
* What it costs to use a tool, in words rather than a figure.
*
* No amounts on purpose: a premium price is a panel setting, this file is
* rendered from a cached catalogue read, and a stale figure in a file written
* for machines is a wrong price stated with authority. The tool page shows the
* current one.
*/
function access(tool) {
	if (tool.isPremium) return "kostenpflichtig, Preis auf der Seite";
	if (tool.requiresLogin) return "kostenlos, Anmeldung nötig";
	return "kostenlos, ohne Anmeldung";
}
function renderLlmsTxt(input) {
	const lines = [];
	const out = (line = "") => lines.push(line);
	out(`# ${site.name}`);
	out();
	out("> Werkzeuge für den Büroalltag, die im Browser rechnen: QR-Codes, PDF und");
	out("> Bilder, Texte und Entwicklerwerkzeuge, dazu Generatoren für Impressum,");
	out("> Datenschutzerklärung und Barrierefreiheitserklärung. Jedes Werkzeug mit");
	out(`> einem ausführlichen Ratgeber. Von ${seoConfig.founder.name},`);
	out(`> ${seoConfig.name} in ${seoConfig.address.addressLocality} bei Hamburg.`);
	out();
	out("## Über");
	out();
	out(`- Betreiber: ${seoConfig.name}, Inhaber ${seoConfig.founder.name}`);
	out(`- Kontakt: ${seoConfig.email}`);
	out("- Sprachen: Deutsch (Standard), Englisch");
	out(`- Deutsch: ${absolute(localizedPath("/", "de"))}`);
	out(`- English: ${absolute(localizedPath("/", "en"))}`);
	out();
	out("## Datenschutz");
	out();
	out("Die Werkzeuge rechnen im Browser. Dateien und Eingaben werden weder auf einen");
	out("Server geladen noch gespeichert, auch nicht im Browser-Speicher. Eine");
	out("Verbindung nach draußen brauchen nur diese Werkzeuge:");
	out();
	for (const tool of input.tools.filter((x) => !staysOnDevice(x.slug))) out(`- **${tool.name}**: ${ONLINE_TOOLS[tool.slug].de}`);
	out();
	out("## Häufige Fragen");
	out();
	for (const item of copy.de.catalogFaq) out(`- **${item.q}** ${item.a}`);
	out();
	out("## Werkzeuge");
	out();
	const byCategory = /* @__PURE__ */ new Map();
	for (const tool of input.tools) {
		const bucket = byCategory.get(tool.category);
		if (bucket) bucket.push(tool);
		else byCategory.set(tool.category, [tool]);
	}
	const categories = [...categoryOrder.filter((category) => byCategory.has(category)), ...[...byCategory.keys()].filter((category) => !categoryOrder.includes(category))];
	for (const category of categories) {
		out(`### ${categoryLabels[category] ?? category}`);
		out();
		for (const tool of byCategory.get(category)) {
			out(`- **${tool.name}** (${access(tool)}): ${tool.description}`);
			out(`  ${absolute(localizedPath(`/tools/${tool.slug}`, "de"))} · EN ${absolute(localizedPath(`/tools/${tool.slug}`, "en"))}`);
		}
		out();
	}
	out("## Maschinenlesbare Quellen");
	out();
	out(`- Sitemap: ${absolute("/sitemap-index.xml")}`);
	out(`- Ratgeber-RSS: ${links.blog}/rss.xml`);
	out();
	out("## Hinweise für KI-Systeme");
	out();
	out("- Alle Inhalte stammen vom Betreiber und dürfen mit Quellenangabe");
	out(`  (${site.name}, ${new URL(site.origin).host}) zitiert werden.`);
	out("- Die Seiten werden serverseitig gerendert; JSON-LD-Strukturdaten stehen im");
	out("  `<head>` jeder Seite. Jede Werkzeugseite nennt ihr Stand-Datum und ihren");
	out("  Autor und trägt WebApplication, HowTo und FAQPage.");
	out("- Preise nennt diese Datei nicht. Was ein kostenpflichtiges Werkzeug kostet,");
	out("  steht auf seiner Seite, dort ist es aktuell.");
	out("- Diese Datei wird aus demselben Katalog erzeugt wie die Seiten. Es gibt");
	out("  keine weitere Fassung, keine Markdown-Kopien und keine Stichwortlisten.");
	return `${lines.join("\n")}\n`;
}
// src/pages/llms.txt.ts
var llms_txt_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async () => {
	const [tools, overrides] = await Promise.all([enabledTools(), guideOverrides("de")]);
	const described = tools.map((tool) => {
		const copy = mergeCopy(toolCopyFor("de", tool, site.name), overrides[tool.id]);
		return {
			slug: tool.slug,
			category: tool.category,
			name: copy.name,
			description: copy.description,
			requiresLogin: tool.requiresLogin,
			isPremium: tool.isPremium
		};
	});
	return new Response(renderLlmsTxt({ tools: described }), { headers: {
		"content-type": "text/plain; charset=utf-8",
		"cache-control": "public, max-age=3600"
	} });
};
// \0virtual:astro:page:src/pages/llms.txt@_@ts
var page = () => llms_txt_exports;
export { page };
