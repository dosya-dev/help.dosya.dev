---
{
  "articleId": "hc-pdf-preview",
  "locale": "de",
  "revision": 1,
  "title": "PDF in dosya ansehen",
  "summary": "Öffnen Sie PDF-Dateien mit Bereichsabfragen. Blättern, zoomen, suchen und drucken Sie. Prüfen Sie beschädigte oder nicht unterstützte Dokumente, ohne die Datei zu ändern.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts und apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx geprüft. Produktive PDF-Zustellung nicht getestet. Keine Aktion in Produktion ausgeführt.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "PDF-Vorschau",
    "Medien- und Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
Die Web-PDF-Ansicht liest gespeicherte PDF-Dateien per authentifizierter Bereichsabfrage in 1-MiB-Blöcken. Das Vorabladen der ganzen Datei ist deaktiviert. Ein großes Dokument kann so die erste Seite zeigen, bevor alle Bytes geladen sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Web-PDF-Vorschau mit Miniaturseitenleiste, Seitenfeld, Zoom, Suche, Druck und Download als Ersatzweg." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die Seitenzahl und eine spätere Seite, um mehr als nur das Deckblatt zu bestätigen. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie die PDF unter **Dateien**. Prüfen Sie Name, Größe und Version. Datei- oder Versionswechsel setzen Seite und Zoom zurück.
- Entsperren Sie vollständig gesperrte Dateien vor dem Abruf. Workspace-Mitgliedschaft, Ordnergrenzen, ausgeblendete Dateien und Lesezugriff gelten weiter.
- Bei Formularen, Skripten, Signaturen und genauen Druckfarben kann es Unterschiede zu einer PDF-App geben. Laden Sie das Original herunter, wenn diese Funktionen entscheidend sind.

## Schritte

1. Warten Sie das Ladesymbol ab. Die Leiste muss Seite **1 / _Gesamtzahl_** zeigen.
2. Geben Sie unter **Seitenzahl** eine Zahl ein und drücken Sie die Eingabetaste oder verlassen Sie das Feld. dosya liest die führende Ganzzahl. `2.9` führt daher zu Seite 2. Das Ziel bleibt zwischen 1 und der letzten Seite. Ohne führende Ganzzahl bleibt die aktuelle Seite geöffnet.
3. Wählen Sie **Seitenleiste ein-/ausblenden** für Miniaturseiten. Der Browser speichert dies unter **dosya:pdf-sidebar** für weitere PDF-Dateien.
4. Nutzen Sie **Verkleinern**, **Zoom-Einstellungen** oder **Vergrößern**. Das Menü bietet **An Breite anpassen**, **An Seite anpassen**, 50 %, 75 %, 100 %, 125 %, 150 % und 200 %. Die Zoomstufen reichen bis 300 %.
5. Wählen Sie **Suchen** und wechseln Sie zwischen Treffern. Scrollen aktualisiert die Seitenzahl. Zur Speicherbegrenzung haben nur die aktuelle Seite und jeweils zwei Seiten davor und dahinter aktive Canvas-Flächen.
6. Sichern Sie vor **Drucken** andere Arbeit. dosya rendert jede Seite mit Skalierung 2 in temporäre Bilder und öffnet dann den Druckdialog. Lange Dokumente brauchen Zeit und Speicher.
7. Wählen Sie **Herunterladen** im Kopf der Dateiansicht, wenn die Darstellung nicht genügt.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Dateiansicht mit Dateiangaben und Detailbereich zur Identitätsprüfung während der PDF-Durchsicht." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die gemeinsame Dateiansicht zeigt Dateiname, Version und Download auch neben den PDF-Steuerungen. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehlerbehebung

**Diese PDF ließ sich nicht darstellen** mit **Die Datei ist möglicherweise beschädigt oder nutzt nicht unterstützte Funktionen.** bedeutet, dass PDF.js das Dokument nicht öffnen konnte. Wählen Sie **Herunterladen** und testen Sie das unveränderte Original in einem anderen Reader. Ein langsamer Beginn kann am Netzwerk liegen. Spätere Blöcke werden bei Bedarf geladen.

Drucken rendert lokal und ändert keine Cloud-Datei. Auch Suche, Seitensprünge, Seitenleiste und Zoom ändern weder die gespeicherte PDF-Datei noch den Versionsverlauf.

## Erwartetes Ergebnis

Die Leiste zeigt die richtige Seitenzahl. Die Navigation erreicht die gewählte Seite. Zoom und Suche ändern nur die Ansicht. Bei Fehlern bleibt das Original herunterladbar, ohne Cloud-Daten zu erzeugen oder zu ersetzen.

## Weitere Anleitungen

- [Steuerung der Medienvorschau](/files/media-preview-controls)
- [Dateien in der Vorschau öffnen](/files/preview-files)
