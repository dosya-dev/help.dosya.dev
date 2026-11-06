---
{
  "articleId": "hc-cli-review-config",
  "locale": "de",
  "revision": 1,
  "title": "dosya-CLI-Konfiguration prüfen",
  "summary": "Finden Sie die aktive Konfiguration. Prüfen Sie API-Endpunkt und Workspace ohne Ausgabe des API-Schlüssels und erkennen Sie vor dem Aufruf vorrangige Umgebungsvariablen oder Flags.",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Unterstützte Konfigurationswerte, Verdeckung, Dateipfad, Vorrang von API-Basis und Workspace, Synchronisierungseinstellungen und Berechtigungswarnungen geprüft: apps/cli/src/commands/config-cmd.ts; apps/cli/src/config.ts; apps/cli/src/resolver.ts; apps/cli/src/commands/auth.ts; apps/cli/tests/integration/config.test.ts; apps/cli/tests/unit/resolver.test.ts; apps/cli/README.md. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "dosya config get nutzen",
    "CLI-Konfigurationspfad",
    "DOSYA_API_BASE prüfen",
    "default_workspace prüfen",
    "CLI-Konfiguration"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
Prüfen Sie bei unerwartetem Konto, Workspace oder Server zuerst die CLI-Konfiguration. Die vorgesehenen Prüf-Befehle verbergen den gespeicherten API-Schlüssel und zeigen API-Basis, Standard-Workspace und Synchronisierungseinstellungen für spätere Aktionen.

## Schritte

```bash
dosya config path
dosya config get
dosya config get --json
```

`config path` gibt `~/.dosya/config.json` aus. Mit `XDG_CONFIG_HOME` wird daraus `$XDG_CONFIG_HOME/dosya/config.json`. `config get` zeigt diese unterstützten Werte:

- `api_base`: Server für REST-Anfragen.
- `default_workspace`: Workspace für Befehle ohne ausdrücklichen Kontext.
- `sync_delta`: `true` aktiviert optionale blockweise Delta-Uploads geeigneter Synchronisierungsänderungen.
- `sync_parallel`: parallele Synchronisierungsübertragungen, standardmäßig 8, höchstens 16.

Die Ausgabe ohne Schlüsselname und die JSON-Ausgabe geben das Token nicht aus. Bei gespeichertem API-Schlüssel erscheint `api_key: "<redacted>"`. Ein unbekannter Name meldet `Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel`.

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="CLI-Konfiguration prüfen: Dateipfad, verdeckte Werte, vorrangige Umgebungsvariablen und Identität ohne Änderung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie unterstützte Werte mit CLI-Befehlen. Berücksichtigen Sie danach Umgebungsvariablen und Befehlsargumente, bevor Sie den wirksamen Kontext testen. <a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wirksamen Endpunkt und Zugangsdaten bestimmen

Die Standard-API-Basis ist `https://api.dosya.dev`. Für den wirksamen Endpunkt gilt:

1. `DOSYA_API_BASE` in der Prozessumgebung.
2. Gespeicherter Wert `api_base`.
3. Eingebauter Produktionsstandard.

Für Zugangsdaten gilt eine andere Reihenfolge:

1. `--key` oder `-k` im Befehl.
2. `DOSYA_API_KEY` in der Umgebung.
3. `api_key` in der Konfigurationsdatei.

Prüfen Sie, ob die Shell gespeicherte Werte übersteuert, ohne deren Inhalt auszugeben:

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

Mit `dosya whoami` sehen Sie, welches Konto über die wirksamen Zugangsdaten am aktiven Endpunkt angemeldet ist. Eine gespeicherte Anmeldung beweist nicht, dass eine spätere Shell mit anderem Heimatordner oder `XDG_CONFIG_HOME` dieselbe Datei liest.

## Workspace-Auflösung prüfen

```bash
dosya config get default_workspace
dosya ls
```

Für Pfadangaben gilt folgende Reihenfolge: `ws_ID:path` hat Vorrang vor `--workspace`, danach folgt `default_workspace`. Der Standard gilt nur für künftige CLI-Befehle, nicht für den aktiven Browser-Workspace. Bei einer unerwarteten Liste vergleichen Sie `workspace_id` aus `dosya ls --json` mit der ID aus `dosya workspace list`.

## Nur unterstützte Werte ändern

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set` erfordert eine bestehende Konfiguration. Andernfalls erscheint `Not authenticated. Run: dosya auth login`. Werte werden als Zeichenfolgen gespeichert. Führen Sie nach Kontextänderungen `config get KEY` und einen harmlosen Befehl aus. Nutzen Sie in Bereitstellungsskripten ein ausdrückliches `--workspace`, wenn das Ziel trotz geändertem Rechnerstandard gleich bleiben muss.

Ändern Sie `api_key` nicht über `config set`. Dieser Eintrag ist bewusst ausgeschlossen. Nutzen Sie `dosya auth login` zum Speichern einer Anmeldung oder `DOSYA_API_KEY` zur Übergabe eines Geheimnisses.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="CLI-Übersicht zum Abgleich von Installation und Befehlsreferenz nach Prüfung der lokalen Konfiguration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie das Verhalten der installierten CLI mit der aktuellen Übersicht, wenn die lokale Konfiguration einen veralteten Endpunkt oder Befehl zu nutzen scheint. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Konfigurationsdatei vertraulich halten

Die Datei enthält den API-Schlüssel im Klartext. Unter Unix erstellt die Anmeldung sie mit Modus `0600` in einem Ordner mit `0700`. Wenn eine Sicherung, Kopie oder Archivierung die Dateirechte zu weit fasst, nennt eine CLI-Warnung den Pfad und die empfohlene Korrektur `chmod 600`. Unter Windows gibt es diese Modusprüfung nicht.

Hängen Sie die Rohdatei nicht an Support-Anfragen an. Nutzen Sie eher `dosya config get --json`, `dosya whoami --json`, den Befehl ohne API-Schlüssel, Exit-Code und bereinigte Fehlermeldungen. Debug-Protokolle dürfen weder `DOSYA_API_KEY` noch einen echten Wert für `--key` enthalten.

## Abweichungen klären

**`config get` meldet fehlende Konfiguration.** Prüfen Sie Heimatordner und `XDG_CONFIG_HOME`, dann führen Sie `dosya auth login` für diese Umgebung aus.

**`api_base` zeigt Produktion, Anfragen erreichen einen anderen Server.** Prüfen Sie `DOSYA_API_BASE`. Es hat Vorrang vor der Datei.

**`whoami` zeigt ein anderes Konto.** Entfernen Sie einen API-Schlüssel im Befehlsargument oder prüfen Sie das geerbte `DOSYA_API_KEY`.

**Das richtige Konto listet den falschen Workspace.** Prüfen Sie Pfadpräfix `ws_ID:` und `--workspace`, bevor Sie den Standard ändern.

**Nach Änderung von `api_base` funktioniert die Anmeldung nicht.** API-Schlüssel gehören zum ausstellenden Dienst. Stellen Sie `https://api.dosya.dev` wieder her, sofern eine vertrauenswürdige dosya-Umgebung keinen anderen Endpunkt vorgibt.

## Erwartetes Ergebnis

Der Konfigurationspfad ist bekannt und der API-Schlüssel bleibt verdeckt. `dosya whoami` und eine reine Leseabfrage bestätigen Endpunkt, Konto und Workspace. Vorrangige Umgebungsvariablen und Befehlsargumente sind vor Produktionsbefehlen bewusst gesetzt oder entfernt.

## Weitere Anleitungen

- [Ohne offengelegtes Token anmelden](/developers/cli-authenticate)
- [Workspace wählen und prüfen](/developers/cli-workspace)
- [Mit der CLI hoch- und herunterladen](/developers/cli-transfer)
