---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "de",
  "revision": 1,
  "title": "Einen Cloud-Import verfolgen und prüfen",
  "summary": "Lesen Sie Dateiermittlung, Bytefortschritt, Tempo, Restdauer und Abschlussmeldungen richtig. Prüfen Sie das Ziel, da aktive Karten keinen Verlauf bilden.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/lib/import-rate.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "Importfortschritt",
    "Cloud-Importauftrag",
    "Import prüfen",
    "Importelement gescheitert",
    "Import abgeschlossen",
    "Doppelter Import",
    "Dateiübertragung"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosya fragt Cloud-Importe alle 5 Sekunden ab, solange mindestens einer aktiv ist. Unter Dateien erscheinen alle aktiven Dienste. Jede Dienstseite zeigt nur die zugehörigen Karten. Der Seitenleistenring verfolgt Importe über Seitenwechsel hinweg.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="Ordnen Sie die Fortschrittskarte dem Dienst und der E-Mail-Adresse des Quellkontos zu. Lesen Sie während der Ermittlung die bisher gefundenen Dateien. Verfolgen Sie danach Datei- und Bytezahlen, Tempo und Restdauer. Notieren Sie vollständige, gescheiterte und übersprungene Ergebnisse der Abschlussmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie die Fortschrittskarte dem Dienst und der E-Mail-Adresse des Quellkontos zu. Lesen Sie während der Ermittlung die bisher gefundenen Dateien. Verfolgen Sie danach Datei- und Bytezahlen, Tempo und Restdauer. Notieren Sie vollständige, gescheiterte und übersprungene Ergebnisse der Abschlussmeldung. <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Ordnen Sie die Karte anhand des Dienstnamens und **· von account@example.com** zu, bevor Sie die Zähler lesen.
2. Während der Dateiermittlung sehen Sie **Import wird vorbereitet. Bisher gefundene Dateien: N** und einen Balken ohne festen Prozentwert. Gesamtzahlen und Prozente stehen noch nicht fest.
3. Nutzen Sie bei der Übertragung **Importierte Dateien: X von Y** und die Bytezahlen. Tempo und Restdauer brauchen zwei gültige Messwerte und verschwinden bei Stillstand.
4. Lassen Sie dosya für die Fortschrittsabfragen alle 5 Sekunden offen. Die Integrationen-Seitenleiste fasst Prozente aktiver Importe mit bekannter Größe zusammen.
5. Lesen Sie die Abschlussmeldung: **Abgeschlossener Import** nennt fertige, übersprungene und gescheiterte Dateien. **Import nicht möglich** enthält den Auftragsfehler. Ein Abbruch nennt sein Konto.
6. Öffnen Sie sofort danach den Workspace-Stammordner und prüfen Sie typische Ordner und Dateien. Die aktive Karte verschwindet beim Endstatus.

Die veröffentlichte Web-UI hat weder einen dauerhaften Importverlauf noch die Problemliste einzelner API-Elemente. Ermittelte Bytes bedeuten bisher gefundene Daten, keinen endgültigen Nenner. Der Abschluss macht Datei- und Foto-Caches ungültig. Prüfen Sie trotzdem Quelle und Ziel, bevor Sie Daten beim Dienst löschen.

## Erwartetes Ergebnis

Sie unterscheiden Dateiermittlung und Übertragung und behandeln frühe Zähler nicht als endgültig. Notieren Sie die Abschlusszahlen rechtzeitig. Stichproben lassen sich am Ziel öffnen und entsprechen dem Quellbaum.

## Weitere Anleitungen

- [Importziel wählen](/integrations/import-destination)
- [Fehler bei Cloud-Importen beheben](/troubleshooting/cloud-imports)
- [Exakte Duplikate prüfen](/files/review-duplicates)
- [Speichernutzung verstehen](/uploading/storage-usage)
