---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "de",
  "revision": 2,
  "title": "dosya-CLI-JSON in einem Skript parsen",
  "summary": "Erhalten Sie den CLI-Exit-Code. Lesen Sie gültiges befehlsspezifisches JSON auch bei Teilfehlern und starten Sie Folgeaktionen erst nach bestätigtem Erfolg.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/cli/src/output.ts; apps/cli/src/commands/sync.ts; apps/cli/src/sync/outcome.ts; apps/cli/src/commands/upload.ts für CLI 1.2.0 geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI-JSON im Skript parsen",
    "dosya-CLI-Automatisierung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 6,
  "sourceHash": "9f16c794848ec1fca25553232a57b985b18277230a00ab1967aee4d262f26219"
}
---
Ein verlässliches Shell-Hilfsskript sichert den dosya-Prozessstatus vor `jq`. JSON ist befehlsspezifisch. Sammelbefehle liefern bei fehlgeschlagenen Elementen normalerweise nutzbare Erfolgs- und Fehlerergebnisse, bevor sie mit einem Wert ungleich null enden: 1 bei den meisten Sammelbefehlen, 6 bei einem teilweise erfolgreichen `dosya sync run`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ausgaben trennen, CLI-Exit-Klasse erhalten, befehlsspezifisches JSON prüfen und Teilergebnisse mit Fehlern auswerten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Trennen Sie Ausgaben und erhalten Sie die CLI-Exit-Klasse. Prüfen Sie befehlsspezifisches JSON und Teilergebnisse mit Fehlern vor abhängigen Aktionen. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie temporäre Dateien mit engen Zugriffsrechten für Ausgaben mit Namen oder IDs.
- Behalten Sie bei Pipelines `set -o pipefail` bei oder vermeiden Sie die Pipeline, damit der Parser den CLI-Status nicht verdeckt.
- Wählen Sie eine genaue Prüfung mit `jq -e` für die dokumentierte Antwort.

## Schritte

1. Erstellen Sie getrennte Dateien für stdout und stderr. Rufen Sie mit `--json` auf, etwa `dosya whoami --json >result.json 2>result.err`.
2. Sichern Sie sofort `status=$?`. Ordnen Sie ihn ein, ohne ihn durch den Status von `jq` zu ersetzen. Behalten Sie stderr beim ursprünglichen numerischen Ergebnis.
3. Ist stdout nicht leer, führen Sie auch nach Fehler-Exit `jq -e . result.json` aus. Behalten Sie gültige Ausgabe. Melden Sie Parserfehler getrennt, ohne den dosya-Status zu verlieren.
4. Nutzen Sie einen befehlsspezifischen Selektor, etwa die nötige Konto-ID aus `whoami` oder die erwartete Elementsammlung aus `ls`. Es gibt keinen einheitlichen Antwortrahmen.
5. Prüfen Sie bei `mv`, `rm`, rekursiven Uploads oder Downloads, Papierkorb- oder Favoritenaktionen `failures` und Erfolgszahlen. Teilarbeit liefert normalerweise gültiges JSON und Exit 1. `dosya sync run --json` gibt je Synchronisierungspaar ein Objekt aus. Sein `status` ist `ok`, `partial` oder `failed`. Die Liste `files` nennt jede geplante Aktion mit `path` und `done` oder `failed` samt Begründung des Servers. Ein Teillauf endet mit 6.
6. Starten Sie Folgeaktionen nur bei dosya-Status 0 und erfüllter befehlsspezifischer Nachbedingung. Behalten Sie ein bereinigtes Teilergebnis für die Wiederaufnahme. Entfernen Sie danach vertrauliche temporäre Dateien.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zum Parsen von CLI-JSON in Skripten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zum Parsen von CLI-JSON in Skripten. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Hilfsskript erhält die CLI-Fehlerklasse und liest nützliche Ergebnisse auch aus gültiger Fehlerausgabe. Folgeaktionen starten nur, wenn Exit 0 und die befehlsspezifische Nachbedingung erfüllt sind.

## Fehlerbehebung

**Die JSON-Datei ist leer.** Prüfen Sie stderr und den gesicherten Prozessstatus, statt nur den Parserfehler von `jq` zu melden.

**Eine Sammelaktion endet mit 1 oder 6 und gültigem JSON.** Behalten Sie Erfolgszahlen und Fehlereinträge. Beheben oder melden Sie jedes gescheiterte Element. Die Gesamtaufgabe bleibt erfolglos. Bei einem Synchronisierungslauf listet `jq -r '.[].files[] | select(.status=="failed") | .path'` die erneut zu sendenden Dateien auf.

**Warnungen stören das Parsen.** Sie sollten auf stderr stehen. Trennen Sie die Ausgaben und prüfen Sie, dass das Hilfsskript die aktuelle CLI-Datei aufruft.

## Weitere Anleitungen

- [Die dosya-CLI anmelden](/developers/cli-authenticate)
- [CLI-JSON-Ausgabe nutzen](/developers/cli-json-output)
- [Einen Ordner mit der dosya-CLI sichern](/developers/cli-backup-folder)
