---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "de",
  "revision": 1,
  "title": "CLI-Zugangsdaten übergeben, ohne sie auszugeben",
  "summary": "Übergeben Sie einen dosya-API-Schlüssel per stdin oder Umgebungsgeheimnis. Erhalten Sie private Dateirechte und widerrufen Sie gespeicherte Zugangsdaten ohne Protokollausgabe.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts, apps/cli/tests geprüft. Keine Produktionszugangsdaten erstellt oder widerrufen.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI-Geheimnis ohne Ausgabe nutzen",
    "dosya-CLI-Automatisierung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
dosya-API-Schlüssel beginnen mit `dos_`. Vermeiden Sie echte Geheimnisse als Argumente. Prozessliste und Shell-Verlauf können sie offenlegen. Bei direkter Übergabe warnt die CLI.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Vier Schritte: API-Schlüssel vertraulich laden, außerhalb von argv übergeben, temporäres Geheimnis entfernen und lokal abmelden oder serverseitig widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: API-Schlüssel vertraulich laden, außerhalb von argv übergeben, temporäres Geheimnis entfernen und lokal abmelden oder serverseitig widerrufen. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Rufen Sie den API-Schlüssel zur Laufzeit aus einem freigegebenen Geheimnisspeicher ab.
- Nutzen Sie beim Speichern ein privates `XDG_CONFIG_HOME`. Konfigurationsordner und -dateien sollten die Rechte 0700 beziehungsweise 0600 haben.
- `config get` verdeckt den API-Schlüssel. Versuchen Sie nicht, ihn darüber zurückzulesen.

## Schritte

1. Laden Sie das Geheimnis ohne Ausgabe in eine temporäre Umgebungsvariable. Schalten Sie die Befehlsverfolgung während Abruf und CLI-Aufruf aus.
2. Übergeben Sie `DOSYA_API_KEY` für einen einzelnen Befehl nur diesem Prozess. Für eine gespeicherte Anmeldung leiten Sie das Geheimnis mit `--key -` über stdin weiter.
3. Führen Sie `dosya whoami --json` aus und prüfen Sie die erwartete Identität. Erfassen Sie stdout und stderr, ohne die Umgebung auszugeben.
4. Entfernen Sie die Shell-Variable sofort nach Ende des Prozesses. Jobprotokolle, Absturzberichte und Debug-Hilfsskripte dürfen die Umgebung nicht ausgeben.
5. Melden Sie sich lokal ab, wenn nur die gespeicherten Zugangsdaten des Rechners entfernt werden sollen. Nutzen Sie `logout --revoke`, wenn auch der serverseitige API-Schlüssel ungültig werden muss.
6. Prüfen Sie den Widerruf: Bei Serverfehlern bleibt der lokale API-Schlüssel für einen neuen Versuch erhalten. Bei 401 werden bereits unbrauchbare lokale Zugangsdaten entfernt. Prüfen Sie, dass die Konfigurationsausgabe weiter verdeckt bleibt.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="CLI-Übersicht mit Installations- und Befehlsreferenzen zur vertraulichen Übergabe von Zugangsdaten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI-Übersicht mit Installations- und Befehlsreferenzen zur vertraulichen Übergabe von Zugangsdaten. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Anmeldung gelingt, ohne den API-Schlüssel in argv oder Protokollen offenzulegen. Die Speicherdatei bleibt privat. Je nach Auswahl entfernt die Abmeldung lokale Daten oder widerruft den serverseitigen API-Schlüssel.

## Fehlerbehebung

**Die CLI warnt vor einem echten API-Schlüssel als Argument.** Ersetzen Sie die offengelegten Zugangsdaten und nutzen Sie stdin oder ein Umgebungsgeheimnis.

**Widerruf meldet einen Netzwerkfehler.** Der lokale API-Schlüssel bleibt für einen erneuten Serverversuch erhalten. Halten Sie die Konfigurationsdatei vertraulich.

**Ein CI-Protokoll enthält die Umgebung.** Entfernen Sie die Ausgabeschritte und ersetzen Sie den API-Schlüssel. Die Verdeckung in `config get` bereinigt keine anderen Protokollwerkzeuge.

## Weitere Anleitungen

- [Die dosya-CLI anmelden](/developers/cli-authenticate)
- [CLI-JSON-Ausgabe nutzen](/developers/cli-json-output)
