import type { Lang } from "./seo";

/**
 * Which tools send anything off the device (2026-12-16).
 *
 * Every other tool reads its files with the browser's own file access,
 * computes on the device and hands the result back as a download or for
 * copying: nothing is uploaded and nothing is stored, not even in browser
 * storage. `dataFlow.test.ts` reads the tool packs and fails when a file
 * that can reach the network or browser storage belongs to no tool listed
 * here, so this list cannot quietly go stale.
 *
 * Each entry says, in the page's words, what leaves the device and why.
 * The full account stays in the tool's guide ("Was mit den Daten passiert").
 */
export const ONLINE_TOOLS: Readonly<Record<string, Record<Lang, string>>> = {
  "anfahrtskosten-rechner": {
    de: "Beim Klick auf „Anfahrt berechnen“ geht die Zieladresse an OpenStreetMap Nominatim, die Koordinaten gehen an den Routendienst OSRM. Ein Browser allein kennt keine Straßen. Gespeichert wird auch hier nichts.",
    en: "On “Calculate travel cost” the destination address goes to OpenStreetMap Nominatim and the coordinates go to the OSRM route service. A browser alone knows no roads. Nothing is stored here either.",
  },
  "designsystem-studio": {
    de: "Gestaltet wird im Browser, den Export baut aber der Server dieser Website. Dafür wird der aktuelle Entwurf übertragen und danach nicht aufbewahrt. Projekte speichert der Server nur für Premium-Konten und nur nach einem Klick auf „Speichern“.",
    en: "Designing happens in the browser, but this site's server builds the export. The current draft is sent for that and not kept afterwards. The server stores projects only for premium accounts and only after a click on “Save”.",
  },
  "digitale-visitenkarte": {
    de: "Die Karte soll für andere erreichbar sein, deshalb speichert der Server sie nach einem Klick auf „Speichern“, nur für Premium-Konten. Öffentlich ist sie nur, solange das Abo läuft; löschen lässt sie sich jederzeit.",
    en: "The card is meant to be reachable by others, so the server stores it after a click on “Save”, for premium accounts only. It is public only while the subscription runs and can be deleted at any time.",
  },
};

/** Whether a tool keeps everything on the device. */
export function staysOnDevice(slug: string): boolean {
  return !(slug in ONLINE_TOOLS);
}
