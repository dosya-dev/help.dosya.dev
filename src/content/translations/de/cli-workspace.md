---
{
  "articleId": "hc-cli-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Einen Workspace für die dosya-CLI wählen und prüfen",
  "summary": "Listen Sie Workspace-IDs auf, setzen oder übersteuern Sie den CLI-Standard und prüfen Sie Pfadvorrang und Ziel vor Hochladen, Verschieben oder Löschen.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Workspace-Auflistung und -Wahl, Speicherung, Vorrang bei der Auflösung, Pfadsyntax, Listenverhalten und genaue Fehler bei fehlendem Kontext geprüft: apps/cli/src/commands/workspace.ts; apps/cli/src/commands/config-cmd.ts; apps/cli/src/commands/ls.ts; apps/cli/src/resolver.ts; apps/cli/src/config.ts; apps/cli/tests/integration/workspace.test.ts; apps/cli/tests/unit/resolver.test.ts; apps/cli/README.md. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "dosya-CLI-Workspace",
    "dosya workspace use nutzen",
    "default_workspace prüfen",
    "CLI-Workspace-ID",
    "Workspace-Pfadpräfix"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
Die meisten CLI-Pfade sind relativ zu einem Workspace. Setzen Sie einen Standard für Routinebefehle, nutzen Sie `--workspace` für eine einzelne Abweichung oder das Pfadpräfix `ws_ID:`, wenn die Referenz ihren Workspace selbst nennen muss. Prüfen Sie den Kontext vor jedem Hochladen, Verschieben, Kopieren oder Löschen.

## Schritte

Melden Sie sich zuerst an. Listen Sie dann alle für die Zugangsdaten sichtbaren Workspaces auf:

```bash
dosya workspace list
```

Die Tabelle zeigt **ID**, **NAME** und **STORAGE**. Verwenden Sie eine ID mit dem Präfix `ws_`. Anzeigenamen sind keine Workspace-IDs. Für Skripte liefert `dosya workspace list --json` die Serverantwort mit einem Array `workspaces`.

Ein gebundener API-Schlüssel zeigt nur seinen Workspace. Auch kontoweiter Zugriff zeigt nur Workspaces, in denen das erstellende Konto noch Mitglied ist. Fehlt die erwartete Zeile, prüfen Sie **Bereich** des API-Schlüssels, aktuelle Mitgliedschaft und Endpunkt, bevor Sie einen Standard setzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="CLI-Workspace wählen: IDs auflisten, Standard oder Kontext für einen Befehl setzen und das Ziel ohne Änderung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopieren Sie eine gelieferte Workspace-ID und entscheiden Sie, wie ausdrücklich der Befehl sie tragen soll. Vergleichen Sie vor Schreibzugriffen einen bekannten Ordner. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Standard setzen und prüfen

Speichern Sie die gewählte ID:

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use` schreibt `default_workspace` in die Konfiguration und meldet `Default workspace set to …`. Es ruft keine API auf und prüft nicht, ob die ID existiert. Entscheidend ist das anschließende `dosya ls`. Vergleichen Sie einen bekannten Stammordner oder eine Datei mit demselben Workspace in der Web-App.

`dosya config path` nennt die aktive Konfigurationsdatei. Normal ist `~/.dosya/config.json` oder `$XDG_CONFIG_HOME/dosya/config.json`. Erneute Anmeldung ergänzt die Anmeldedaten in dieser Datei und erhält den Standard-Workspace.

## Standard bewusst übersteuern

Für Befehle mit Pfadbezug gilt dieser Workspace-Vorrang:

1. Ausdrückliches Präfix `ws_ID:path/to/item` in der Referenz.
2. `--workspace ws_ID` oder `-w ws_ID` im Befehl.
3. Gespeichertes `default_workspace`.

Beispiele:

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

Direkte Datei-IDs wie `file_…` sind global adressierbar und benötigen zum Auflösen keinen Workspace. Direkte Ordner-IDs und Namen können bei Befehlen mit Workspace-Bedarf weiter Kontext erfordern. Fehlt er einem Pfad, meldet die Auflösung `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls` hat eine eigene Positionsform: `dosya ls ws_ID` verwendet das erste Argument vor `--workspace` und dem gespeicherten Standard. Nutzen Sie möglichst nur einen Kontextmechanismus je Befehl. So müssen Prüfende keine konkurrierenden Werte abwägen.

## Vor Schreiben oder Löschen prüfen

Lesen Sie ohne Änderung mit dem später vorgesehenen Kontext:

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

Prüfen Sie `workspace_id`, bekannte Ordnernamen und gelieferte Datei-IDs. Übergeben Sie dann denselben Wert für `--workspace` an den Schreibbefehl:

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Für Automatisierung lässt sich ausdrückliches `--workspace` oder Präfix `ws_ID:` leichter prüfen als ein veränderbarer Rechnerstandard. Ein geänderter Standard gilt für spätere Pfadbefehle. Er verschiebt keine Dateien und ändert nicht den aktiven Workspace der Web-App.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="dosya-API-Schlüsselliste zum Vergleich des Zugriffsbereichs mit dem in der CLI gewählten Workspace." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Die Workspace-Wahl in der CLI erweitert den gespeicherten API-Schlüsselbereich nicht. Prüfen Sie beides, wenn ein erwarteter Workspace fehlt oder abgelehnt wird. <a href="/screenshots/api-key-listed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unerwarteten Kontext klären

**`Workspace ID required.`** Nutzen Sie `dosya ls ws_ID`, ergänzen Sie `--workspace ws_ID` oder setzen Sie `default_workspace`.

**Ein Pfad wird im falschen Workspace aufgelöst.** Prüfen Sie zuerst Präfix `ws_ID:`, dann Befehlsflags und `dosya config get default_workspace`.

**Der Standard wurde angenommen, die Liste scheitert.** `workspace use` speichert Text lokal ohne Prüfung. Kopieren Sie die aktuelle ID aus `dosya workspace list` und setzen Sie sie erneut.

**Der Workspace wird gelistet, eine Aktion liefert aber 403.** Die Auswahl war erfolgreich. Prüfen Sie für die Aktion die Berechtigungen des API-Schlüssels, Protokollzugriff, Workspace-Rolle, Ordnerbeschränkung, Sperren und Herkunftsbedingungen.

**Zwei Workspaces haben denselben Dateipfad.** Nutzen Sie `ws_ID:path` oder eine direkte Datei-ID in wiederholbaren Skripten. Ordner- und Dateinamen allein sind keine kontoweiten Kennungen.

## Erwartetes Ergebnis

Leseabfrage und Web-App zeigen denselben Workspace mit bekannten Inhalten. Folgebefehle nennen den Workspace ausdrücklich oder erben einen geprüften Standard. Eine mehrdeutige Suche nach Anzeigenamen entfällt.

## Weitere Anleitungen

- [Die CLI anmelden](/developers/cli-authenticate)
- [CLI-Endpunkt und Konfiguration prüfen](/developers/cli-review-config)
- [Workspace in der Web-App wechseln](/account/switch-workspaces)
