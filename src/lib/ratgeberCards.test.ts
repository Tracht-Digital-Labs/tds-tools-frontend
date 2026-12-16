import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseList, pickArticles, ratgeberTopics, type ListedArticle } from "./ratgeber";

const post = (slug: string, category: string, publishedAt: string): ListedArticle => ({
  slug, title: slug, excerpt: "", url: `https://blog.tracht-digital.de/${slug}`, category, readingMinutes: 3, tags: [], publishedAt,
});

describe("the Ratgeber cards under a tool (2026-12-15)", () => {
  const list = [
    post("neu-werkzeuge", "Werkzeuge", "2026-12-10"),
    post("alt-sicherheit", "IT-Sicherheit", "2026-10-01"),
    post("neu-sicherheit", "IT-Sicherheit", "2026-11-20"),
    post("web", "Webauftritt", "2026-11-01"),
  ];

  it("puts the assigned article first, then the fitting category newest first, then the newest", () => {
    const assigned = { slug: "web", title: "web", excerpt: "", url: "u", category: "Webauftritt", readingMinutes: null };
    const cards = pickArticles(list, assigned, ratgeberTopics("security", "de"));
    expect(cards.map((c) => c.slug)).toEqual(["web", "neu-sicherheit", "alt-sicherheit"]);
  });

  it("falls back to the newest when no category fits, and never shows more than three", () => {
    expect(pickArticles(list, null, []).map((c) => c.slug)).toEqual(["neu-werkzeuge", "neu-sicherheit", "web"]);
  });

  it("names a Ratgeber category for every tool category in both languages", () => {
    for (const c of ["content", "developer", "design", "marketing", "media", "security", "business", "compliance", "other"] as const) {
      expect(ratgeberTopics(c, "de").length, c).toBeGreaterThan(0);
      expect(ratgeberTopics(c, "en").length, c).toBe(ratgeberTopics(c, "de").length);
    }
  });

  it("drops list entries without a valid slug or title", () => {
    const parsed = parseList({ posts: [{ slug: "ok-slug", title: "Titel", tags: "a, b" }, { slug: "Bad Slug", title: "x" }, { slug: "no-title" }] }, "de");
    expect(parsed.map((p) => p.slug)).toEqual(["ok-slug"]);
    expect(parsed[0].tags).toEqual(["a", "b"]);
  });
});

describe("the tool page uses the full width (2026-12-15)", () => {
  const page = readFileSync("src/components/ToolPage.astro", "utf8");
  const css = readFileSync("src/styles/global/tool-columns.css", "utf8");

  it("places the steps in short beside the tool and the guide in two columns from 80rem", () => {
    expect(page).toContain("<ToolQuickSteps guide={guide} lang={lang} />");
    expect(css).toMatch(/@media \(min-width: 80rem\)\s*{\s*\.tool-top\s*{\s*display: grid;/);
    expect(css).toMatch(/\.tool-guide__grid\s*{\s*grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\);/);
  });

  it("keeps the order tool, guide, Ratgeber, related tools, maker sentence", () => {
    const order = ["<ToolBody", "<ToolGuide", "<ToolRatgeber", "<RelatedTools", "<ToolOffer"].map((tag) => page.indexOf(tag));
    expect(order.every((i) => i > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
});
