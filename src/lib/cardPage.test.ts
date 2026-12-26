import { afterEach, describe, expect, it, vi } from "vitest";
import { CARD_HEADERS, lookupCard, respondToCard } from "./cardPage";

/**
 * A digital business card is a visitor's page, not site content: it is never
 * stored by the page cache (`no-store`), never indexed, and gone the moment
 * the API stops returning it (deleted, unpublished, subscription ended).
 */
function answer(status: number, body: unknown = {}) {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(body), { status })));
}

afterEach(() => vi.unstubAllGlobals());

describe("a card page", () => {
  it("shows a card the API returns, checked again", async () => {
    answer(200, { card: { slug: "anna", data: { name: "Anna", website: "javascript:alert(1)", email: "a@example.org" } } });
    const found = await lookupCard("anna");
    expect(found.state).toBe("found");
    if (found.state === "found") expect(found.card.website).toBe("");
  });

  it("is missing when the API says so, and unavailable when the API fails", async () => {
    answer(404);
    expect((await lookupCard("anna")).state).toBe("missing");
    answer(500);
    expect((await lookupCard("anna")).state).toBe("unavailable");
  });

  it("asks the API nothing for an address that breaks the rule", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    expect((await lookupCard("../admin")).state).toBe("missing");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("is never stored and never indexed, whatever the outcome", () => {
    for (const [state, status] of [["found", 200], ["missing", 404], ["unavailable", 503]] as const) {
      const response = { status: 200, headers: new Headers() };
      respondToCard(response, state === "found" ? { state, card: {} as never } : { state });
      expect(response.status).toBe(status);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(response.headers.get("X-Robots-Tag")).toBe(CARD_HEADERS["X-Robots-Tag"]);
    }
  });
});
