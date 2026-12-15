import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOOL_OFFERS, allOfferUrls, toolOffer } from "./toolOffers";
import { copy } from "./i18n";

const guideSlugs = readdirSync("src/content/guides").map((f) => f.replace(/\.ts$/, ""));

describe("the service under every tool (#2)", () => {
  it("maps every tool page (each has a guide) to a service, and nothing else", () => {
    expect(Object.keys(TOOL_OFFERS).sort()).toEqual([...guideSlugs].sort());
  });

  it("links German pages to German targets and English pages to English ones", () => {
    for (const slug of guideSlugs) {
      const de = toolOffer(slug, "de")!;
      const en = toolOffer(slug, "en")!;
      expect(de.href, slug).not.toMatch(/\/en\//);
      expect(en.href, slug).toMatch(/\/en\//);
      expect(de.label).not.toBe(en.label);
    }
  });

  it("points only at the shop and the landing page, over https", () => {
    for (const url of allOfferUrls()) {
      expect(url).toMatch(/^https:\/\/(shop\.)?tracht-digital\.de\//);
    }
  });

  it("names the maker with its seat in both languages and addresses no one", () => {
    expect(copy.de.offer.maker).toBe("Diese Werkzeuge baut Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg.");
    expect(copy.en.offer.maker).toMatch(/based in Schwarzenbek near Hamburg/);
    expect(copy.de.offer.maker).not.toMatch(/\b(Sie|du|Ihr|dein)\b/);
  });

  it("is rendered on the tool page", () => {
    expect(readFileSync("src/components/ToolPage.astro", "utf8")).toContain("<ToolOffer slug={tool.slug} lang={lang} />");
  });
});
