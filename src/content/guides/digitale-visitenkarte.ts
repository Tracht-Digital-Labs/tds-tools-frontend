import type { ToolGuideSet } from "~/lib/guides";

/**
 * Guide for the digital business card (premium, tds-tool-businesscard).
 *
 * The steps name the editor's own sections and buttons (`Person`,
 * `Erreichbarkeit`, `Links`, `Profile`, `Farbe`, `Rechtliches`, `Adresse der
 * Karte`, `Öffentlich sichtbar`, `Speichern`, `Freischalten`), because they
 * become `HowTo` steps. What is stored and when it goes offline is checked
 * against `tds-ext-tools-pkg` (`CardPagePayload`, `GET /tools/card`).
 */
const guide: ToolGuideSet = {
  updatedAt: "2026-12-26",
  de: {
    intro: [
      "Die digitale Visitenkarte ist eine eigene kleine Seite unter tools.tracht-digital.de/karte/ und einer selbst gewählten Adresse: Name, Position, Firma, Telefon, Mobilnummer, E-Mail, Website, weitere Links und Profile in sozialen Netzwerken, dazu ein QR-Code und ein Knopf, der den Kontakt direkt ins Adressbuch übernimmt.",
      "Gedacht ist sie für den Moment, in dem jemand nach dem Kontakt fragt und keine gedruckte Karte zur Hand ist: Der QR-Code auf dem Smartphone wird abfotografiert, und das Gegenüber hat Telefonnummer, E-Mail und Website in einem Schritt. Ändert sich eine Nummer, wird sie einmal im Editor geändert, und jeder Link und jeder schon verteilte QR-Code zeigt ab sofort den neuen Stand.",
      "Gestalten und Vorschau sind ohne Abo möglich, dafür reicht ein Konto. Speichern, eine eigene Adresse und die öffentliche Karte gehören zu Premium. Die Vorschau im Editor ist dieselbe Darstellung wie die veröffentlichte Karte, nur kleiner.",
    ],
    useCases: [
      {
        title: "Kontakt im Gespräch weitergeben",
        text: "Auf der Messe, im Laden oder beim Kunden die Karte am Smartphone öffnen und den QR-Code zeigen. „Kontakt speichern“ legt den Eintrag im Adressbuch des Gegenübers an.",
      },
      {
        title: "Ein Link für E-Mail-Signatur und Profil",
        text: "Die Adresse der Karte passt in eine Signatur oder ein Social-Media-Profil und bündelt dort Website, Shop, Speisekarte oder Terminbuchung.",
      },
      {
        title: "QR-Code auf der gedruckten Karte",
        text: "Der QR-Code der digitalen Karte gehört auf die Rückseite der gedruckten. Ändert sich später etwas, muss nichts neu gedruckt werden.",
      },
      {
        title: "Kleiner Betrieb ohne eigene Website",
        text: "Wer noch keine Website hat, bekommt mit Kontakt, Öffnungszeiten-Link und Profilen eine erreichbare Adresse, bis eine richtige Website steht.",
      },
    ],
    steps: [
      {
        title: "Person und Erreichbarkeit eintragen",
        description:
          "Unter „Person“ stehen Name, Position, Firma, Ort und eine kurze Beschreibung, unter „Erreichbarkeit“ Telefon, Mobilnummer und E-Mail. Nötig sind ein Name und mindestens eine Telefonnummer oder E-Mail-Adresse. WhatsApp lässt sich über die Mobilnummer anbieten.",
      },
      {
        title: "Links und Profile ergänzen",
        description:
          "Unter „Links“ stehen die Website als große Kachel und bis zu sechs weitere Links mit eigenem Namen, unter „Profile“ die Netzwerke aus einer festen Liste. Jede Adresse muss mit https:// beginnen.",
      },
      {
        title: "Farbe und Rechtliches festlegen",
        description:
          "Unter „Farbe“ stehen Navy und Bordeaux zur Wahl. Unter „Rechtliches“ gehört bei geschäftlicher Nutzung die Adresse des eigenen Impressums hinein; die Karte verlinkt es dann unten.",
      },
      {
        title: "Adresse wählen und speichern",
        description:
          "Unter „Adresse der Karte“ steht der Teil nach /karte/, 3 bis 40 Zeichen aus Kleinbuchstaben, Ziffern und Bindestrichen. Ist „Öffentlich sichtbar“ angehakt, ist die Karte nach „Speichern“ erreichbar. Ohne Premium steht an dieser Stelle „Freischalten“.",
      },
    ],
    privacy:
      "Gestaltet wird im Browser, und die Vorschau verlässt das Gerät nicht. Anders als die meisten Werkzeuge auf dieser Seite speichert die digitale Visitenkarte aber Daten auf dem Server, denn sie soll für andere erreichbar sein. Gespeichert wird genau das, was im Editor steht, und nur nach einem Klick auf „Speichern“. Öffentlich ist die Karte nur, solange „Öffentlich sichtbar“ angehakt ist und das Abo läuft; endet es, ist die Karte sofort offline, bleibt aber im Editor sichtbar und lässt sich dort jederzeit löschen. Die Karte wird nicht in Suchmaschinen aufgenommen und nicht zwischengespeichert.",
    faq: [
      {
        q: "Was passiert mit der Karte, wenn das Abo endet?",
        a: "Ab diesem Moment ist die Karte nicht mehr öffentlich erreichbar, Links und QR-Codes führen auf eine Seite „gibt es nicht mehr“. Die Angaben bleiben im Konto, bis sie gelöscht werden, und mit einem neuen Abo ist die Karte unter derselben Adresse wieder da.",
      },
      {
        q: "Kann die Adresse später geändert werden?",
        a: "Ja, im Editor unter „Adresse der Karte“. Danach führen aber alte Links und schon gedruckte QR-Codes ins Leere, der Editor weist vor dem Speichern darauf hin. Am besten wird die Adresse einmal gewählt und dann beibehalten.",
      },
      {
        q: "Warum sind manche Adressen gesperrt?",
        a: "Wörter, die die Seite selbst verwendet, und Adressen, die mit „tracht“ oder „tds“ beginnen, sind reserviert, damit keine Karte wie eine offizielle Seite von Tracht Digital aussieht. Eine schon vergebene Adresse wird nie überschrieben.",
      },
      {
        q: "Kann ein Foto oder Logo eingebunden werden?",
        a: "Noch nicht. Die Karte arbeitet mit Text, Farbe und Kacheln; ein Bild-Upload ist in dieser Version bewusst nicht enthalten.",
      },
      {
        q: "Braucht die Karte ein Impressum?",
        a: "Wer sie geschäftlich nutzt, in Deutschland in der Regel ja. Dafür gibt es das Feld unter „Rechtliches“; ein Impressum lässt sich mit dem Impressum-Generator auf dieser Seite erstellen und auf der eigenen Website veröffentlichen.",
      },
    ],
    related: ["visitenkarten-designer", "qr-code-generator", "impressum-generator"],
  },
  en: {
    intro: [
      "The digital business card is a small page of your own at tools.tracht-digital.de/karte/ and an address you choose: name, role, company, phone, mobile, email, website, further links and social profiles, plus a QR code and a button that adds the contact straight to an address book.",
      "It is meant for the moment someone asks for your details and no printed card is at hand: they scan the QR code on your phone and have the number, email and website in one step. When a number changes, you change it once in the editor, and every link and every QR code already handed out shows the new details from then on.",
      "Designing and previewing need only an account, no subscription. Saving, your own address and the public card are part of Premium. The preview in the editor is the same rendering as the published card, only smaller.",
    ],
    useCases: [
      {
        title: "Handing over your details in person",
        text: "At a fair, in a shop or at a client's, open the card on your phone and show the QR code. “Save contact” creates the entry in the other person's address book.",
      },
      {
        title: "One link for an email signature and a profile",
        text: "The card's address fits in a signature or a social profile and gathers your website, shop, menu or booking page there.",
      },
      {
        title: "A QR code on the printed card",
        text: "Put the digital card's QR code on the back of the printed one. When something changes later, nothing has to be reprinted.",
      },
      {
        title: "A small business without a website",
        text: "Without a website yet, contact details, a link to the opening hours and your profiles give you a reachable address until a proper site is up.",
      },
    ],
    steps: [
      {
        title: "Enter the person and the contact details",
        description:
          "Under “Person” are name, role, company, location and a short description; under “Contact” phone, mobile and email. A name and at least one phone number or email address are required. WhatsApp can be offered on the mobile number.",
      },
      {
        title: "Add links and profiles",
        description:
          "Under “Links” are the website, shown as the large tile, and up to six further links with their own names; under “Profiles” the networks from a fixed list. Every address has to start with https://.",
      },
      {
        title: "Set the colour and the legal details",
        description:
          "Under “Colour” you choose navy or bordeaux. If the card is used for business, put the address of your imprint under “Legal”; the card then links it at the bottom.",
      },
      {
        title: "Choose the address and save",
        description:
          "Under “Card address” is the part after /karte/, 3 to 40 characters of lowercase letters, digits and hyphens. With “Publicly visible” ticked, the card is reachable after “Save”. Without Premium, “Unlock” stands in that place.",
      },
    ],
    privacy:
      "Designing happens in the browser, and the preview does not leave the device. Unlike most tools on this site, though, the digital business card stores data on the server, because other people are meant to reach it. It stores exactly what is in the editor, and only after a click on “Save”. The card is public only while “Publicly visible” is ticked and the subscription runs; when it ends, the card goes offline at once but stays visible in the editor, where it can be deleted at any time. The card is kept out of search engines and is never cached.",
    faq: [
      {
        q: "What happens to the card when the subscription ends?",
        a: "From that moment it is no longer publicly reachable; links and QR codes lead to a page saying it no longer exists. The details stay in the account until they are deleted, and with a new subscription the card is back at the same address.",
      },
      {
        q: "Can the address be changed later?",
        a: "Yes, in the editor under “Card address”. Old links and QR codes that are already printed then stop working, and the editor says so before saving. It is best to choose the address once and keep it.",
      },
      {
        q: "Why are some addresses blocked?",
        a: "Words the site uses itself, and addresses starting with “tracht” or “tds”, are reserved so that no card looks like an official Tracht Digital page. An address that is already taken is never overwritten.",
      },
      {
        q: "Can a photo or logo be added?",
        a: "Not yet. The card works with text, colour and tiles; an image upload is deliberately not part of this version.",
      },
      {
        q: "Does the card need an imprint?",
        a: "If it is used for business in Germany, usually yes. The field under “Legal” is for that; the imprint generator on this site creates one to publish on your own website.",
      },
    ],
    related: ["visitenkarten-designer", "qr-code-generator", "impressum-generator"],
  },
};

export default guide;
