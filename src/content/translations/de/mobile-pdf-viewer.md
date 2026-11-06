---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "de",
  "revision": 1,
  "title": "PDF mobil lesen",
  "summary": "Sehen und lesen Sie PDFs mobil, lesen Sie ab der gespeicherten Seite weiter, nutzen Sie Inhalt und Lesezeichen, teilen Sie lokale Kopien und beheben Sie Probleme beim Öffnen.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts und apps/mobile/src/reader/PdfReader.test.tsx geprüft. Die mobile Produktionsauslieferung wurde nicht getestet; keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile PDF-Ansicht",
    "Mobile Medienansicht",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
Die mobile Dateiansicht zeigt zuerst eine native PDF-Vorschau mit **Seite _n_ von _total_**. **Lesen** öffnet die eigene Leseansicht. Sie speichert Seitenfortschritt und Lesezeichen gerätelokal für diese Datei-ID.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Mobile PDF-Schritte: Seitenzahlvorschau, Read, gespeicherte Position, Inhalt und Lesezeichensteuerung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie zuerst den Seitenzähler. Öffnen Sie dann Read zum Fortsetzen, für Inhalt und Lesezeichen. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Melden Sie sich beim Konto der PDF an und wählen Sie ihren Workspace. Eine vollständig gesperrte Datei benötigt ihr Passwort, bevor die mobile App Vorschaubytes auflöst.
- Gewöhnliche PDFs werden nach dem ersten Öffnen mit Netzwerkverbindung auf dem Gerät gecacht. Bei reinem Lesezugriff bleibt die Datei auf der authentifizierten Raw-Route, außerhalb des Download-Caches.
- Das erste Öffnen kann so viele mobile Daten verbrauchen, wie die native PDF-Bibliothek Bytes benötigt. Nutzen Sie für große Dokumente WLAN und genug lokalen Speicher für den Cache.

## Schritte

1. Öffnen Sie die PDF in der mobilen Dateiansicht. Warten Sie auf die Ladeanzeige und prüfen Sie dann **Seite 1 von _total_** oder die erreichte Vorschauseite.
2. Vergrößern Sie mit zwei Fingern und wischen oder scrollen Sie zu einer bekannten späteren Seite. Ein Antippen schaltet die Bedienelemente um.
3. Öffnen Sie mit **Lesen** die volle Leseansicht. Nach dem Laden des gespeicherten Zustands kehrt Dosya zur letzten Seite zurück, sofern Sie diesmal noch nicht selbst die Seite gewechselt haben.
4. Blättern Sie und lassen Sie die Steuerung ausblenden. Dosya speichert die Position 2 Sekunden nach dem letzten Seitenwechsel. Ein Antippen zeigt die Steuerung; öffnen Sie dann das Lesemenü.
5. **Inhalt** zeigt die PDF-Gliederung, falls vorhanden. Setzen oder entfernen Sie ein Lesezeichen für **Seite _n_**. Im eigenen Tab **Lesezeichen** öffnen oder entfernen Sie gespeicherte Seiten. **Inhalt** listet nur Gliederungseinträge.
6. Teilen Sie aus der Leseansicht nur, wenn eine lokale Kopie Dosya verlassen darf. Suche und Designsteuerung fehlen hier für PDFs bewusst.
7. Schließen Sie normal. Beim Schließen schreibt die ausstehende Positionsspeicherung die aktuelle Seite.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-App-Übersicht für iPhone und Android mit nativer PDF-Leseansicht." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die native Leseansicht nutzt dieselbe gespeicherte Dateiidentität in unterstützten iPhone- und Android-Apps. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler, Speicher und Abhilfe

Lässt sich die Vorschau-URL oder der Inhalt nicht auflösen, nutzen Sie **Wiederholen** in der Dateiansicht. Die volle Leseansicht meldet **Buch lässt sich nicht öffnen.** und bietet **Schließen** sowie, falls verfügbar, **Dateidetails aufrufen**. Prüfen Sie die Dateiversion und versuchen Sie es mit stabiler Verbindung erneut, bevor Sie eine weitere Kopie herunterladen.

PDF-Caching beschleunigt späteres Öffnen und ändert das Cloud-Objekt nicht. Teilen oder Speichern erzeugt eine Gerätekopie unter Kontrolle des Telefons und der Empfänger-App. Späteres Löschen der Dosya-Datei zieht sie nicht zurück. Lesezeichen und Position sind lokaler Lesezustand, keine in das Dokument eingebetteten PDF-Anmerkungen.

## Erwartetes Ergebnis

Die Seitenmarkierung passt zum Dokument. Der Lesemodus setzt die gespeicherte Position fort; Lesezeichen führen zu ihren Seiten. Vorschau und Lesen verändern die Cloud-PDF nicht.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Mobil herunterladen](/files/mobile-download-file)
