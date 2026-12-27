import type { ToolGuideSet } from "~/lib/guides";

const guide: ToolGuideSet = {
  updatedAt: "2026-12-27",
  de: {
    intro: [
      "Zwei Texte lassen sich vergleichen, indem die alte Fassung links und die neue Fassung rechts eingefügt wird. Ein Klick auf „Vergleichen“ markiert jede Änderung: Entferntes ist rot und durchgestrichen, Hinzugefügtes grün und unterstrichen. Das funktioniert mit eingefügtem Text, mit Text- und Quellcode-Dateien und mit PDFs.",
      "Beim Lesen mit bloßem Auge fallen kleine Änderungen selten auf: eine andere Frist, ein zusätzliches „nicht“, ein geänderter Betrag. Der Textvergleich prüft jedes Wort und zeigt, wo die beiden Fassungen voneinander abweichen. Was gleich geblieben ist, wird auf Wunsch gekürzt.",
      "Es gibt zwei Arten des Vergleichs. „Zeile für Zeile“ passt zu Code, Listen und Texten mit festen Zeilen. „Fließtext“ passt zu Verträgen, Briefen und PDFs, denn dort verschiebt ein einziges neues Wort alle folgenden Zeilenumbrüche, ohne dass sich am Inhalt etwas geändert hätte.",
    ],
    useCases: [
      {
        title: "Verträge und AGB prüfen",
        text: "Ein Vertragsentwurf kommt überarbeitet zurück. Der Vergleich mit der eigenen Fassung zeigt, welche Klauseln, Fristen und Beträge die Gegenseite geändert hat.",
      },
      {
        title: "Zwei PDF-Fassungen vergleichen",
        text: "Angebote, Leistungsbeschreibungen und Preislisten liegen oft nur als PDF vor. Der Text wird aus beiden Dateien gelesen und Wort für Wort verglichen.",
      },
      {
        title: "Korrekturen an Texten nachvollziehen",
        text: "Nach dem Korrekturlesen eines Website-Textes oder einer Pressemitteilung ist zu sehen, was geändert wurde, auch wenn niemand die Änderungen mitgeschrieben hat.",
      },
      {
        title: "Code und Konfiguration abgleichen",
        text: "Läuft eine Website auf dem Testsystem, aber nicht live, liegt der Unterschied oft in einer Zeile der Konfiguration. Der Zeilenvergleich mit Zeilennummern führt direkt dorthin.",
      },
      {
        title: "Listen und CSV-Exporte vergleichen",
        text: "Zwei Exporte derselben Artikel- oder Adressliste zeigen im Zeilenvergleich, welche Einträge neu sind, welche fehlen und welche sich geändert haben. Gleich sortierte Listen liefern das klarste Ergebnis.",
      },
    ],
    steps: [
      {
        title: "Beide Fassungen einfügen",
        description:
          "Den ursprünglichen Text in das Feld „Alte Fassung“ einfügen, den geänderten in „Neue Fassung“. Alternativ unter jedem Feld eine Datei auswählen oder dorthin ziehen: PDF, Text oder Quellcode. „Beispiel laden“ füllt beide Felder zum Ausprobieren.",
      },
      {
        title: "Art des Vergleichs wählen",
        description:
          "„Zeile für Zeile“ für Code und Listen, „Fließtext“ für Verträge und Briefe. Nach dem Öffnen eines PDFs ist „Fließtext“ bereits eingestellt. Bei Bedarf Groß- und Kleinschreibung oder zusätzliche Leerzeichen ignorieren.",
      },
      {
        title: "Auf „Vergleichen“ klicken",
        description:
          "Über dem Ergebnis steht, wie viele Zeilen oder Stellen sich unterscheiden. Darunter ist Entferntes durchgestrichen und Hinzugefügtes unterstrichen, sodass die Markierung auch ohne Farbe erkennbar bleibt.",
      },
      {
        title: "Ergebnis durchsehen",
        description:
          "Zwischen „Nebeneinander“ und „Untereinander“ umschalten. „Gleiche Abschnitte kürzen“ blendet lange unveränderte Teile aus. Ist das Häkchen entfernt, erscheint der vollständige Text.",
      },
    ],
    privacy:
      "Verträge, Angebote und interner Quellcode gehören nicht auf fremde Server. Beide Fassungen werden deshalb nur im Browser gelesen und dort verglichen, auch PDFs. Nichts wird übertragen und nichts gespeichert: Nach dem Schließen oder Neuladen der Seite sind die Texte und das Ergebnis weg.",
    faq: [
      {
        q: "Wie kann ich zwei PDF-Dateien vergleichen?",
        a: "Unter „Alte Fassung“ und „Neue Fassung“ je ein PDF auswählen und auf „Vergleichen“ klicken. Verglichen wird der Text beider Dateien, nicht Layout, Bilder oder Schriften. Kopf- und Fußzeilen gehören zum Text und können als Änderung erscheinen, wenn sich der Seitenumbruch verschoben hat.",
      },
      {
        q: "Lassen sich auch Word-Dokumente vergleichen?",
        a: "Nicht direkt als Datei. Zwei Wege führen zum Ziel: das Dokument in Word als PDF speichern und das PDF auswählen, oder den Text in Word markieren, kopieren und in das Feld einfügen.",
      },
      {
        q: "Warum wird mein PDF als Scan gemeldet?",
        a: "Ein gescanntes PDF enthält nur Bilder der Seiten und keinen lesbaren Text, deshalb gibt es nichts zu vergleichen. Die Texterkennung auf dieser Website wandelt ein Bild der Seite in Text um, der sich danach einfügen lässt.",
      },
      {
        q: "Wie lang dürfen die Texte sein?",
        a: "Je Fassung sind 500.000 Zeichen und 20.000 Zeilen möglich, das entspricht mehreren hundert Druckseiten. Dateien dürfen bis zu 50 MB groß sein. Unterscheiden sich lange Texte fast vollständig, wird ein Abschnitt als Ganzes markiert und ein Hinweis erscheint.",
      },
      {
        q: "Was ist ein Diff?",
        a: "Ein Diff ist die Gegenüberstellung zweier Fassungen, in der nur die Unterschiede markiert sind. Der Name stammt vom Unix-Programm diff, das seit den 1970er-Jahren Dateien zeilenweise vergleicht. Versionsverwaltungen wie Git zeigen Änderungen bis heute so an.",
      },
      {
        q: "Was hat das Werkzeug mit OmniDiff zu tun?",
        a: "OmniDiff ist ein Open-Source-Programm für die Kommandozeile und war das Vorbild für diesen Vergleich. Es versteht den Aufbau vieler Programmiersprachen und vergleicht auch Bilder, Schriften und Archive. Dieses Werkzeug ist eine eigene, einfachere Umsetzung für Text, Code und PDF-Text und läuft ohne Installation im Browser.",
      },
    ],
    related: ["texterkennung", "pdf-werkzeuge", "json-formatter"],
  },
  en: {
    intro: [
      "To compare two texts, paste the old version on the left and the new version on the right. A click on “Compare” marks every change: removed words are red and struck through, added words are green and underlined. This works with pasted text, with text and source code files, and with PDFs.",
      "Small changes are easy to miss when reading: a different deadline, an extra “not”, a changed amount. The comparison checks every word and shows where the two versions differ. Passages that stayed the same can be shortened.",
      "There are two types of comparison. “Line by line” suits code, lists and texts with fixed lines. “Running text” suits contracts, letters and PDFs, where a single new word moves every line break after it although nothing else has changed.",
    ],
    useCases: [
      {
        title: "Checking contracts and terms",
        text: "A draft contract comes back revised. Comparing it with your own version shows which clauses, deadlines and amounts the other side has changed.",
      },
      {
        title: "Comparing two PDF versions",
        text: "Quotes, specifications and price lists often exist only as PDFs. The text is read from both files and compared word by word.",
      },
      {
        title: "Following corrections to a text",
        text: "After a website text or press release has been proofread, you can see what was changed, even if nobody tracked the changes.",
      },
      {
        title: "Checking code and configuration",
        text: "When a website runs on the test system but not live, the difference is often one line of configuration. The line comparison with line numbers leads straight to it.",
      },
      {
        title: "Comparing lists and CSV exports",
        text: "Two exports of the same product or address list show which entries are new, which are missing and which have changed. Lists in the same order give the clearest result.",
      },
    ],
    steps: [
      {
        title: "Insert both versions",
        description:
          "Paste the original text into “Old version” and the changed one into “New version”. Or choose a file below each field, or drag it there: PDF, text or source code. “Load example” fills both fields so you can try it out.",
      },
      {
        title: "Choose the type of comparison",
        description:
          "“Line by line” for code and lists, “Running text” for contracts and letters. After you open a PDF, “Running text” is already selected. If needed, ignore upper and lower case or extra spaces.",
      },
      {
        title: "Click “Compare”",
        description:
          "Above the result you see how many lines or places differ. Below it, removed text is struck through and added text is underlined, so the marking is recognisable without colour too.",
      },
      {
        title: "Go through the result",
        description:
          "Switch between “Side by side” and “Stacked”. “Shorten identical passages” hides long unchanged parts. Untick it to see the complete text.",
      },
    ],
    privacy:
      "Contracts, quotes and internal source code do not belong on someone else's server. Both versions are therefore read and compared in your browser only, PDFs included. Nothing is transmitted and nothing is stored: once you close or reload the page, the texts and the result are gone.",
    faq: [
      {
        q: "How do I compare two PDF files?",
        a: "Choose one PDF under “Old version” and one under “New version”, then click “Compare”. The text of both files is compared, not the layout, images or fonts. Headers and footers are part of the text and can show up as a change when the page breaks have moved.",
      },
      {
        q: "Can I compare Word documents as well?",
        a: "Not directly as a file. There are two ways to do it: save the document as a PDF in Word and choose that PDF, or select the text in Word, copy it and paste it into the field.",
      },
      {
        q: "Why is my PDF reported as a scan?",
        a: "A scanned PDF contains only images of its pages and no readable text, so there is nothing to compare. The text recognition tool on this site turns an image of the page into text, which you can then paste.",
      },
      {
        q: "How long can the texts be?",
        a: "Each version can have up to 500,000 characters and 20,000 lines, which is several hundred printed pages. Files can be up to 50 MB. If long texts differ almost completely, a passage is marked as a whole and a note says so.",
      },
      {
        q: "What is a diff?",
        a: "A diff sets two versions against each other and marks only the differences. The name comes from the Unix program diff, which has compared files line by line since the 1970s. Version control systems such as Git still show changes this way.",
      },
      {
        q: "How is this tool related to OmniDiff?",
        a: "OmniDiff is an open-source command-line program and was the model for this comparison. It understands the structure of many programming languages and also compares images, fonts and archives. This tool is a separate, simpler implementation for text, code and PDF text, and it runs in the browser without installation.",
      },
    ],
    related: ["texterkennung", "pdf-werkzeuge", "json-formatter"],
  },
};

export default guide;
