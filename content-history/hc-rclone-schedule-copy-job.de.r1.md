---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "de",
  "revision": 1,
  "title": "Einen rclone-Kopierauftrag zeitlich planen",
  "summary": "Planen Sie eine geprüfte rclone-Kopie mit absoluten Pfaden, geschützter Konfiguration, gespeicherten Protokollen und Rückgabecode-Erfassung. Prüfen Sie den ersten unbeaufsichtigten Durchlauf.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts im Quellcode geprüft. Produktionsverhalten für „Einen rclone-Kopierauftrag zeitlich planen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone-Kopierauftrag planen",
    "rclone-Automation im Detail",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Planen Sie nur einen bereits geprüften `rclone copy`-Befehl. `copy` behält zusätzliche Zieldateien. Er kann aber eine gleichnamige dosya-Datei durch eine neue Version ersetzen. Nutzen Sie daher ein getrenntes Ziel und behalten Sie Protokolle.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Vier Schritte: manuelle Kopie prüfen, geschützte absolute Pfade nutzen, einen überlappungsfreien Zeitplan einrichten und den ersten Durchlauf prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: manuelle Kopie prüfen, geschützte absolute Pfade nutzen, einen überlappungsfreien Zeitplan einrichten und den ersten Durchlauf prüfen. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Führen Sie den genauen Befehl manuell mit `--dry-run` und anschließend ohne das Flag für eine harmlose Datei aus. Prüfen Sie das Ziel, bevor Sie den Zeitplan einrichten.
2. Ermitteln Sie absolute Pfade für rclone, Quelle, Konfigurationsdatei und Protokollordner. PATH, Home und Arbeitsordner des Zeitplaners können sich vom Terminal unterscheiden.
3. Schreiben Sie den geprüften Befehl in ein geschütztes Skript mit absoluten Pfaden für rclone, Quelle, Remote, Konfiguration und Protokolldatei.
4. Verhindern Sie Überlappungen über die Sperr- oder Einzelinstanzfunktion der Plattform. Behalten Sie den API-Schlüssel in der beschränkten Konfiguration, nicht in crontab oder Befehlsverlauf.
5. Erstellen Sie unter dem gewünschten Dienstkonto den POSIX-cron-Eintrag oder die Windows-Aufgabenplanungsaktion mit absolutem Skriptpfad und bewusstem Arbeitsordner.
6. Lösen Sie den Zeitplan jetzt einmal aus. Sichern Sie den Rückgabecode, lesen Sie das neue Protokoll, listen Sie das dosya-Ziel auf und vergleichen Sie eine heruntergeladene Probe vor dem normalen Intervall.

Ein POSIX-Skript kann `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO` ausführen.

Auch der Zeitplaner kann nur den Ordner- oder Workspace-Umfang des API-Schlüssels nutzen und keine Mitgliedsberechtigungen überschreiten. Ein Widerruf stoppt künftige Durchläufe, löscht jedoch keine fertigen Kopien. Gleichnamiges Ersetzen ergänzt den Versionsverlauf und nutzt Speicher.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „Einen rclone-Kopierauftrag zeitlich planen“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Einen rclone-Kopierauftrag zeitlich planen“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der erste unbeaufsichtigte Durchlauf nutzt die gewünschte Konfiguration und Pfade. Dabei wird ein Protokoll gespeichert und das Ziel geprüft. Ein Fehler wird erfasst, sobald Übertragung oder Prüfbefehl scheitern.

`Unknown remote`, `config file not found` und lokale Quellfehler zeigen meist eine andere Dienstkontoumgebung. Korrigieren Sie diese, statt das Geheimnis an einen allgemein lesbaren Speicherort zu kopieren.

## Weitere Anleitungen

- [rclone mit dosya nutzen](/integrations/rclone)
- [Einen rclone-Synchronisierungsprobelauf ausführen](/integrations/rclone-sync-dry-run)
