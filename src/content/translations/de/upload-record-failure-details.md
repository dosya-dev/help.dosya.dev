---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "de",
  "revision": 1,
  "title": "Hilfreiche Angaben zu einem Upload-Fehler erfassen",
  "summary": "Erfassen Sie vor dem Leeren der Warteschlange den genauen Fehler, Dateinamen, Größe, Ziel, Workspace, Zeit, Browserstatus und Wiederholungsergebnis der betroffenen Zeile.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/lib/upload-persistence.ts; apps/web/src/stores/uploads.ts. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts und apps/web/src/pages/uploads.tsx geprüft. Binäre Multipart-Einheiten korrigiert und soweit zutreffend das ursprüngliche Ziel erhaltener Zeilen von aktuellen Auswahlmöglichkeiten für neue Zeilen unterschieden. Prüftermin und Aufnahmen des vollständigen Artikels behalten ihren ursprünglichen Geltungsbereich. Kein produktiver Upload.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "Upload-Fehlerdetails erfassen",
    "Upload-Wiederherstellungsdetails",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
Eine gescheiterte Upload-Zeile zeigt den Quellnamen, die formatierte Größe, **Fehler** und die auslösende Server- oder Netzwerkmeldung. Die Weboberfläche zeigt hierfür keine Anfrage-ID. Erfinden Sie keine Anfrage-ID und kopieren Sie weder Sitzungs-Cookies, API-Schlüssel, Upload-URLs noch Dateiinhalte in Support-Notizen.

Erfassen Sie Belege vor **Fertige entfernen**, **Zurücksetzen**, **Entfernen**, Abmeldung oder Neuladen. Die Warteschlange kann bis zu 50 neuere Zeilen behalten, Browserobjekte vom Typ `File` aber nicht. Nach dem Neuladen bleibt ein gespeicherter Fehler im Status **Fehler** mit deaktivierter Wiederholung, bis die Sammelwiederherstellung Fehlerzeilen ohne Dateidaten auf **Unterbrochen** setzt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Ablaufkarte mit vier Schritten für Upload-Belege: erhaltene Fehlerzeile, genauer roter Text, geschwärzter Screenshot und nach dem Neuladen Retry all failed gefolgt von Resume." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bewahren Sie die Fehlerzeile und die genaue Fehlermeldung auf. Nutzen Sie nach dem Neuladen <strong>Retry all failed</strong> für den Wechsel zu <strong>Interrupted</strong>, bevor Sie die gewünschte Zeile fortsetzen. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Upload-Warteschlange** oder das Upload-Dock und lassen Sie die Fehlerzeile sichtbar. Wählen Sie noch nicht **Fertige entfernen**, **Zurücksetzen** oder **Entfernen**.
2. Kopieren Sie die genaue rote Meldung samt Zahlen und Satzzeichen, etwa **Netzwerkfehler**, eine Endungsablehnung oder Speichergrenzen-Meldung.
3. Notieren Sie Name, angezeigte Größe, ursprünglichen Workspace und Ziel dieser Zeile, lokales Datum und Uhrzeit samt Zeitzone sowie ob der Fehler vor oder nach Fortschrittsbeginn auftrat. Die aktuelle Auswahl **Ordner** betrifft neue Zeilen und kann vom ursprünglichen Ziel abweichen.
4. Nennen Sie als Oberfläche die Dosya-Webseite **Uploads**, die Browser- und Betriebssystemversionen sowie ein Neuladen oder einen Kontowechsel nach der Auswahl.
5. Begrenzen Sie einen Screenshot auf Fehlerzeile und Zielkontext. Schwärzen Sie nicht benötigte E-Mail-Adressen oder benachbarte Dateinamen.
6. Sind die Dateidaten der Zeile noch verfügbar, wählen Sie einmal **Wiederholen** und notieren Sie das Ergebnis. Ist Wiederholen nach dem Neuladen deaktiviert, notieren Sie dies vor **Fehlgeschlagene wiederholen**. Die Aktion setzt jede datenlose **Fehler**-Zeile auf **Unterbrochen** und kann andere Fehlerzeilen mit Daten erneut einreihen.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Dosya-Seite Upload files mit recovery-example.txt, Größe 49 B, Network error, Status Error und Retry in Warteschlange und Dock." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Diese Fehleransicht zeigt hilfreiche Belege: Datei, Größe, genauen Text <strong>Network error</strong>, Ziel und verfügbare Aktion <strong>Retry</strong>. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Belege benennen eine gescheiterte Aktion ohne geheime Daten offenzulegen: genauer Zeilentext, Quellmetadaten, Ziel, Workspace, Zeitzone, Clientumgebung und Ergebnis der kontrollierten Wiederholung sind vorhanden.

Ist Wiederholen mit **Add the file again to upload it - this tab no longer has its contents** deaktiviert, notieren Sie dies. **Fehlgeschlagene wiederholen** setzt jede datenlose Fehlerzeile auf **Unterbrochen**. Nutzen Sie danach die Aktion **Fortsetzen** dieser Zeile, um eine Datei mit gleichem Namen und gleicher Größe erneut auszuwählen. Es gibt keinen zeilenweisen Wechsel von Fehler zu Unterbrochen. Bei **That file does not match (name or size differs)** behalten Sie die Originalzeile und suchen Sie die genaue vorherige Quelle. Entfernen löscht nur den lokalen Warteschlangeneintrag, keine erfolgreich gespeicherte Dosya-Datei.

## Verwandte Anleitungen

- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Upload sicher abbrechen](/uploading/cancel-upload)
