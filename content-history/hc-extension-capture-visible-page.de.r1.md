---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "de",
  "revision": 1,
  "title": "Sichtbaren Seitenausschnitt mit der Erweiterung aufnehmen",
  "summary": "Nehmen Sie den sichtbaren Seitenausschnitt auf. Über 50 MiB verweist die Ablehnung auf fortsetzbare Uploads. Prüfen Sie fertige PNGs sicher unter Recent saves.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts, apps/api/src/pages/api/upload/file.ts geprüft. Produktivverhalten zu „Sichtbaren Seitenausschnitt mit der Erweiterung aufnehmen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "sichtbare Seite mit Erweiterung aufnehmen",
    "Aufnahmedetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
Die Aufnahme erfasst genau den sichtbaren Browser-Seitenausschnitt beim Wählen von **Save visible screenshot**. Die Erweiterung reiht die PNG-Datei sofort ein. Richten Sie die Seite daher vor dem Speichern ein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Vier Felder: genauen Seitenausschnitt vorbereiten, Saving to prüfen, Save visible screenshot wählen und Ablehnung für fortsetzbare Uploads über 50 MiB lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bereiten Sie den Seitenausschnitt und das Ziel vor und erstellen Sie eine Aufnahme. Unterscheiden Sie dann eine Ablehnung wegen einer zu großen Einzelanfrage von einer fertigen PNG-Datei. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Schließen Sie Menüs, Cookiehinweise, Kontodetails und private Überlagerungen, die nicht ins Bild gehören. Scrollen Sie dann zum genau gewünschten Seitenausschnitt.
2. Öffnen Sie **Save to dosya** und lesen Sie die Konto-E-Mail sowie den Workspace und Ordner unter **Saving to**. Wählen Sie bei falschem Ziel vor der Aufnahme **Choose a folder**.
3. Wählen Sie **Save visible screenshot**. Das Popup zeigt unter macOS **Cmd Shift S**, sonst **Ctrl Shift S**. Der Kurzbefehl speichert aber zuerst markierten Text. Nutzen Sie bei aktiver Seitenauswahl die Schaltfläche.
4. Lassen Sie die Zeile abschließen, statt erneut aufzunehmen. Die Einzelanfrage-Uploadroute lehnt PNGs über 50 MiB mit **Files over 50 MB use /api/upload/init and the resumable upload** ab. Eine eingeschränkte Browserseite meldet **This page cannot be captured**.
5. Suchen Sie die erzeugte PNG unter **Recent saves**. Ihr Name folgt `<page title> YYYY-MM-DD HH.MM.png`. Unsichere Namenszeichen werden durch Bindestriche ersetzt, unbrauchbare Titel durch `untitled`.
6. Öffnen Sie die fertige Zeile und vergleichen Sie die gespeicherte PNG mit dem vorbereiteten Seitenausschnitt. Browsermeldungen können auch **Saved to dosya** zeigen. Prüfen Sie das Ergebnis in Safari im Popup.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit Ziel unter Saving to und Aktion für sichtbaren Screenshot." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Das Popup reiht den aktuellen Seitenausschnitt direkt ein und zeigt keine separate Screenshot-Vorschau. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die fertige PNG lässt sich aus **Recent saves** im zuvor gewählten Ziel öffnen. Sie enthält nur den sichtbaren Seitenausschnitt, trägt den erzeugten Zeitstempel-Dateinamen und ist durch einen Warteschlangeneintrag belegt.

Bei **Waiting for network** lassen Sie die Aufnahme eingereiht. Nutzen Sie nach endgültigem Scheitern **Retry now** an dieser Zeile, statt neu aufzunehmen.

## Verwandte Anleitungen

- [Aus dem Browser speichern](/extension/save-from-browser)
- [Speicherordner wählen](/extension/extension-save-folder)
