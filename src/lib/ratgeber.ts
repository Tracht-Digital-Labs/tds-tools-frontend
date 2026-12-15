/**
 * The Ratgeber article of a tool (`blog_slug`, chosen per tool in the panel).
 *
 * Every tool page points at the Ratgeber: with the blog CMS composed in the
 * API it SHOWS the assigned article (`/content/blog/{slug}`), without it — or
 * when the article is missing in this language — it links to the article on
 * the blog, and a tool without an assignment links to the Ratgeber itself.
 *
 * Read without the site key; see `publicFetch.ts` for why.
 */
import { apiBase } from "./connection";
import { memoisedOr } from "./contentFetch";
import { PublicHttpError, readPublicJson } from "./publicFetch";
import { links } from "./site";
import type { Lang } from "./seo";
import type { ToolCategory } from "@tracht-digital-labs/tds-tools-contract";

export interface RatgeberArticle {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  url: string;
  readingMinutes: number | null;
}

const DEMO_MODE = import.meta.env.PUBLIC_DEMO_MODE === "true";
const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,158}[a-z0-9])?$/;

/** The article on the blog: German at the root, English under `/en/`. */
export function ratgeberUrl(slug: string | null, lang: Lang): string {
  const root = lang === "en" ? `${links.blog}/en` : links.blog;
  return slug && SLUG.test(slug) ? `${root}/${slug}` : `${root}/`;
}

interface PostResponse {
  post?: { slug?: unknown; title?: unknown; excerpt?: unknown; body?: unknown; readingMinutes?: unknown };
}

/** Normalise one post; null when it lacks a title or a body. */
export function parseArticle(data: PostResponse, slug: string, lang: Lang): RatgeberArticle | null {
  const p = data.post;
  if (!p || typeof p.title !== "string" || p.title.trim() === "" || typeof p.body !== "string" || p.body.trim() === "") {
    return null;
  }
  return {
    slug,
    title: p.title.trim(),
    excerpt: typeof p.excerpt === "string" ? p.excerpt.trim() : "",
    body: p.body,
    url: ratgeberUrl(slug, lang),
    readingMinutes: typeof p.readingMinutes === "number" ? p.readingMinutes : null,
  };
}

/**
 * The article; "missing" when the CMS answers that it does not exist in this
 * language (a 404, remembered); null for no slug, no blog CMS or the API
 * unreachable (a failure the cache does not keep).
 */
export function ratgeberArticle(slug: string | null, lang: Lang): Promise<RatgeberArticle | "missing" | null> {
  if (DEMO_MODE || !slug || !SLUG.test(slug)) return Promise.resolve(null);
  return memoisedOr(
    `tools:ratgeber:${lang}:${slug}`,
    async () => {
      try {
        const data = await readPublicJson<PostResponse>(`${apiBase()}/content/blog/${slug}?lang=${lang}`);
        return parseArticle(data, slug, lang);
      } catch (err) {
        if (err instanceof PublicHttpError && err.status === 404) return "missing";
        throw err;
      }
    },
    () => null,
    `Ratgeber article "${slug}" (linked instead)`,
  );
}

/** One article as a card on the tool page (2026-12-15). */
export interface RatgeberCard {
  slug: string;
  title: string;
  excerpt: string;
  url: string;
  category: string;
  readingMinutes: number | null;
}

interface ListedPost {
  slug?: unknown;
  title?: unknown;
  excerpt?: unknown;
  category?: unknown;
  tags?: unknown;
  readingMinutes?: unknown;
  publishedAt?: unknown;
}

/** A listed post the card can use, with its tags for matching. */
export interface ListedArticle extends RatgeberCard {
  tags: string[];
  publishedAt: string;
}

/** Normalise the public list; drops entries without a slug or a title. */
export function parseList(data: { posts?: ListedPost[] }, lang: Lang): ListedArticle[] {
  return (data.posts ?? []).flatMap((p) => {
    if (typeof p.slug !== "string" || !SLUG.test(p.slug) || typeof p.title !== "string" || p.title.trim() === "") return [];
    return [
      {
        slug: p.slug,
        title: p.title.trim(),
        excerpt: typeof p.excerpt === "string" ? p.excerpt.trim() : "",
        url: ratgeberUrl(p.slug, lang),
        category: typeof p.category === "string" ? p.category : "",
        readingMinutes: typeof p.readingMinutes === "number" ? p.readingMinutes : null,
        tags: typeof p.tags === "string" ? p.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [],
        publishedAt: typeof p.publishedAt === "string" ? p.publishedAt : "",
      },
    ];
  });
}

/** The newest published articles in this language (`/content/blog`, no site key). */
export function ratgeberList(lang: Lang): Promise<ListedArticle[]> {
  if (DEMO_MODE) return Promise.resolve([]);
  return memoisedOr(
    `tools:ratgeber-list:${lang}`,
    async () => parseList(await readPublicJson<{ posts?: ListedPost[] }>(`${apiBase()}/content/blog?lang=${lang}&limit=50`), lang),
    () => [],
    "Ratgeber article list",
  );
}

/**
 * The Ratgeber categories that fit each tool category, in order of fit
 * (2026-12-15). Tool keywords and blog tags rarely share a word, so the
 * match runs on categories, which both sides keep deliberately. The names
 * are the blog's category names per language.
 */
const TOPICS: Record<ToolCategory, Record<Lang, string[]>> = {
  media: { de: ["Digitalisierung", "Webauftritt"], en: ["Digitalization", "Web presence"] },
  content: { de: ["Digitalisierung"], en: ["Digitalization"] },
  compliance: { de: ["Webauftritt", "IT-Sicherheit"], en: ["Web presence", "IT security"] },
  design: { de: ["Webauftritt", "Konzept"], en: ["Web presence", "Concept"] },
  developer: { de: ["Werkzeuge"], en: ["Tools"] },
  security: { de: ["IT-Sicherheit"], en: ["IT security"] },
  marketing: { de: ["Webauftritt", "Webshop"], en: ["Web presence", "Online shop"] },
  business: { de: ["Digitalisierung", "Werkzeuge"], en: ["Digitalization", "Tools"] },
  other: { de: ["Werkzeuge"], en: ["Tools"] },
};

export function ratgeberTopics(category: ToolCategory, lang: Lang): string[] {
  return TOPICS[category]?.[lang] ?? [];
}

/**
 * The cards under a tool: the article assigned in the panel first, then the
 * newest in the Ratgeber categories that fit the tool, then the newest
 * overall, up to `n`.
 */
export function pickArticles(
  list: ListedArticle[],
  assigned: RatgeberCard | null,
  topics: readonly string[],
  n = 3,
): RatgeberCard[] {
  const rank = (a: ListedArticle) => {
    const i = topics.indexOf(a.category);
    return i === -1 ? topics.length : i;
  };
  const rest = list
    .filter((a) => a.slug !== assigned?.slug)
    .sort((x, y) => rank(x) - rank(y) || y.publishedAt.localeCompare(x.publishedAt))
    .map(({ tags: _tags, publishedAt: _published, ...card }) => card);
  return [...(assigned ? [assigned] : []), ...rest].slice(0, n);
}
