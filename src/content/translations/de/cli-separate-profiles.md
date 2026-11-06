---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "de",
  "revision": 1,
  "title": "dosya-CLI-Profile voneinander trennen",
  "summary": "Trennen Sie CLI-Zugangsdaten durch eigene XDG-Pfade oder Umgebungsvariablen. Prüfen Sie vor jedem Job das Konto und den Ziel-Workspace.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/cli/src/config.ts; apps/cli/src/parse-args.ts; apps/cli/src/commands/config-cmd.ts; apps/cli/src/commands/whoami.ts geprüft. Keine Produktionsprofile geändert.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI-Profile trennen",
    "dosya-CLI-Automatisierung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
Die CLI hat weder benannte Profile noch ein Flag `--profile`. Trennen Sie Identitäten über eigene Ordner für `XDG_CONFIG_HOME` oder eigene Werte für `DOSYA_API_KEY` je Prozess.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Vier Schritte: private XDG-Pfade anlegen, ohne unzulässiges Profil-Flag anmelden, whoami prüfen und Workspace festlegen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: private XDG-Pfade anlegen, ohne unzulässiges Profil-Flag anmelden, whoami prüfen und Workspace festlegen. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die normale XDG-Datei ist `$XDG_CONFIG_HOME/dosya/config.json`. Ohne XDG-Einstellung gilt `~/.dosya/config.json`.
- Beim API-Schlüssel hat `--key` im Befehl Vorrang, dann folgen `DOSYA_API_KEY` und Konfiguration. Für die Basis-URL gilt Umgebung vor gespeichertem Wert und eingebautem Standard.
- Die CLI erstellt Konfigurationsordner mit 0700 und Dateien mit 0600. Zu weit gefasste bestehende Rechte lösen eine Warnung aus.

## Schritte

1. Legen Sie je Identität einen privaten Konfigurationspfad an, etwa `~/.config/dosya-work` und `~/.config/dosya-personal`. Beschränken Sie den übergeordneten Ordner jeweils auf den Kontoinhaber.
2. Setzen Sie `XDG_CONFIG_HOME` für die gewünschte Identität. Speichern Sie den API-Schlüssel per stdin statt als echtes Argument. Erfinden Sie kein `--profile`. Die Argumentauswertung unterstützt es nicht.
3. Führen Sie `XDG_CONFIG_HOME=… dosya whoami --json` aus und prüfen Sie vor jeder Änderung die erwartete Konto-ID.
4. Übergeben Sie den Workspace ausdrücklich an unterstützende Befehle oder prüfen Sie den aktuellen Workspace mit einer passenden Leseabfrage. Getrennte Konfiguration wählt keinen Workspace.
5. Nutzen Sie für kurzlebige Jobs eher `DOSYA_API_KEY` aus dem Geheimnisspeicher der Zeitsteuerung und einen getrennten leeren XDG-Pfad. `--key` hat weiter Vorrang vor beiden.
6. Protokollieren Sie die nicht geheime Profilbezeichnung, den Konfigurationspfad sowie die bestätigte Konto-ID und Workspace-ID. Brechen Sie bei jeder Abweichung von der Jobdefinition ab.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen für getrennte CLI-Profile." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI-Übersicht mit Installations- und Befehlsreferenzen für getrennte CLI-Profile. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jeder Prozess nutzt den gewünschten API-Schlüssel aus einem privaten Konfigurationspfad oder der Umgebung. Er prüft das Konto und arbeitet nur im ausdrücklich geprüften Workspace. Ein nicht unterstütztes Profil-Flag ist unnötig.

## Fehlerbehebung

**Das falsche Konto erscheint.** Prüfen Sie vorrangiges `--key` oder `DOSYA_API_KEY`, bevor Sie die Konfiguration bearbeiten.

**Die CLI warnt vor Berechtigungen.** Stellen Sie 0700 am Ordner und 0600 an `config.json` wieder her. Prüfen Sie dann, wem die Datei gehört.

**Zwei Jobs beeinflussen sich weiter.** Nutzen Sie eigene Werte für `XDG_CONFIG_HOME`. Exportieren Sie keinen gemeinsamen API-Schlüssel in der übergeordneten Shell.

## Weitere Anleitungen

- [Die dosya-CLI anmelden](/developers/cli-authenticate)
- [CLI-JSON-Ausgabe nutzen](/developers/cli-json-output)
