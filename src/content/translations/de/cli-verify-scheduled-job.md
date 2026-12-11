---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "de",
  "revision": 2,
  "title": "Einen geplanten CLI-Job prüfen",
  "summary": "Führen Sie einen CLI-Job mit ausdrücklichen Pfaden, Geheimnis und Workspace aus. Sichern Sie JSON und Exit-Code und prüfen Sie das entfernte Ergebnis vor der Erfolgsmeldung.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/cli/src/index.ts; apps/cli/src/output.ts; apps/cli/src/commands/verify.ts; apps/cli/src/commands/sync.ts; apps/cli/src/sync/outcome.ts für CLI 1.2.0 geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "Geplanten CLI-Job prüfen",
    "dosya-CLI-Automatisierung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 6,
  "sourceHash": "45c782892780da9a3050e8b59bd4cdb2b4654101372d9005e49838fc423fbf0b"
}
---
Geplante Jobs laufen in einer eingeschränkten Umgebung und können in einem unerwarteten Ordner starten. Ein verlässlicher dosya-Job nutzt absolute Pfade, ausdrücklich getrennte Zugangsdaten, strukturierte Ausgabe und eine eigene Leseprüfung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" alt="Vier Schritte: Zeitsteuerungskontext erfassen, Konto und Workspace prüfen, ursprünglichen Exit-Code einordnen und entfernten Zustand prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Zeitsteuerungskontext erfassen, Konto und Workspace prüfen, ursprünglichen Exit-Code einordnen und entfernten Zustand prüfen. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie absolute Pfade zur CLI-Datei und lokalen Eingabe. Die normale Anfragefrist ist 30 Sekunden. Setzen Sie positives `--timeout` nur bei nötiger anderer Grenze.
- Übergeben Sie `DOSYA_API_KEY` aus der Zeitsteuerung oder nutzen Sie privates `XDG_CONFIG_HOME`. Es gibt kein `--profile`-Flag.
- Legen Sie den Ziel-Workspace vor Änderungen ausdrücklich fest und prüfen Sie ihn.

## Schritte

1. Erfassen Sie zum Jobstart UTC-Zeit, CLI-Version, absoluten Programmpfad, nicht geheimen Jobnamen und erwarteten Workspace. Protokollieren Sie weder Geheimnis noch gesamte Umgebung.
2. Rufen Sie `whoami --json` mit den geplanten Zugangsdaten auf. Lehnen Sie unerwartete Konten ab. Lesen Sie den Ziel-Workspace ausdrücklich aus, um ihn zu bestätigen.
3. Rufen Sie den Fachbefehl mit absoluten Pfaden, `--json` und freigegebener Anfragefrist auf. Leiten Sie stdout und stderr in getrennte vertrauliche Dateien.
4. Sichern Sie den ursprünglichen Prozessstatus: 3 Anmeldung, 4 Netzwerk, 5 verboten, 6 teilweise, 75 Wartung, 130 oder 143 Abbruch. Wiederholen Sie nur sicher wiederholbare Aktionen.
5. Lesen Sie das befehlsspezifische Ergebnis und entnehmen Sie die Ressourcen-ID. Prüfen Sie Teilfehler statt pauschal Erfolg anzunehmen.
6. Prüfen Sie den entfernten Zustand nur lesend. Nach einem Upload oder einer Synchronisierung eines lokalen Ordners führen Sie `dosya verify <local-folder> <ws_id:remote/path> --json` aus und verlangen Exit 0. Bei einer einzelnen Ressource prüfen Sie ID, Elternordner, Name, Größe oder Löschzustand. Markieren Sie den geplanten Job erst bei erfüllter Nachbedingung als erfolgreich.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur Prüfung geplanter CLI-Jobs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur Prüfung geplanter CLI-Jobs. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Zeitsteuerung erfasst Identität, Befehlsergebnis, Exit-Code und nur lesend geprüfte entfernte Nachbedingung. Ein lokaler Exit-Code von null ohne erwarteten entfernten Zustand gilt nicht als Erfolg.

## Fehlerbehebung

**Interaktiv funktioniert es, zeitgesteuert nicht.** Vergleichen Sie Programmpfad, Arbeitsordner, XDG-Pfad, Geheimnisübergabe und Netzwerkzugriff.

**Der Job überschreitet die Zeitgrenze.** Erhöhen Sie positives `--timeout` erst, wenn Aktion und Jobfrist dies zulassen.

**Eine Änderung endet mit Netzwerk-Exit 4.** Lesen Sie vor Wiederholung den entfernten Zustand. Ein Transportfehler beweist keine Ablehnung des Schreibens durch den Server.

**`dosya verify` endet mit 6.** Die Listen `missing` und `different` nennen die Dateien, die noch nicht sicher auf dosya liegen. Wiederholen Sie Upload oder Synchronisierung und prüfen Sie danach erneut. Eine Datei unter `size_only` hat dosya noch nicht gehasht. Ergänzen Sie `--strict`, wenn der Job das als Fehler werten muss.

## Weitere Anleitungen

- [Die dosya-CLI anmelden](/developers/cli-authenticate)
- [CLI-JSON-Ausgabe nutzen](/developers/cli-json-output)
- [Einen Ordner mit der dosya-CLI sichern](/developers/cli-backup-folder)
