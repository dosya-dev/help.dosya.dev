---
{
  "articleId": "hc-cli-download-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen Ordner mit der dosya-CLI herunterladen",
  "summary": "Bestimmen Sie einen entfernten Ordner und laden Sie seinen Baum in einen leeren lokalen Ordner. Prüfen Sie Teilfehler und vergleichen Sie Namen und Größen.",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Rekursive Syntax, Ordnerauflösung, Abbilder, relative Pfadgrenzen, Manifestgruppen mit 500 Dateien, temporäre Dateien, Ausgabe und Fehlerverhalten geprüft: apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/src/sync/remote.ts; apps/cli/src/sync/safe-path.ts; apps/api/src/pages/api/sync/download-manifest.ts; apps/cli/tests/unit/sync-safe-path.test.ts; apps/cli/tests/unit/sync-safe-path-symlink.test.ts; apps/cli/README.md. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "CLI-Ordner herunterladen",
    "Ordner rekursiv herunterladen",
    "Cloud-Ordner herunterladen",
    "dosya download rekursiv nutzen",
    "Ordnersicherung per CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
Nutzen Sie `dosya download --recursive`, um alle sichtbaren Dateien eines dosya-Ordners mit ihrer relativen Baumstruktur in einen lokalen Ordner zu kopieren. Beginnen Sie mit einem leeren Ziel. Der rekursive Modus schreibt jeden gelieferten Pfad ohne einzelne Rückfrage zum Überschreiben.

## Quelle und Ziel vorbereiten

Die Zugangsdaten brauchen Lesezugriff auf den Workspace. Die Workspace-Rolle muss Dateizugriff und Downloads erlauben. Ordnerbeschränkung, verborgene Inhalte und Sperren können das gelieferte Synchronisierungsabbild begrenzen.

Listen Sie zuerst den übergeordneten Ordner auf. Kopieren Sie die Ordner-ID oder prüfen Sie den genauen Pfad:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

Erstellen Sie einen neuen lokalen Zielordner und prüfen Sie, dass er leer ist:

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

Liefert der letzte Befehl eine Ausgabe, wählen Sie einen anderen Ordner. Rekursive Downloads nutzen weder die interaktive Überschreibabfrage noch die `--force`-Prüfung, segmentierte Fortsetzungsdatei oder ETag-Integritätsprüfung des Einzeldateibefehls.

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="Ordner per CLI rekursiv herunterladen: entfernten Pfad prüfen, leeres lokales Ziel verwenden und danach Baum und Größen vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bestimmen Sie zuerst den entfernten Ordner und halten Sie das lokale Ziel leer. Vergleichen Sie nach Befehlsende den fertigen Baum mit der Quelle. <a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Nutzen Sie einen Workspace-relativen Pfad:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

Alternativ nutzen Sie eine Ordner-ID oder nennen den Workspace direkt in der Referenz:

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

`ws_ID:path` hat Vorrang vor `--workspace`, `--workspace` vor dem gespeicherten Standard. Nicht auflösbare Pfade melden `No such folder: …` oder `No such file or folder: …`. Eine Datei wird im rekursiven Modus abgelehnt, da die Auflösung ausdrücklich einen Ordner erwartet.

Der Befehl liest ein entferntes Synchronisierungsabbild, bildet Pfade unterhalb des gewählten Ordners und fordert temporäre Download-URLs für höchstens **500 Datei-IDs** je Gruppe an. Jedes Objekt wird zuerst unter einem `.dosya-partial`-Pfad geschrieben und erst nach Ende der Antwort umbenannt. Serverpfade außerhalb des Ziels werden abgelehnt, auch Pfadtraversierung oder unsichere Symlink-Pfade.

Ein leerer entfernter Ordner meldet `No files to download.` und endet erfolgreich. Ordner ergeben sich aus den heruntergeladenen Dateipfaden. Ein leerer Unterordner muss daher keinen lokalen Ordner erzeugen.

## Abschlussergebnis lesen

Interaktive Ausgabe endet mit `Downloaded N file(s) to DEST/`. Bei einem Dateifehler erscheint etwa `Failed: relative/path: HTTP STATUS`. Der Befehl fährt mit den übrigen Dateien fort, fasst abgeschlossene Downloads zusammen und endet mit einem Exit-Code ungleich null.

Fordern Sie für Automatisierung strukturierte Ausgabe an:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

Das JSON enthält `ok`, `downloaded` und `failures`. Bei `ok: false` oder einem Fehlereintrag ist die lokale Kopie unvollständig. Fertige Dateien bleiben im Ziel. Entscheiden Sie zwischen einem neuen leeren Ziel und bewusstem Abgleich des Teilbaums. Ein zweiter Durchlauf ist kein atomarer Ersatz.

## Entfernte und lokale Inhalte vergleichen

Erfassen Sie lokalen Baum und Größen ohne Änderung:

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

Vergleichen Sie Anzahl, relative Namen und Bytegrößen mit dem dosya-Ordner. Für eine besonders verlässliche Sicherungsprüfung laden Sie wichtige Dateien einzeln mit `dosya download FILE -o NEW_PATH` herunter. Das nutzt die unterstützte ETag-Inhaltsprüfung. Alternativ vergleichen Sie eine bereits vertrauenswürdige Prüfsumme auf Anwendungsebene. Der rekursive Modus bestätigt HTTP-Abschluss und gemeldete Fehler. Er bildet nicht für jede gespeicherte Datei einen Hash.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit dem dokumentierten Befehl zum rekursiven Ordnerdownload." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den aktuellen CLI-Build und `dosya download --help`, wenn der installierten Version die hier gezeigten rekursiven Flags fehlen. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Häufige Fehler beheben

**`Folder required.`** Nennen Sie den entfernten Ordner nach `--recursive`, etwa `dosya download -r reports -o ./backup`.

**`No workspace for "…".`** Ergänzen Sie `ws_ID:` im Pfad, übergeben Sie `--workspace` oder setzen Sie einen Standard-Workspace.

**Pfade fehlen ohne HTTP-Fehler.** Prüfen Sie Ordnerbeschränkung des API-Schlüssels oder Mitglieds, verborgene Inhalte und die Download-Berechtigung der aktuellen Rolle.

**Eine lokale Datei war schon vorhanden.** Der rekursive Modus erwartet ein vorbereitetes Ziel und fragt nicht vor jedem Pfad nach. Wurde die frühere Kopie ersetzt, stellen Sie sie aus ihrer Sicherung wieder her. Wiederholen Sie dann in einem leeren Ordner.

**Ein Durchlauf wurde unterbrochen.** Prüfen und sichern Sie Fehlerarray oder stderr zur Diagnose. Nutzen Sie für eine saubere Prüfung ein neues Ziel. Das Fortsetzen einzelner Dateien über `.dosya-download` gilt nicht für rekursive Ordnerdownloads.

## Erwartetes Ergebnis

Der Befehl endet erfolgreich ohne Fehler. Das Ziel enthält dieselben sichtbaren Dateipfade und Bytegrößen wie der gewählte entfernte Teilbaum. Der zuvor angelegte lokale Ordner blieb bis zum Start dieses kontrollierten Downloads leer.

## Weitere Anleitungen

- [Einzelne Dateien hoch- und herunterladen](/developers/cli-transfer)
- [CLI-Workspace prüfen](/developers/cli-workspace)
- [Einen Ordner aus der Web-App herunterladen](/uploading/download-folder-archive)
