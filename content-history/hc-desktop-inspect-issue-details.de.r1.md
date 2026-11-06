---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierungsfehler sicher prüfen",
  "summary": "Prüfen Sie Paarfehler, verlorenen macOS-Zugriff, Konflikthinweise und Dateifehler der Desktop-Synchronisierung, ohne Inhalte oder Zugangsdaten offenzulegen.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts und apps/desktop/src/renderer/lib/report-problem-store.ts geprüft. Kein Synchronisierungspaar in Produktion wiederholt oder geleert.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "Desktop-Fehlerdetails prüfen",
    "Desktop-Diagnose und Wiederherstellung",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
Die Desktop-Synchronisierung bietet zwei Belegstellen: **Probleme** zeigt Paarfehler, Zugriffsverlust, Hinweise und offene Konflikte. **Übersicht** klappt über `N files not synced` die Dateifehleraufstellung auf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Vier Felder: Issues-Paarkarte lesen, macOS-Ordner neu wählen, files not synced aufklappen und erst nach Beheben der genannten Ursache wiederholen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie die genaue Fehleransicht und Wiederholungsaktion. Paarkarten, Zugriffsreparatur und Dateifehleraufstellung haben verschiedene Bedienelemente. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Wählen Sie den Workspace des Synchronisierungspaars und öffnen Sie **Synchronisierung**.
- Kopieren Sie weder Dateiinhalte noch Zugangsdaten. Auch Pfade und Dateinamen können privat sein. Teilen Sie nur das vom Support Benötigte.

## Schritte

1. Öffnen Sie **Probleme** und suchen Sie den betroffenen Cloud-Ordner. Die Paarfehlerkarte zeigt Ordnername, exakte Fehlermeldung, lokalen Pfad, **Wiederholen** und **Melden**. Es gibt keine separate Detailseitenleiste.
2. Wählen Sie bei `macOS needs permission to this folder again.` **Ordner erneut auswählen**. Dieser Mac-App-Store-Zustand benötigt eine neue Sandbox-Freigabe und bietet bewusst kein **Wiederholen**.
3. Lesen Sie zuerst Hinweise ohne Programmabbruch. Eine Konfliktkopie bietet **Beide Versionen anzeigen**. Eingeschränkte Dateiüberwachung, übersprungene Dateien oder zurückgehaltene Löschungen lassen sich nicht durch gewöhnliches Wiederholen reparieren.
4. Kehren Sie bei `N files not synced` zu **Übersicht** zurück. Klappen Sie die Kennzeichnung auf. Die tatsächliche Zahl bleibt sichtbar, auch wenn nur die 200 jüngsten Versuche gelistet werden.
5. Notieren Sie pro Datei Pfad, Meldung, Zeitstempelhinweis und **Neuer Versuch folgt** oder **Kein neuer Versuch**. Dies unterscheidet vorübergehende Fehler mit weiteren Versuchen von nicht mehr automatisch wiederholten Einträgen.
6. Beheben Sie die Ursache. **Wiederholen** setzt alle Dateifehler des Paars zurück, auch dauerhafte und unsichtbare Einträge. **Leeren** blendet nur die Aufstellung aus. Bei späteren Scans können erneut Übertragungsversuche erfolgen.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Desktop-Bereich Sync und Issues zum Zuordnen eines sichtbaren Fehlers zu seiner Ereigniszeit." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie den exakten Paarfehler der zeitnahen Synchronisierungsaktivität zu. Nehmen Sie keine privaten Dateidaten in den Bericht auf. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Belege zeigen, ob es um einen Fehler des ganzen Paars, verlorenen macOS-Zugriff, einen Konflikt oder Hinweis oder einzelne Dateien geht. **Melden** öffnet das Fehlerformular mit vorausgefüllter Paarfehlermeldung.

Nach erfolgreichem Wiederholen bleiben Zeilen sichtbar, bis ihre Dateien synchronisiert sind. Bleibt das Paar auf **Fehler**, bewahren Sie die genaue Meldung und senden Sie einen Bericht, statt Berechtigungs- oder Speicherursachen zu erraten.

## Verwandte Anleitungen

- [Desktop-Synchronisierung: Fehler beheben](/desktop/sync-issues)
- [Desktop-Problembericht erstellen](/desktop/desktop-problem-report)

