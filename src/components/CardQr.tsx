import { useEffect, useState } from "react";
import QRCode from "qrcode";

/**
 * QR code and share button of a digital business card (`/karte/<address>`).
 *
 * Drawn in the browser on purpose: a server-side `qrcode` render once took a
 * page down with a 500. The code goes in as an <img> from a data URL, never as
 * markup. The share button stays hidden until the browser can share or copy.
 */
const COPY = {
  de: { alt: "QR-Code zu dieser Visitenkarte", share: "Link teilen", done: "Link kopiert" },
  en: { alt: "QR code for this business card", share: "Share link", done: "Link copied" },
} as const;

export default function CardQr({ url, lang = "de" }: { url: string; lang?: "de" | "en" }) {
  const t = COPY[lang];
  const [src, setSrc] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M" })
      .then((svg) => setSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`))
      .catch(() => setSrc(null));
    setCanShare(typeof navigator.share === "function" || !!navigator.clipboard);
  }, [url]);

  const share = async () => {
    try {
      if (typeof navigator.share === "function") await navigator.share({ url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      /* dismissed or denied: the visitor changed their mind */
    }
  };

  return (
    <>
      {src && <img className="cardpage__qr-code" src={src} alt={t.alt} width={160} height={160} />}
      {canShare && (
        <button type="button" className="btn btn-ghost" onClick={share}>
          {copied ? t.done : t.share}
        </button>
      )}
    </>
  );
}
