---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "de",
  "revision": 1,
  "title": "Eine Aktivitätszeile der Desktop-Synchronisierung lesen",
  "summary": "Lesen Sie Zeitstempel, Paarnamen, Modulmeldungen und Laufzeit der Desktop-Synchronisierung. Unterscheiden Sie Aktivität von der separaten strukturierten Übertragungsanzeige.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts und apps/desktop/src/main/sync/types.ts geprüft. Keine Produktions-Synchronisierungsprotokolle oder Kunden-Workspace-Daten gelesen.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "Desktop-Aktivitätszeile lesen",
    "Desktop-Diagnose und Wiederherstellung",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
Eine Zeile unter **Synchronisierung → Aktivität** ist eine Modulmeldung mit Zeitstempel, kein strukturierter Übertragungsbeleg. Richtung, Byte-Fortschritt, Prozentwert und Restzeit stehen während aktiver Übertragung separat unter **Übersicht**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Vier Felder: Activity-Leerzustand, lokale Protokollzeit, Cloud-Ordner-/Paar-ID-Spalte und ausführlichere Live-Übertragungsfelder unter Overview." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lesen Sie Activity für Protokollzeit und Paarzuordnung. Nutzen Sie Overview für Richtung, Bytes, Geschwindigkeit oder Restzeit. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Öffnen Sie **Synchronisierung**. Ermitteln Sie das betroffene Paar oder den Cloud-Ordner.
- Aktivität zeigt die globale Liste der jüngsten Meldungen. Ein Workspace-Wechsel beweist nicht, dass jede sichtbare Zeile zum gewählten Workspace gehört.

## Schritte

1. Wählen Sie **Aktivität**. Ohne Einträge erscheinen **Noch keine Aktivität** und **Nach Beginn der Synchronisierung wird hier Aktivität angezeigt.**
2. Lesen Sie Spalte eins als lokale Zeit mit Stunden, Minuten und Sekunden. Der Zeitstempel zeigt, wann das Modul die Meldung angehängt hat; er belegt keinen serverseitigen Abschluss.
3. Spalte zwei nennt den Cloud-Ordner. Löst die aktuelle Paarliste die Paar-ID nicht auf, zeigt Dosya stattdessen deren erste acht Zeichen.
4. Lesen Sie den Rest als unstrukturierte Modulmeldung. Werten Sie nur ihren genauen Inhalt. Die Zeile hat keine eigenen Felder für Richtung, Fortschritt oder Endstatus.
5. Der Live-Kopfbereich über dem Protokoll zeigt aktuell synchronisierende Paare mit Cloud-Ordner, `statusText` oder **Synchronisierung…** und einer sekündlich aktualisierten Laufzeitanzeige.
6. Wechseln Sie für Upload-/Download-Symbole, Dateinamen, übertragene Bytes, Dateizahlen, Prozente, Geschwindigkeit und Restzeit zu **Übersicht**. Höchstens fünf aktive Übertragungszeilen stehen vor `+N more transferring...`.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Geprüfte Desktop-Ansicht Sync Activity mit Spalten für Zeit, Ordnerkennung und Meldung." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Jede sichtbare Protokollzeile besteht aus Zeit, Paarbezeichnung und Modulmeldung. Übertragungswerte stehen an anderer Stelle. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ordnen Sie Zeit und Modulmeldung einem Paar zu, ohne zusätzliche strukturierte Felder vorauszusetzen. Das Modul behält bis zu 200 Protokolleinträge. Jede Statusantwort zeigt die jüngsten 50.

Scheint der Fortschritt zu stocken, vergleichen Sie vor einer Meldung Live-Kopfbereich und Übersichtsstatus. Unter Aktivität können in langen Phasen neue Einträge ausbleiben, obwohl die sekündliche Laufzeitanzeige das aktive Paar bestätigt.

## Verwandte Anleitungen

- [Desktop-Synchronisierung: Fehler beheben](/desktop/sync-issues)
- [Desktop-Problembericht erstellen](/desktop/desktop-problem-report)

