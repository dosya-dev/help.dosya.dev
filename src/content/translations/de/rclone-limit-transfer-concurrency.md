---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "de",
  "revision": 1,
  "title": "Die Parallelität von rclone-Übertragungen begrenzen",
  "summary": "Begrenzen Sie parallele rclone-Dateiübertragungen und Download-Streams. Testen Sie eine kontrollierte WebDAV-Kopie und bestimmen Sie anhand von Retry-After eine stabile Parallelität.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts, apps/api/src/lib/webdav/methods/get.ts im Quellcode geprüft. Kein Lasttest erreichte die Produktion.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone Übertragungsparallelität begrenzen",
    "rclone-Automation im Detail",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
rclone überträgt normalerweise vier Dateien parallel. Große Remote-Downloads über 256 MiB können zusätzlich vier Datenströme für Teilbereiche einer Datei öffnen. `--transfers 1` allein garantiert daher keinen einzelnen aktiven dosya-Download.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Vier Schritte: Richtung im Probelauf prüfen, Dateiübertragungen und Prüfprozesse begrenzen, mehrere Streams je Datei abschalten und Retry-After festhalten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Richtung im Probelauf prüfen, Dateiübertragungen und Prüfprozesse begrenzen, mehrere Streams je Datei abschalten und Retry-After festhalten. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Beginnen Sie mit einem nicht vertraulichen Ordner. Notieren Sie Befehl, rclone-Version, Richtung sowie die Übertragungsgrenzen des API-Schlüssels oder der Rolle.
2. Prüfen Sie dieselben Pfade vorab mit einem Probelauf per `--dry-run`. Eine andere Parallelität korrigiert weder eine vertauschte Quelle noch ein vertauschtes Ziel.
3. Beginnen Sie für Uploads oder normale Kopien mit `--transfers 1 --checkers 2`. Erhöhen Sie nach einem erfolgreich gemessenen Durchlauf jeweils nur einen Wert.
4. Ergänzen Sie bei dosya-Downloads ins lokale Ziel `--multi-thread-streams 0`, wenn pro Datei nur ein Datenstrom laufen soll: `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. Achten Sie auf HTTP `429` und sichern Sie dessen `Retry-After`. Weniger Parallelität umgeht weder tägliche Egress-, Speicher-, Anfrageraten- noch Größenobergrenzen je Datei.
6. Sichern Sie Dauer, abschließende Fehler und Rückgabecode. Verwenden Sie die niedrigsten Werte, mit denen der Auftrag fristgerecht und ohne wiederholte Drosselung endet.

Jede WebDAV-GET-Anfrage mit Datenübertragung, auch eine Bereichsanfrage, belegt einen eigenen Platz im Parallelitätslimit. Protokollverkehr unterliegt keinen tarifbedingten Anfrage-/Parallelitätsobergrenzen. Ausdrückliche Schlüssel- und Rollenlimits gelten weiter. Uploads unterliegen weiterhin Speicher- und Dateirichtlinien.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „Die Parallelität von rclone-Übertragungen begrenzen“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Die Parallelität von rclone-Übertragungen begrenzen“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die kontrollierte Übertragung endet ohne ungeklärte `429`, Zeitüberschreitungen oder Ablehnung wegen belegter Übertragungsplätze. Die notierten Flags begrenzen parallele Dateien und bei Downloads Streams innerhalb großer Dateien.

Warten Sie eine vom Server genannte Wiederholungsfrist ab, statt überlappende Durchläufe zu starten. Gelingt eine Probe mit wenig Parallelität und scheitert sie bei höherem Wert, kehren Sie zum letzten stabilen Wert zurück. Fügen Sie keine unbegrenzten Wiederholungen hinzu.

## Weitere Anleitungen

- [rclone mit dosya nutzen](/integrations/rclone)
- [Einen rclone-Synchronisierungsprobelauf ausführen](/integrations/rclone-sync-dry-run)
