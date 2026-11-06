---
{
  "articleId": "hc-cli-json-output",
  "locale": "de",
  "revision": 1,
  "title": "JSON-Ausgabe der dosya-CLI nutzen",
  "summary": "Nutzen Sie --json für befehlsspezifische CLI-Ergebnisse. Halten Sie Warnungen von stdout getrennt und prüfen Sie das dokumentierte Objekt jedes Befehls statt eines Einheitsschemas.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/cli/src/parse-args.ts; apps/cli/src/output.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/commands/config-cmd.ts geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI-JSON-Ausgabe nutzen",
    "Fortgeschrittene dosya-CLI-Nutzung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
Mit `--json` oder `-j` gibt die CLI lesbar eingerücktes JSON auf stdout aus. dosya nutzt kein einheitliches Schema `{ok,data}`. `whoami` liefert das Kontoobjekt. Listenbefehle behalten ihre API-Struktur, die Nutzungsabfrage erstellt einen eigenen Bericht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Vier Schritte: JSON mit getrennten Ausgaben anfordern, Prozessstatus sichern, befehlsspezifische Struktur lesen und Pflichtfelder prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: JSON mit getrennten Ausgaben anfordern, Prozessstatus sichern, befehlsspezifische Struktur lesen und Pflichtfelder prüfen. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie mit entbehrlichen Daten oder Lesezugriff, ob der Befehl die nötigen Felder liefert.
- Erfassen Sie stderr getrennt. Warnungen und Debug-Informationen bleiben auch im JSON-Modus dort.
- `config get` verdeckt den gespeicherten API-Schlüssel. Das JSON eignet sich zur Diagnose, kann die Zugangsdaten aber nicht wiederherstellen.

## Schritte

1. Führen Sie eine Leseprüfung wie `dosya whoami --json` aus. Leiten Sie stdout und stderr in getrennte Dateien.
2. Sichern Sie den Exit-Code vor dem Parsen. Bei Fehlern kann stdout leer oder unvollständig bleiben, obwohl stderr den Grund klar nennt.
3. Lesen Sie die tatsächliche oberste Struktur. Bei `whoami` stehen Kontofelder direkt im Objekt. Bei `ls` prüfen Sie den Listenrahmen statt dieselben Felder zu erwarten.
4. Wählen Sie nur nötige Werte mit `jq -e`, damit fehlende Felder das Skript abbrechen. Speichern Sie nicht die ganze Konto- oder Dateiantwort, wenn eine ID reicht.
5. Behalten Sie stderr beim Jobprotokoll und JSON-stdout beim maschinellen Ergebnis. Führen Sie sie vor einem JSON-Parser nie mit `2>&1` zusammen.
6. Prüfen Sie das Ergebnis inhaltlich, etwa Workspace-ID oder gelieferte Datei-ID, bevor ein davon abhängiger Befehl startet.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur JSON-Ausgabe." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur JSON-Ausgabe. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein erfolgreicher Befehl schreibt ein gültiges befehlsspezifisches JSON-Dokument auf stdout. Fortschritt und Warnungen bleiben auf stderr. Das Skript prüft Exit-Code und Pflichtfelder.

## Fehlerbehebung

**`jq` meldet ungültiges JSON.** Prüfen Sie, dass stdout und stderr getrennt sind, dann den ursprünglichen Exit-Code.

**Ein Feld aus einem anderen Befehl fehlt.** Prüfen Sie die Ausgabeform dieses Befehls. Es gibt keinen einheitlichen Ergebnisrahmen.

**Der API-Schlüsselwert ist verdeckt.** Das ist bei `config get` beabsichtigt. Rufen Sie Geheimnisse aus dem ausstellenden Geheimnisspeicher ab, nicht aus CLI-Diagnosen.

## Weitere Anleitungen

- [Die CLI installieren](/developers/cli-install)
- [Mit der CLI übertragen](/developers/cli-transfer)
