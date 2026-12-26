import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { copy } from "./i18n";
import { ONLINE_TOOLS, staysOnDevice } from "./dataFlow";

/**
 * "No upload, nothing stored" is printed on the catalog and on every local
 * tool page (2026-12-16). These tests hold the claim to the code: any file
 * in a tool pack that can reach the network or browser storage must belong
 * to a tool listed in ONLINE_TOOLS, which the page names as an exception.
 */
const PACKS = "node_modules/@tracht-digital-labs";
const REACHES_OUT =
  /\bfetch\b|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB|caches\.open|document\.cookie|navigator\.storage/;

/** Pack source files known to reach out, and the tool each one serves. */
const KNOWN: Record<string, string> = {
  "tds-tool-office/islands/travelCost.ts": "anfahrtskosten-rechner",
  "tds-tool-devkit/src/studio/api.ts": "designsystem-studio",
  "tds-tool-devkit/src/studio/exportRoute.ts": "designsystem-studio",
  // Names localStorage only to say the studio does not use it.
  "tds-tool-devkit/islands/studio/Studio.tsx": "designsystem-studio",
  "tds-tool-businesscard/src/cardpage/api.ts": "digitale-visitenkarte",
};

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "dist" || name === "node_modules" ? [] : sourceFiles(path);
    return /\.(ts|tsx|js|mjs|astro)$/.test(name) && !/\.test\.|\.d\.ts$/.test(name) ? [path] : [];
  });
}

describe("which tools send anything off the device (2026-12-16)", () => {
  const packs = readdirSync(PACKS).filter((name) => name.startsWith("tds-tool-"));

  it("finds every pack file that reaches the network or storage among the listed exceptions", () => {
    const reaching = packs
      .flatMap((pack) => sourceFiles(join(PACKS, pack)))
      .filter((file) => REACHES_OUT.test(readFileSync(file, "utf8")))
      .map((file) => relative(PACKS, file).replace(/\\/g, "/"));
    for (const file of reaching) {
      expect(KNOWN[file], `${file} reaches out but belongs to no tool in ONLINE_TOOLS`).toBeDefined();
    }
    for (const slug of Object.values(KNOWN)) {
      expect(staysOnDevice(slug), slug).toBe(false);
    }
  });

  it("explains every exception in both languages", () => {
    for (const [slug, text] of Object.entries(ONLINE_TOOLS)) {
      expect(text.de.length, slug).toBeGreaterThan(60);
      expect(text.en.length, slug).toBeGreaterThan(60);
    }
  });

  it("names exactly the exceptions in the catalog FAQ", () => {
    const names: Record<string, { de: string; en: string }> = {
      "anfahrtskosten-rechner": { de: "Anfahrtskosten-Rechner", en: "Travel Cost Calculator" },
      "designsystem-studio": { de: "Designsystem-Studio", en: "Design System Studio" },
      "digitale-visitenkarte": { de: "digitale Visitenkarte", en: "Digital Business Card" },
    };
    expect(Object.keys(names).sort()).toEqual(Object.keys(ONLINE_TOOLS).sort());
    for (const lang of ["de", "en"] as const) {
      const answer = copy[lang].catalogFaq.find((item) => /hochgeladen|uploaded/.test(item.q))?.a ?? "";
      for (const name of Object.values(names)) expect(answer).toContain(name[lang]);
    }
  });
});
