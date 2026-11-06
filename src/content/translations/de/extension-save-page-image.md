---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "de",
  "revision": 1,
  "title": "Ein bestimmtes Webseitenbild in Dosya speichern",
  "summary": "Wählen Sie zuerst das Ziel und nutzen Sie Save image to dosya. Erteilen Sie eine Berechtigung für eine Ursprungsadresse nur auf Nachfrage und prüfen Sie das fertig gespeicherte Bild.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx geprüft. Produktivverhalten zu „Ein bestimmtes Webseitenbild in Dosya speichern“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "Webseitenbild mit Erweiterung speichern",
    "Aufnahmedetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Ein Webseitenbild wird über sein Rechtsklickmenü im zuvor im Popup gespeicherten Ziel abgelegt. Während dieser Menüaktion zeigt die Erweiterung weder eine Bildvorschau noch eine Zielauswahl.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Vier Felder: Saving to einstellen, Save image to dosya wählen, jeden Host im Berechtigungsbanner prüfen und fertiges Bild vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie vor der Kontextmenüaktion das Ziel. Prüfen Sie alle gemeinsam angezeigten blockierten Hosts und danach das gespeicherte Bild. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Stellen Sie in **Save to dosya** unter **Saving to** das Ziel ein, bevor Sie zur Webseite zurückkehren.
2. Klicken Sie das genaue Bild mit rechts an und wählen Sie **Save image to dosya**. Der Browser fordert sofort den Hintergrundprozess zum Abrufen und Einreihen der Quelle auf.
3. Ist der Direktabruf blockiert, prüfen Sie im Popup jeden durch Kommas getrennten Host unter **A site blocked saving an image**. **Allow** fragt den Zugriff auf alle im Banner genannten HTTP(S)-Ursprungsadressen gemeinsam an. Wählen Sie bei unerwarteten Hosts **Not now**, um die Anfrage zu verwerfen.
4. Lassen Sie die vorhandene Zeile hochladen. Bilder über der 50 MiB-Warteschlangengrenze stoppen mit **Larger than 50 MB**. **Not now** belässt blockierte Zeilen im Fehlerstatus.
5. Lesen Sie den erzeugten Namen. Dosya bevorzugt ein nutzbares letztes Segment der Bild-URL, andernfalls den Seitentitel mit einer aus dem Inhaltstyp ermittelten Endung.
6. Öffnen Sie die fertige Zeile unter **Recent saves** und vergleichen Sie Abmessungen und sichtbaren Inhalt mit der gewählten Quelle.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit vor dem Bildspeichern per Kontextmenü gewähltem Ziel." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Das Popup liefert das gespeicherte Ziel. Das Webseiten-Kontextmenü liefert die Bildquelle. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine Bilddatei lässt sich aus der fertigen Zeile im zuvor gewählten Ziel öffnen. Optionale Berechtigungen betreffen nur die geprüfte Hostliste des Banners. Bei der Installation wird kein Zugriff auf alle Websites angefragt.

Weicht die Datei vom sichtbaren Seitenelement ab, kann die Website eine responsive oder gesperrte Quelle liefern. Prüfen Sie die tatsächlich fertige Datei, bevor Sie löschen oder erneut aufnehmen.

## Verwandte Anleitungen

- [Aus dem Browser speichern](/extension/save-from-browser)
- [Speicherordner wählen](/extension/extension-save-folder)
