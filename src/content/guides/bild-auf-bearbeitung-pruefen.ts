import type { ToolGuideSet } from "~/lib/guides";

const guide: ToolGuideSet = {
  updatedAt: "2026-12-27",
  de: {
    intro: [
      "Ob ein Bild bearbeitet oder mit KI erzeugt wurde, steht oft in der Datei selbst. Kameras, Bildprogramme und KI-Generatoren tragen dort ein, womit das Bild entstanden ist. Dieses Werkzeug liest diese Angaben aus JPEG, PNG und WebP und erklärt, was sie bedeuten.",
      "Gelesen werden Content Credentials (der Herkunftsnachweis nach dem Standard C2PA), XMP, EXIF und die Textfelder der Datei. Das Werkzeug erkennt so zum Beispiel Bilder aus ChatGPT, die Einstellungen von Stable Diffusion oder ComfyUI, das Protokoll von Photoshop und ein Änderungsdatum, das nach der Aufnahme liegt. Bei JPEG-Dateien lassen sich zusätzlich die Fehlerstufen anzeigen.",
      "Einen Beweis für die Echtheit liefert die Prüfung nicht. Angaben in der Datei lassen sich löschen und fälschen, und viele Bilder haben gar keine. Findet das Werkzeug nichts, sagt es genau das und nennt das Bild nicht echt.",
    ],
    useCases: [
      {
        title: "Fotos zu einem Schaden oder einer Reklamation",
        text: "Ein Änderungsdatum nach der Aufnahme oder der Eintrag eines Bildprogramms ist ein Anlass, nach der Originaldatei zu fragen. Ein Beweis für eine Täuschung ist beides nicht.",
      },
      {
        title: "Bilder vor der Veröffentlichung",
        text: "Wer ein zugeliefertes Bild auf die Website stellt, sieht vorher, ob es als KI-erzeugt gekennzeichnet ist und selbst einen Hinweis braucht.",
      },
      {
        title: "Produktfotos und Profilbilder im Netz",
        text: "Bei einem verdächtigen Angebot lohnt die Prüfung der Bilddatei. Ist sie leer, hilft eine umgekehrte Bildersuche weiter.",
      },
      {
        title: "Eigene Fotos vor dem Verschicken",
        text: "Das Ergebnis zeigt auch, ob Kamera, Aufnahmezeit und Ortsdaten in der Datei stehen, die der Empfänger mitbekäme.",
      },
      {
        title: "Kennzeichnung kontrollieren",
        text: "Nach dem Kennzeichnen eines KI-Bildes lässt sich nachsehen, ob der Vermerk nach Export und Upload noch in der Datei steht.",
      },
    ],
    steps: [
      {
        title: "Die Originaldatei besorgen",
        description:
          "Am meisten steht in der Datei, die direkt aus Kamera oder Programm kommt. Aus einem Messenger als Bild gespeichert, fehlen die Angaben meist. Als Dokument oder per E-Mail verschickt, bleiben sie in der Regel erhalten.",
      },
      {
        title: "Bild auswählen",
        description: "Eine JPEG-, PNG- oder WebP-Datei auswählen oder in das Feld ziehen. Die Prüfung startet sofort.",
      },
      {
        title: "Das Ergebnis lesen",
        description:
          "Oben steht die Zusammenfassung, darunter jede gefundene Angabe mit ihrem Fundort. Fett gedruckt sind klare Angaben und Hinweise auf eine Änderung. Kamera, Aufnahmezeit und Ort sind normale Angaben und kein Verdachtsmoment.",
      },
      {
        title: "Bei JPEG die Fehlerstufen ansehen",
        description:
          "Auf „Fehlerstufen berechnen“ klicken. Kanten und Schrift leuchten immer. Interessant ist nur eine Fläche, die sich deutlich von ähnlichen Flächen im selben Bild unterscheidet.",
      },
      {
        title: "Den Befund absichern",
        description:
          "Vor einer Entscheidung nach dem Original fragen, die umgekehrte Bildersuche nutzen und auf Schatten, Schrift und Hände achten. Die Signatur von Content Credentials prüft die Seite verify.contentauthenticity.org.",
      },
    ],
    privacy:
      "Das Bild wird im Browser gelesen und nicht hochgeladen. Auch die Fehlerstufen entstehen auf dem eigenen Gerät. Gespeichert wird nichts: Beim Schließen der Seite sind Bild und Ergebnis weg. Damit lassen sich auch Fotos prüfen, die Personen, Schäden oder Unterlagen zeigen.",
    faq: [
      {
        q: "Kann man KI-Bilder sicher erkennen?",
        a: "Nein. Sicher ist nur der Fall, in dem die Datei selbst eine gültige, signierte Angabe dazu enthält. Fehlt sie, bleibt es bei Indizien. Dienste, die eine Wahrscheinlichkeit aus den Bildpunkten berechnen, irren sich in beide Richtungen. Deshalb zeigt dieses Werkzeug keinen Prozentwert.",
      },
      {
        q: "Was bedeutet „Keine Spuren gefunden“?",
        a: "Die Datei enthält keine Angaben zu KI oder Bearbeitung. Das Bild kann trotzdem bearbeitet oder erzeugt sein, denn die Angaben gehen beim Hochladen, Umwandeln oder Abfotografieren verloren.",
      },
      {
        q: "Warum findet das Werkzeug bei Bildern aus WhatsApp nichts?",
        a: "Messenger und soziale Netzwerke rechnen Bilder beim Versand meist neu und entfernen dabei die Angaben. Es hilft, sich das Bild als Datei oder per E-Mail schicken zu lassen und diese Fassung zu prüfen.",
      },
      {
        q: "Wie erkenne ich, ob ein Bild mit Photoshop bearbeitet wurde?",
        a: "Photoshop trägt seinen Namen und oft ein Protokoll der Speichervorgänge in die Datei ein. Beides zeigt das Werkzeug an. Was verändert wurde, steht dort selten. Der Eintrag entsteht auch, wenn jemand das Bild nur zugeschnitten hat.",
      },
      {
        q: "Was sind Content Credentials?",
        a: "Ein signierter Herkunftsnachweis in der Bilddatei nach dem Standard C2PA. Er hält fest, womit ein Bild erzeugt und bearbeitet wurde. Einige Kameras, Adobe-Programme und KI-Dienste wie ChatGPT schreiben ihn. Dieses Werkzeug liest den Inhalt, prüft aber die Signatur nicht.",
      },
      {
        q: "Was zeigt die Fehlerstufenanalyse?",
        a: "Die Ansicht zeigt, wie stark sich jeder Bildbereich bei erneutem Speichern als JPEG verändert. Ein nachträglich eingefügter Teil kann dabei anders aussehen als seine Umgebung. Muster, Kanten und Schrift tun das aber auch, daher ist sie nur eine Sehhilfe.",
      },
    ],
    related: ["ki-kennzeichnung-bilder", "bild-komprimieren", "texte-vergleichen"],
  },
  en: {
    intro: [
      "Whether an image was edited or created with AI is often recorded in the file itself. Cameras, image programs and AI generators enter what the image was made with. This tool reads those details from JPEG, PNG and WebP and explains what they mean.",
      "It reads Content Credentials (the record of origin defined by the C2PA standard), XMP, EXIF and the text fields of the file. That way it recognises images from ChatGPT, the settings of Stable Diffusion or ComfyUI, the Photoshop log and a modification date later than the time of capture. For JPEG files it can also show the error levels.",
      "The check does not prove that an image is genuine. Details in a file can be deleted and forged, and many images have none. When the tool finds nothing, it says exactly that and does not call the image genuine.",
    ],
    useCases: [
      {
        title: "Photos of damage or a complaint",
        text: "A modification date after the capture or the entry of an image program is a reason to ask for the original file. Neither is proof of deception.",
      },
      {
        title: "Images before publication",
        text: "Before a supplied image goes on the website, you can see whether it is marked as AI-generated and needs a notice of its own.",
      },
      {
        title: "Product photos and profile pictures online",
        text: "With a suspicious offer it is worth checking the image file. If it is empty, a reverse image search is the next step.",
      },
      {
        title: "Your own photos before sending them",
        text: "The result also shows whether camera, time and location are in the file and would reach the recipient.",
      },
      {
        title: "Checking a label",
        text: "After labelling an AI image you can see whether the note is still in the file after export and upload.",
      },
    ],
    steps: [
      {
        title: "Get the original file",
        description:
          "The file straight from the camera or program contains the most. Saved as a picture from a messenger, the details are usually gone. Sent as a document or by email, they normally survive.",
      },
      {
        title: "Choose the image",
        description: "Choose a JPEG, PNG or WebP file or drag it into the field. The check starts right away.",
      },
      {
        title: "Read the result",
        description:
          "The summary is at the top, followed by every detail found and where it was found. Clear statements and hints of a change are in bold. Camera, time and location are ordinary details and no cause for suspicion.",
      },
      {
        title: "View the error levels of a JPEG",
        description:
          "Click “Calculate error levels”. Edges and lettering always light up. The only interesting thing is an area that clearly differs from similar areas in the same image.",
      },
      {
        title: "Back up the finding",
        description:
          "Before deciding anything, ask for the original, use a reverse image search and look at shadows, lettering and hands. The signature of Content Credentials can be checked at verify.contentauthenticity.org.",
      },
    ],
    privacy:
      "The image is read in your browser and is not uploaded. The error levels are calculated on your device too. Nothing is stored: once you close the page, the image and the result are gone. That makes it suitable for photos showing people, damage or documents.",
    faq: [
      {
        q: "Can AI images be recognised reliably?",
        a: "No. The only certain case is a file that contains a valid, signed statement about it. Without one, there is only circumstantial evidence. Services that calculate a probability from the pixels get it wrong in both directions. That is why this tool shows no percentage.",
      },
      {
        q: "What does “No traces found” mean?",
        a: "The file contains no details about AI or editing. The image may still have been edited or generated, because those details get lost when an image is uploaded, converted or photographed from a screen.",
      },
      {
        q: "Why does the tool find nothing in WhatsApp images?",
        a: "Messengers and social networks usually re-encode images when sending and remove the details. Ask for the image as a file or by email and check that version.",
      },
      {
        q: "How do I tell whether an image was edited in Photoshop?",
        a: "Photoshop enters its name and often a log of saves in the file. The tool shows both. What was changed is rarely recorded. The entry also appears when somebody only cropped the image.",
      },
      {
        q: "What are Content Credentials?",
        a: "A signed record of origin inside the image file, defined by the C2PA standard. It records what an image was created and edited with. Some cameras, Adobe programs and AI services such as ChatGPT write it. This tool reads the content but does not check the signature.",
      },
      {
        q: "What does error level analysis show?",
        a: "It shows how much each part of the image changes when it is saved as JPEG again. A part added later can look different from its surroundings. Patterns, edges and lettering do so as well, so the view is only a viewing aid.",
      },
    ],
    related: ["ki-kennzeichnung-bilder", "bild-komprimieren", "texte-vergleichen"],
  },
};

export default guide;
