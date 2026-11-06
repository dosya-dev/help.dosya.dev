---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "de",
  "revision": 1,
  "title": "Freigabeanalyse für eine Prüfung festhalten",
  "summary": "Prüfen Sie Analysen über 7, 30 oder 90 Tage und sichern Sie die sichtbare Tabelle mit 25 Ereignissen. Ein CSV-Export steht im Web nicht zur Verfügung.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft. Produktionsbereitstellung nicht verifiziert. Quellen: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. Begrenzte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/share-analytics.tsx und apps/api/src/pages/api/shares/[id]/analytics.ts: Es gibt keine Exportaktion je Link. Der Titel beschreibt nun manuelles Dokumentieren der begrenzten sichtbaren Belege. Anweisungen und ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Kein Produktionsexport versucht.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "Details der Freigabeanalyse festhalten",
    "Details der Freigabeanalyse",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
Die aktuelle Web-Linkanalyse bietet weder CSV- noch Exportaktion. Prüfen Sie Zeitraum, Zähler, Reichweite, Empfänger und neueste 25 Ereignisse. Halten Sie danach diese sichtbaren Belege fest.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Vier Schritte: Analyse des genauen Links öffnen, neueste 25 Ereignisse filtern, sichtbare Spalten notieren und Seite ohne CSV-Export sichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sichern Sie die Webanalyse mit gewähltem Zeitraum, Zeilengrenze und Bedeutung unbekannter Länder. Der aktuelle Client hat keine Exportaktion. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Freigabe** → **Von mir**, wählen Sie den Link und bestätigen Sie genaue URL und Status auf der Analyseseite.
2. Wählen Sie **7 T.**, **30 T.** oder **90 T.**. Der Zeitverlauf zeigt täglich erste Aufrufe und Downloads. Eine wiederkehrende gehashte IP zählt nicht erneut als erster Aufruf.
3. Nutzen Sie über dem Zugriffsprotokoll **Alle**, **Aufrufe** oder **Downloads**. Der Filter betrifft nur geladene Zeilen. Die Web-Seite ruft die neuesten 25 Ereignisse ab und zeigt **Angezeigte Ereignisse: N von Gesamtzahl**.
4. Notieren Sie sichtbare Spalten: **Zeitpunkt**, **Ereignis**, **Besucher**, **Land** und **Gerät**. Besucher ist ein achtstelliges Fragment eines Einweg-IP-Hashs. **Unbekannt** umfasst fehlende Edge-Länderangaben und ältere Zeilen vor Beginn der Landerfassung.
5. Sichern Sie die Seite bei benötigtem Prüfbeleg mit Druck- oder Screenshot-Werkzeug des Browsers. Der Webclient hat weder **Export** noch CSV- oder Analyse-Download-Aktion.
6. Ergänzen Sie Prüfnote um Zeitraum, Aufnahmezeit, geladene Zeilen und Ereignis-Gesamtzahl. Behaupten Sie nicht, die sichtbare Länderzählung umfasse Ereignisse jenseits der geladenen 25.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Freigabe-Aktivitätsübersicht mit Zugriffs- und Download-Zeilen für eine Prüfaufnahme." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sichern Sie die Aktivitätsübersicht samt Zeitraum und **Angezeigte Ereignisse: N von Gesamtzahl**. Im Webclient gibt es keine Exportschaltfläche. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Sie haben eine klar begrenzte Aufnahme der tatsächlich in der Web-App sichtbaren Analyse mit Zeitraum und Zeilengrenze, ohne einen nicht vorhandenen Export zu behaupten.

**Reichweite zählt Geräte und Browser aus höchstens 5.000 eindeutigen Besucherzeilen und kennzeichnet Kürzungen.**
**Ereignisse beschränkter Links lassen sich keinen einzelnen Empfängern zuordnen.**

## Weitere Anleitungen

- [Freigabeanalyse lesen](/sharing/analytics)
- [Linkaktivität lesen](/sharing/link-activity)
