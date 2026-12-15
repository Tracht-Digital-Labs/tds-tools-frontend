// Every service URL under a tool (src/lib/toolOffers.ts) must be a page the
// shop or the landing page lists in its sitemap (#2). Needs the network:
// `npm run check:offers`.
const sitemaps = ["https://shop.tracht-digital.de/sitemap-index.xml", "https://tracht-digital.de/sitemap-index.xml"];
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const listed = new Set();
for (const index of sitemaps) {
  for (const sitemap of locs(await (await fetch(index)).text())) {
    for (const url of locs(await (await fetch(sitemap)).text())) listed.add(url.replace(/\/$/, ""));
  }
}
const src = await import("node:fs").then((fs) => fs.readFileSync(new URL("../src/lib/toolOffers.ts", import.meta.url), "utf8"));
const base = { SHOP: "https://shop.tracht-digital.de", LANDING: "https://tracht-digital.de" };
const urls = [...src.matchAll(/href: `\$\{(SHOP|LANDING)\}([^`]+)`/g)].map((m) => base[m[1]] + m[2]);
const missing = urls.filter((u) => !listed.has(u.replace(/\/$/, "")));
console.log(`${urls.length} service URLs, ${listed.size} sitemap URLs`);
if (missing.length) {
  console.error("Not in any sitemap:\n" + missing.join("\n"));
  process.exit(1);
}
console.log("every service URL is in a sitemap");
