import { C as renderComponent, M as maybeRenderHead, j as renderTemplate, w as Fragment$2 } from "./sequence_B2Fiescb.mjs";
import { t as createAstro } from "./compiler_1WDe2ELJ.mjs";
import { t as CardPage } from "./CardPage_CEI2VYtV.mjs";
import { a as createComponent, t as $$Layout } from "./Layout_Q-uI4HlA.mjs";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { n as cardPath, r as cardVcardPath } from "./cardPage_zdkfWQTQ.mjs";
import { i as site } from "./site_B_iA8a1H.mjs";
import { i as seoConfig } from "./sitemapExclusions__qKJPeXZ.mjs";
// src/components/CardQr.tsx
/**
* QR code and share button of a digital business card (`/karte/<address>`).
*
* Drawn in the browser on purpose: a server-side `qrcode` render once took a
* page down with a 500. The code goes in as an <img> from a data URL, never as
* markup. The share button stays hidden until the browser can share or copy.
*/
var COPY = {
	de: {
		alt: "QR-Code zu dieser Visitenkarte",
		share: "Link teilen",
		done: "Link kopiert"
	},
	en: {
		alt: "QR code for this business card",
		share: "Share link",
		done: "Link copied"
	}
};
function CardQr({ url, lang = "de" }) {
	const t = COPY[lang];
	const [src, setSrc] = useState(null);
	const [canShare, setCanShare] = useState(false);
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		QRCode.toString(url, {
			type: "svg",
			margin: 0,
			errorCorrectionLevel: "M"
		}).then((svg) => setSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)).catch(() => setSrc(null));
		setCanShare(typeof navigator.share === "function" || !!navigator.clipboard);
	}, [url]);
	const share = async () => {
		try {
			if (typeof navigator.share === "function") await navigator.share({ url });
			else {
				await navigator.clipboard.writeText(url);
				setCopied(true);
			}
		} catch {}
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [src && /* @__PURE__ */ jsx("img", {
		className: "cardpage__qr-code",
		src,
		alt: t.alt,
		width: 160,
		height: 160
	}), canShare && /* @__PURE__ */ jsx("button", {
		type: "button",
		className: "btn btn-ghost",
		onClick: share,
		children: copied ? t.done : t.share
	})] });
}
// src/components/CardPageView.astro
createAstro("https://tools.tracht-digital.de");
var $$CardPageView = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardPageView;
	const { lang, slug, found } = Astro.props;
	const ui = {
		de: {
			eyebrow: "Digitale Visitenkarte",
			missing: "Diese Visitenkarte gibt es nicht oder nicht mehr.",
			unavailable: "Die Visitenkarte ist gerade nicht erreichbar. Bitte später noch einmal versuchen.",
			reportSubject: "Visitenkarte melden"
		},
		en: {
			eyebrow: "Digital business card",
			missing: "This business card does not exist or no longer exists.",
			unavailable: "The business card cannot be reached right now. Please try again later.",
			reportSubject: "Report a business card"
		}
	}[lang];
	const url = `${site.origin}${cardPath(slug, lang)}`;
	const report = `mailto:${seoConfig.email}?subject=${encodeURIComponent(`${ui.reportSubject}: /karte/${slug}`)}`;
	const title = found.state === "found" ? `${found.card.name} | ${ui.eyebrow}` : ui.eyebrow;
	const description = found.state === "found" ? [found.card.role, found.card.company].filter(Boolean).join(", ") || found.card.name : ui.missing;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": title,
		"description": description,
		"lang": lang,
		"canonical": url,
		"noindex": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main" class="tds-page tds-shell py-10"><div class="cardpage-host">${found.state === "found" ? renderTemplate`${renderComponent($$result, "CardPage", CardPage, {
		"card": found.card,
		"lang": lang,
		"vcardHref": cardVcardPath(slug),
		"reportHref": report
	}, { "qr": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, { "slot": "qr" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CardQr", CardQr, {
		"client:idle": true,
		"url": url,
		"lang": lang,
		"client:component-hydration": "idle",
		"client:component-path": "~/components/CardQr",
		"client:component-export": "default"
	})}` })}` })}` : renderTemplate`<p class="tds-alert tds-alert--warning">${found.state === "missing" ? ui.missing : ui.unavailable}</p>`}</div></main>` })}`;
}, "/src/components/CardPageView.astro", void 0);
export { $$CardPageView as t };
