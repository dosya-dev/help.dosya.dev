---
{
  "articleId": "hc-cli-update-version",
  "locale": "de",
  "revision": 1,
  "title": "Die dosya-CLI aktualisieren",
  "summary": "Prüfen Sie CLI-Version und Prüfsumme einer vertrauenswürdigen Veröffentlichung. Ersetzen Sie nur eine unterstützte kompilierte Programmdatei durch einen freigegebenen Build.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts, apps/cli/package.json geprüft. Keine Produktionsprogrammdateien ersetzt. Korrektur am 2026-10-22 lokal anhand von apps/cli/src/commands/upgrade.ts geprüft: Prüfsummenprüfung erfolgt vor Schreibzugriffen. Abweichungen lehnen den Download ab und lassen die installierte Datei unverändert. Keine Produktionsprogrammdateien ersetzt.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI-Version updaten",
    "Fortgeschrittene dosya-CLI-Nutzung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` ist für installierte kompilierte Programmdateien, nicht für Quellcode-Checkouts. Unterstützt sind Linux x64, macOS arm64 oder x64 und Windows x64.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Vier Schritte: Version und Pfad festhalten, das Update gezielt ausführen, die SHA-256-Prüfsumme prüfen und mit einem neuen Prozess erneut testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Version und Pfad festhalten, das Update gezielt ausführen, die SHA-256-Prüfsumme prüfen und mit einem neuen Prozess erneut testen. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Führen Sie `dosya --version` aus und halten Sie den aktuellen Programmpfad vor Änderungen fest.
- Nutzen Sie die offizielle API-Adresse als vertrauenswürdige Ursprungsadresse. Für einen eigenen Versionshost ist eine ausdrückliche Host-Erlaubnis nötig. Ihre Organisation sollte ihn ebenfalls freigeben.
- Die Manifestanfrage endet nach 30 Sekunden, der Dateidownload nach 300 Sekunden.

## Schritte

1. Führen Sie `dosya --version` aus und prüfen Sie die aktive Programmdatei über die Pfadsuche des Betriebssystems. Stoppen Sie bei einem Entwicklungs-Checkout.
2. Führen Sie `dosya upgrade` interaktiv im Wartungsfenster aus. Nutzen Sie `--force` nur für dieselbe Version oder ein bewusst freigegebenes Downgrade.
3. Lassen Sie den Updater die Systemdatei wählen. Brechen Sie bei einer nicht unterstützten Architektur ab, statt eine ähnlich benannte Datei zu verwenden.
4. Verlangen Sie Übereinstimmung der SHA-256-Prüfsumme mit dem Manifest. Verwerfen Sie abweichende Downloads und lassen Sie die installierte Datei unverändert.
5. Lassen Sie den Updater eine ausführbare temporäre Datei mit 0755 vorbereiten und das Ziel durch Umbenennen oder ersatzweise Kopieren ersetzen.
6. Führen Sie `dosya --version` in einer neuen Shell aus. Prüfen Sie dann nur lesend mit `whoami --json`, bevor Sie geplante Jobs wieder aktivieren.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen für das CLI-Update." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI-Übersicht mit Installations- und Befehlsreferenzen für das CLI-Update. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die unterstützte kompilierte Programmdatei wird erst nach Manifest- und SHA-256-Prüfung ersetzt. Ein neuer Aufruf meldet die freigegebene Version und kann sich für eine Leseprüfung anmelden.

## Fehlerbehebung

**Upgrade meldet eine nicht unterstützte Laufzeit.** Installieren Sie eine veröffentlichte kompilierte Programmdatei für das unterstützte Betriebssystem und die Architektur.

**Die Prüfsumme weicht ab.** Laden Sie von einer vertrauenswürdigen Quelle neu. Umgehen Sie die Prüfung nie.

**Die alte Version läuft weiter.** Prüfen Sie die Reihenfolge der Befehlssuche und lang laufende Prozesse. Der Dateiaustausch ändert keinen bereits laufenden Prozess.

## Weitere Anleitungen

- [Die CLI installieren](/developers/cli-install)
- [Mit der CLI übertragen](/developers/cli-transfer)
