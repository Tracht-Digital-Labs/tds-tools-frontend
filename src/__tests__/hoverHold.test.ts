import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/**
 * A tool card clips its picture, so it cannot hold its resting area with a
 * pseudo-element: lifting from its own hover, it lost the pointer at its edge
 * and flickered. Its slot, the same size and never moving, takes the hover.
 */
describe("hover hold", () => {
  it("lifts a tool card from its slot, never from its own hover", () => {
    const shadows = read("styles/global/shadows.css");
    expect(shadows).toMatch(/\.tool-card-slot:hover > \.tool-card,\s*\.tool-card:focus-within \{\s*translate: -2px -2px;/);
    expect(shadows).not.toMatch(/\.tool-card:is\(:hover/);
    expect(read("styles/global/tools-nav.css")).not.toMatch(/\.tool-card:is\(:hover/);
  });

  it("puts every tool card in a slot", () => {
    expect(read("components/ToolCell.astro")).toContain('class="tool-grid__cell tool-card-slot"');
    expect(read("components/RelatedTools.astro")).toMatch(/<div class="tool-card-slot">\s*<a [^>]*class="tool-card"/);
  });
});
