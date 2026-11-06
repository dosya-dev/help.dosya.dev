---
{
  "articleId": "hc-cli-transfer",
  "locale": "de",
  "revision": 1,
  "title": "Dateien mit der dosya-CLI hoch- und herunterladen",
  "summary": "Übertragen Sie eine Testdatei mit ausdrücklichem Workspace und getrennten Pfaden. Prüfen Sie Fortsetzen, Parallelität, Überschreiben und die heruntergeladenen Bytes.",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Flags, Pfadauflösung, Upload-Prüfung, Wiederholungen, Multipart-Schwellen, Fortsetzungsdateien, Download-Segmente, URL-Erneuerung, Überschreibabfragen, ETag-Prüfung, JSON und Exit-Verhalten geprüft: apps/cli/src/commands/upload.ts; apps/cli/src/batch-upload.ts; apps/cli/src/multipart.ts; apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/tests/integration/upload.test.ts; apps/cli/tests/integration/download.test.ts; apps/cli/tests/unit/multipart.test.ts; apps/cli/README.md. Nur lokale Repository-Belege, keine Produktionsanfrage. Einheitenkorrektur am 2026-10-22 lokal anhand von apps/api/src/pages/api/upload/init.ts und apps/api/src/lib/upload/body-pipeline.ts geprüft: Multipart-Schwelle ist 50 × 1024 × 1024 Bytes, daher steht im Text MiB. Keine Produktionsanfrage.",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "dosya-CLI hochladen",
    "dosya-CLI herunterladen",
    "Datei-Upload fortsetzen",
    "Dateiübertragung per Befehlszeile",
    "Dateien hochladen"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
Beginnen Sie mit einer nicht vertraulichen Datei, einem ausdrücklich gewählten Workspace und getrennten lokalen Quell- und Downloadpfaden. Ein Upload speichert Inhalte in dosya. Ein Download mit `--force` kann eine lokale Datei ersetzen. Prüfen Sie Hin- und Rückübertragung, bevor Sie den Befehl automatisieren.

## Schritte

Wählen Sie einen Workspace und bei Bedarf eine Zielordner-ID:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

Ohne `--folder` wird in den Workspace-Stammordner hochgeladen. Fehlen `--workspace` und gespeicherter Standard, stoppt der Befehl mit `Workspace ID required. Use -w <id> or set default: dosya workspace use <id>`. Ein fehlender lokaler Pfad meldet `File not found: …`. Ordner ohne `--recursive` werden abgelehnt, statt unerwartet flach übertragen zu werden.

Wenn der Endpunkt erreichbar ist, liest die CLI vor der Übertragung aktuelle Workspace-Upload-Regeln. Gesperrte Endungen und zu große Dateien werden lokal nach der Serverregel abgelehnt. Übersteigt die Gesamtgröße den freien Speicher, folgt eine Warnung. Über das Kontingent entscheidet abschließend der Server. Rolle und API-Schlüssel müssen Uploads erlauben.

Dateien über **50 MiB** nutzen Multipart-Uploads. Einzelne Teile werden wiederholt. Eine Fortsetzungsdatei `<filename>.dosya-upload` speichert die Sitzung. Führen Sie nach Unterbrechung denselben Befehl erneut aus. Die Datei wird nur bei gleicher Größe und Änderungszeit genutzt und nach Erfolg entfernt. Kleinere Dateien nutzen eine gestreamte Anfrage. Wiederholbare Fehler werden nach 1, 3 und 8 Sekunden erneut versucht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="CLI-Dateitest mit ausdrücklichem Workspace, Upload-Ergebnis, getrenntem Downloadpfad und Größen- oder Integritätsvergleich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Behalten Sie das Original. Laden Sie es einmal hoch und unter neuem Namen herunter. Vergleichen Sie das Ergebnis, bevor Sie den Befehl in größerem Umfang nutzen. <a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## ID der hochgeladenen Datei erfassen

Nutzen Sie in Skripten JSON statt Auswertung des Fortschrittstexts:

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

Die Einzeldateiantwort enthält `file.id` und `file.name`. Behalten Sie `upload-result.json` nur, wenn Sie die Metadaten brauchen. Der API-Schlüssel steht nicht darin. Für einen bewussten Ersatz als neue Version nutzen Sie `--version-of` mit bestehender Datei-ID oder Pfad:

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

Ein Versionsupload ändert die aktuelle gespeicherte Version. Behalten Sie die lokale Quelle, bis die neue Version in dosya erscheint. Nutzen Sie `--version-of` nicht für eine separate Datei.

## Unter neuem lokalen Pfad herunterladen

Adressieren Sie die Datei über die gelieferte ID oder einen Workspace-relativen Pfad:

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

Nennt `--output` einen Ordner, wird darin der Serverdateiname genutzt. Ohne Ausgabeflag gilt der aktuelle Ordner. Vorhandene Ziele lösen am interaktiven Terminal eine Überschreibabfrage aus. JSON- oder nicht interaktive Aufrufe stoppen mit `already exists. Use --force to overwrite.` `--force` ersetzt diesen lokalen Pfad ohne weitere Bestätigung.

Downloads nutzen für kleine Dateien eine Verbindung, für größere standardmäßig bis zu **8 parallele Verbindungen**. `--connections` erlaubt 1–16. Unterbrochene segmentierte Downloads speichern die Fortsetzungsdatei `<output>.dosya-download`. Führen Sie denselben Befehl für dieselbe Datei und denselben Pfad erneut aus, um mit gespeicherten Bereichen fortzufahren. Ungültige temporäre URLs werden bis zu dreimal erneuert.

Nach der Übertragung prüft die CLI gespeicherte Inhalte gegen einen erkannten Ursprungs-ETag: normale MD5 oder dosyas zusammengesetzte Multipart-Form. Unbekannte ETag-Formate werden übersprungen, nicht erraten. `--no-verify` schaltet die Integritätsprüfung aus und sollte nur bei geklärten Kompatibilitätsfehlern genutzt werden. Größe allein erkennt nicht jede Beschädigung.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Einrichtungsseite, getrennt von Terminalbefehlen und API-Schlüssel der dosya-CLI." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Die CLI nutzt einen eigenen API-Schlüssel mit REST-Zugriff. Zapier-Einladung und -Einrichtung steuern keine Terminalübertragungen. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ordner und mehrere Dateien übertragen

Laden Sie einen Ordner mit `--recursive` hoch. dosya erstellt standardmäßig einen obersten Ordner mit dem lokalen Ordnernamen. Mit `--contents` wird nur dessen Inhalt direkt ins gewählte Ziel übertragen:

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

Upload-Parallelität ist standardmäßig 3, höchstens 16. Ein niedrigeres Workspace-Limit senkt sie weiter. Für entfernte Ordner nutzen Sie die eigene rekursive Downloadanleitung. Mehrere bestimmte Dateien in einem Archiv erhalten Sie mit `dosya download --zip FILE... -o bundle.zip`.

## Erwartetes Ergebnis

Der Upload liefert eine konkrete Datei-ID im gewählten Workspace und Ordner. Der Download dieser ID unter neuem Pfad vermeidet unklare Überschreibungen. `cmp` oder die CLI-Integritätsprüfung bestätigt, dass die Bytes der Quelle entsprechen.

## Weitere Anleitungen

- [Den richtigen CLI-Workspace wählen](/developers/cli-workspace)
- [Einen ganzen Ordnerbaum herunterladen](/developers/cli-download-folder)
- [Dateien in der Web-App hochladen](/uploading/files-and-folders)
