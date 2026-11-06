---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "de",
  "revision": 1,
  "title": "Mit der Erweiterung gespeicherte Datei in Dosya prüfen",
  "summary": "Öffnen Sie die fertige Zeile unter Recent saves über ihre genaue Datei-ID. Prüfen Sie dann den erzeugten Namen, das Ziel, den Dateityp und die aufgenommenen Inhalte in Dosya.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts, apps/extension/src/lib/capture/selection.ts geprüft. Produktivverhalten zu „Erweiterungs-Speichervorgang in Dosya prüfen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "gespeichertes Erweiterungselement prüfen",
    "Aufnahmedetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
Die fertige Zeile unter **Recent saves** ist der verlässlichste Erweiterungsbeleg. Sie öffnet die Datei anhand der beim Upload zurückgegebenen Dosya-Datei-ID.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Vier Felder: fertige Zeile finden, genaue Datei-ID öffnen, aufgenommene Pixel vergleichen und erst nach Prüfung freigeben." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie über die fertige Zeile unter Recent saves das genaue gespeicherte Objekt, bevor Sie einen Link kopieren oder sich darauf verlassen. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie im Popup unter **Recent saves** den Zieldateinamen. Eine fertige Zeile zeigt ein grünes Häkchen statt einer Wiederholungsmeldung.
2. Lesen Sie den Ordnernamen und wie lange das Speichern zurückliegt. Öffnen Sie dann den Zeileninhalt. Dosya öffnet `app.dosya.dev/files?view=<fileId>` für genau dieses Ergebnis.
3. Prüfen Sie das Ziel und den erzeugten Namen. Screenshots enden auf `.png`, Textauswahlen auf `.txt`. Webseitenbilder nutzen ihren Quelltyp oder einen ermittelten Typ.
4. Vergleichen Sie Screenshot-Pixel mit dem damals sichtbaren Seitenausschnitt. Die PNG enthält keinen separaten Quell-URL-Datensatz.
5. Prüfen Sie bei Textauswahl `Title:`, `Source:`, die trennende Leerzeile und den gewählten Text. Vergleichen Sie bei Bildern die tatsächlich gespeicherten Abmessungen und Inhalte.
6. Behalten Sie die Datei, wenn alle Prüfungen das erwartete Ergebnis liefern. Nutzen Sie **Copy link** erst danach. Das Erstellen oder Kopieren eines Freigabelinks prüft die gespeicherten Daten nicht.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit fertigen Uploads und Zielen unter Recent saves." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Die fertige Zeile öffnet die Datei per ID und vermeidet Verwechslungen durch wiederholte oder erzeugte Namen. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die fertige Zeile öffnet eine Datei, deren Name, Typ, Ordner und Inhalt zur Aufnahmemethode passen. Der genaue Datei-ID-Link dient als Upload-Beleg.

Das Popup zeigt nur die zehn neuesten Zeilen. Lokale Eintragsdaten bleiben 30 Tage erhalten. Zu Fehlerzeilen gehörende Datenobjekte werden nach sieben Tagen entfernt.

## Verwandte Anleitungen

- [Aus dem Browser speichern](/extension/save-from-browser)
- [Speicherordner wählen](/extension/extension-save-folder)
