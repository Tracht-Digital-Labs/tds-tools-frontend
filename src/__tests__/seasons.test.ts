import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (...parts: string[]) => readFileSync(join(SRC, ...parts), "utf8").replace(/\r\n/g, "\n");

describe("holiday seasons (tds-shared seasons)", () => {
  const layout = read("layouts", "Layout.astro");

  it("decides the season in the browser, before the first paint", () => {
    expect(layout).toContain("<script is:inline set:html={seasonBootScript()} />");
    expect(layout.indexOf("seasonBootScript()")).toBeLessThan(layout.indexOf("</head>"));
    expect(layout).toMatch(/<script>[\s\S]*?mountSeasonEggs\(\);\s*mountSeasonPress\(\{ also: "\.more-cta" \}\);[\s\S]*?<\/script>/);
  });

  it("lays the particles under every card and tool, as the body's first layer", () => {
    const body = layout.slice(layout.indexOf("<body>"));
    expect(body.indexOf("seasonSceneMarkup()")).toBeLessThan(body.indexOf("<a href=\"#main\""));
  });

  it("gives the body its own stacking context, or the layer hides under its ground", () => {
    expect(read("styles", "global", "seasons.css")).toMatch(/body\s*\{\s*isolation:\s*isolate;/);
  });

  it("takes the decoration from tds-shared, never a local copy", () => {
    expect(read("styles", "global.css")).toContain('@import "@tracht-digital-labs/tds-shared/styles/seasons.css";');
    expect(read("styles", "global", "seasons.css")).not.toMatch(/@keyframes/);
    expect(read("components", "Header.astro")).toMatch(/tds-season-hat-host[\s\S]*seasonHatMarkup\(\)/);
    expect(read("components", "Footer.astro")).toMatch(/tds-season-edge-host[\s\S]*seasonEdgeMarkup\(\)/);
    expect(read("components", "CatalogPage.astro")).toContain('seasonGreetingMarkup(lang, "p")');
  });

  it("keeps the season off paper", () => {
    expect(read("styles", "global", "seasons.css")).toMatch(/@media print\s*\{[\s\S]*\.tds-season-scene[\s\S]*display:\s*none !important/);
  });
});
