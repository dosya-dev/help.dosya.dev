---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "de",
  "revision": 2,
  "title": "Einen Ordner mit der dosya-CLI hochladen",
  "summary": "Laden Sie einen Ordner per Befehlszeile hoch. Nutzen Sie Workspace- und Ordnerflags, rekursive Pfade, Fortschrittsausgabe, Teilfehlerberichte, fortsetzbare Übertragungen und erneute Läufe, die bereits hochgeladene Dateien überspringen.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/cli/src/commands/upload.ts, apps/cli/src/compare.ts, apps/cli/src/multipart.ts und apps/cli/tests/unit/backup-ready-2026-12-11.test.ts für CLI 1.2.0 geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI-Ordner hochladen",
    "Ordner per Befehlszeile hochladen",
    "Rekursiv hochladen",
    "Multipart-Upload",
    "Upload fortsetzen",
    "Workspace-ID",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d4256f88c6d947aae5e9a04fced2d20ea8b35d815332e82a454576c7ce4bbaa"
}
---
Laden Sie einen Ordner per Befehlszeile mit `dosya upload ./sample-source --recursive --workspace ws_example` hoch. Ersetzen Sie die Workspace-Platzhalter-ID durch Ihre tatsächliche ID. Standardmäßig erstellt oder nutzt dosya den Zielordner `sample-source` und erhält darin die Dateipfade. Mit `--contents` landet dessen Inhalt direkt im gewählten Ziel.

<figure class="help-screenshot"><a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp" alt="Ordner per CLI hochladen: rekursiven Befehl ausführen und Übertragungsübersicht aufbewahren. Das Ziel enthält die erwartete Ordnerstruktur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ordner per CLI hochladen: rekursiven Befehl ausführen und Übertragungsübersicht aufbewahren. Das Ziel enthält die erwartete Ordnerstruktur. <a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Das Bild ist eine Illustration. Die folgenden Flags und Grenzen wurden anhand des aktuellen Befehlsparsers und der Übertragung geprüft.

## Anmelden und Ziel wählen

Installieren Sie die CLI und prüfen Sie `dosya upload --help`. Wählen Sie unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) **API-Schlüssel erstellen**, für Auflisten und Hochladen **Vollzugriff**. Erlauben Sie **REST API** in den Protokolleinschränkungen und binden Sie bei Bedarf den Workspace. Speichern Sie nach **Schlüssel erstellen** den vollständigen API-Schlüssel.

```sh
dosya auth login
dosya workspace list
dosya workspace use ws_example
```

Geben Sie die Zugangsdaten bei der verdeckten Eingabe **Enter API key:** ein. Ersetzen Sie `ws_example` durch die gelieferte Workspace-ID. Der letzte Befehl speichert diesen Standard. Alternativ übergeben Sie bei jedem Upload `--workspace`. Ein gesetztes `DOSYA_API_KEY` hat Vorrang vor dem gespeicherten API-Schlüssel. Die CLI hat eine gespeicherte Konfiguration statt benannter Kontoprofile. Prüfen Sie Konto und Workspace vor der Übertragung privater Dateien.

Ihre Mitgliedschaft muss Hochladen und nötige Ordnererstellung erlauben. Reine Upload-Zugangsdaten können nicht auflisten oder prüfen, reine Lesezugangsdaten nicht hochladen. Workspace-Regeln, API-Schlüssellimits, Speicherkontingent und Ordnergrenzen gelten auch bei Vollzugriff. Für einen bestehenden Ordner ermitteln Sie die ID mit `dosya ls --workspace ws_example` und übergeben `--folder fld_example`. Er muss im gewählten Workspace und Ihrem erlaubten Bereich liegen.

## Lokalen Baum vor dem Upload prüfen

- Unterordner werden rekursiv durchsucht. Verborgene reguläre Dateien, auch `.env` und Punktdateien, werden mitgenommen. Dieser Befehl hat weder Ignorierdatei noch Ausschlussflag. Stellen Sie einen eigenen Quellordner zusammen, wenn Geheimnisse oder ungewollte Dateien enthalten sind.
- Symlinks, Sockets und Gerätedateien im Baum werden übersprungen. Normale Ausgabe meldet **Skipping … non-regular file(s)**. Der oberste Quellpfad wird per normalem Dateisystem-stat aufgelöst. Nutzen Sie dort keinen Symlink, wenn Sie dessen Ziel vermeiden wollen.
- Nur von angenommenen Dateien benötigte Ordner entstehen. Leere Unterordner werden nicht kopiert. Ohne reguläre Dateien kommt **Directory is empty.**
- Aktive gleichnamige Dateien im Zielordner erhalten neue Versionen statt separater Dateien. Ein API-Schlüssel mit **Nur Upload** lehnt solche Dateien stattdessen ab. Ohne `--skip-existing` erzeugt ein erneuter Lauf auch für unveränderte Dateien Versionen. Dateien, die nur in dosya liegen, werden nie gelöscht.

Ändern Sie Quelldateien bis zum Ende von Übertragung und Prüfung nicht. Enthält das Ziel Arbeitskopien, wählen Sie zuerst einen neuen Testordner.

## Schritte: Ordner hochladen

```sh
dosya upload ./sample-source --recursive --workspace ws_example --parallel 3
```

Für die Ablage unter einem vorhandenen entfernten Ordner:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --folder fld_example
```

Um die zusätzliche Ebene `sample-source` auszulassen:

```sh
dosya upload ./sample-source --recursive --contents --workspace ws_example --folder fld_example
```

Setzen Sie lokale Pfade mit Leerzeichen in Anführungszeichen. `--recursive` heißt kurz `-r`, `--workspace` kurz `-w`. Datei-Parallelität ist standardmäßig **3**, höchstens **16**. `--parallel` oder `-c` setzt sie. Niedrigere Workspace-Sitzungslimits senken sie beim Ordnerupload. Bei einer Multipart-Einzeldatei steuert das Flag stattdessen parallele Teile.

Reguläre Dateien bis **5 MiB** werden in Anfragen mit höchstens **200 Dateien** und **48 MiB** Dateidaten gebündelt. Bis zu **4** Gruppen laufen parallel, weiter begrenzt durch Ihre Parallelitätswahl. Ist eine Gruppe nicht nutzbar, folgen Einzeluploads. Dateien über **50 MiB** nutzen fortsetzbare Uploads mit **10 MiB** großen Teilen. Der letzte kann kleiner sein. Das sind Übertragungsschwellen, keine Zusage beliebiger Dateigrößen. Endungsregeln, Maximalgröße, Mitgliedskontingent und freier Speicher können weiter ablehnen.

Die CLI liest Workspace-Regeln vor der Ordnererstellung. Normale Ausgabe nennt bis zu **10** abgelehnte Pfade und fährt mit erlaubten Dateien fort. Übersprungene Regelverstöße beweisen keinen vollständigen Upload. Mit `--json` führen abgelehnte Dateien vor der Ordnererstellung zu `files_rejected` und Exit **2**. Passt die Kontingentschätzung nicht, warnt der Client. Der Server entscheidet je Datei, manche können scheitern.

## Ergebnis lesen und entfernten Baum prüfen

Normale Ausgabe meldet zuerst Dateizahl und Gesamtgröße. Interaktiver Fortschritt nutzt stderr. Danach kommt **Done. N uploaded, M failed.** Für Datei-IDs und Einzelergebnisse in Skripten nutzen Sie JSON:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --json > upload-result.json
```

Das Ordnerergebnis enthält `uploaded`, `failed`, `failures` und `files`. Erfolgreiche Einträge nennen Datei-ID, Name, Größe und Version. Prüfen Sie JSON und Exit-Code. Übertragungs- oder Ordnererstellungsfehler enden mit **1**, auch bei Teilerfolg. Allgemeine Kategorien sind **2** Nutzung, **3** Anmeldung, **4** Netzwerk, **5** verboten und **75** Wartung. Erfolg ist **0**.

Öffnen Sie **Dateien** im selben Workspace und prüfen Sie oberste und verschachtelte Ordner. Vergleichen Sie Namen, Größen und Sollanzahl mit dem lokalen Baum. Laden Sie eine repräsentative Datei herunter und öffnen Sie sie. Prüfen Sie alle übersprungenen Pfade und Warnungen. Bei einer Ordnererstellungswarnung können Nachfahren in einem verbliebenen Elternordner landen. Eine Erfolgszahl allein belegt keine richtige Struktur.

## Unterbrechungen, Fortsetzen und sichere Wiederholungen

Ctrl+C meldet **Interrupted.** und Exit **130**. Fertige Dateien und erstellte Ordner bleiben im Cloud-Speicher. Eine Unterbrechung rollt keine Transaktion zurück und entfernt sie nicht.

Bei Multipart-Dateien schreibt der Client vor den Bytes `<local-file>.dosya-upload` und entfernt sie nach Abschluss. Derselbe Dateiupload kann gespeicherte Teile nutzen, wenn Bytegröße und Änderungszeit gleich sind und Fortsetzungs-URLs zum eingestellten API-Host gehören. Behalten Sie die Fortsetzungsdatei unverändert für einen neuen Versuch. Einzelstream-Uploads wiederholen vorübergehende Fehler bis zu **3** Mal nach **1, 3 und 8 Sekunden**. 4xx-Ablehnungen werden nicht als vorübergehend wiederholt.

Nach einem unterbrochenen Ordnerupload oder für einen Ordner, den Sie jede Nacht erneut hochladen, wiederholen Sie denselben Befehl mit `--skip-existing`:

```sh
dosya upload ./sample-source --recursive --skip-existing --workspace ws_example
```

Bevor etwas gesendet wird, liest die CLI den Inhalt des Ziels und vergleicht jede lokale Datei mit der Datei am selben Pfad nach Größe und SHA-256. Übereinstimmende Dateien werden übersprungen, geänderte als neue Version hochgeladen und neue Dateien wie gewohnt übertragen. Die normale Ausgabe meldet vor der Übertragung **N file(s) already on dosya, skipped**. Mit `--json` kommen `skipped` und `skipped_files` hinzu. Eine Datei, für die dosya noch keinen Hash berechnet hat, wird nur nach Größe verglichen. Die Ausgabe nennt, wie viele das waren. Die Option braucht einen API-Schlüssel, der Dateien auflisten kann. Nur lesbar kann nicht hochladen und Nur Upload kann nicht auflisten, nutzen Sie also Sicherung oder Vollzugriff. Lässt sich die Liste nicht lesen, wird nichts hochgeladen. Ohne die Option sendet ein erneuter Lauf jede Datei noch einmal, und jede wird zu einer neuen Version ihrer selbst.

Der rekursive Scan lädt `.dosya-upload`-Fortsetzungsdateien nie hoch. Ist eine alte Sitzung unbrauchbar, entfernen Sie nur deren Fortsetzungsdatei beim bewussten Neustart. Gespeicherte Cloud-Dateien bleiben davon unberührt.

## Genaue Ablehnung beheben

| Ausgabe | Nächster Schritt |
| --- | --- |
| `Use --recursive to upload a directory.` | Quellbaum prüfen, dann `--recursive` ergänzen. |
| `Workspace ID required.` | `--workspace` übergeben oder Standard mit `dosya workspace use` setzen. |
| `Every file was refused by this workspace's upload rules.` | Endungs- und Größenregeln prüfen. Unveränderte Eingabe nicht erneut senden. |
| `--version-of can only be used with a single file.` | Normal rekursiv oder eine Ersatzdatei mit ausdrücklichem Versionsziel hochladen. |
| `Warning: failed to create folder` | Nicht auf Zahlen verlassen. Dateiziele prüfen und Ordnerberechtigung oder Ziel vor Wiederholung korrigieren. |

`--version-of` gilt für eine Datei, nicht für Ordner. Damit können Sie eine bestehende Datei ausdrücklich wählen. Versionswiederherstellung hängt von der Aufbewahrung der Workspace-Historie ab. Behalten Sie den lokalen Originalordner bis zum Prüfabschluss.

## Erwartetes Ergebnis

Die angenommenen Dateien liegen mit den erwarteten relativen Pfaden unter dem Ziel oder mit --contents direkt darin. Zum vollständigen Ergebnis gehören auch übersprungene oder abgelehnte Pfade und Teilfehler. Prüfen Sie diese, bevor Sie den Ordner als vollständig ansehen.

## Weitere Anleitungen

- [Die dosya-CLI installieren](/developers/cli-install)
- [Dateiversionshistorie](/files/version-history)
- [Einen Ordner mit der dosya-CLI sichern](/developers/cli-backup-folder)
