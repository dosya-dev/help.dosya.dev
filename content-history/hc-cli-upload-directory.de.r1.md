---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "de",
  "revision": 1,
  "title": "Einen Ordner mit der dosya-CLI hochladen",
  "summary": "Laden Sie einen Ordner per Befehlszeile hoch. Nutzen Sie Workspace- und Ordnerflags, rekursive Pfade, Fortschrittsausgabe, Teilfehlerberichte und fortsetzbare Übertragungen.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft: apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/ls.ts; apps/cli/src/commands/upload.ts; apps/cli/src/batch-upload.ts; apps/cli/src/multipart.ts; apps/cli/src/output.ts; apps/cli/tests/unit/upload-folder-paths.test.ts; apps/cli/tests/unit/upload-parallel.test.ts; apps/cli/tests/unit/batch-upload.test.ts; apps/cli/tests/unit/multipart.test.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/pages/api/upload/batch.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/versioned-write.ts. Beispiele mit Parser und Hilfe lokal ohne Netzwerk geprüft. Illustration beibehalten, Marketingübersicht entfernt, da sie die Übertragung nicht zeigt. Lokale Repository-Prüfung. Befehle ohne Produktionszugangsdaten geprüft.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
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
  "sourceRevision": 5,
  "sourceHash": "723db20779dce9ba9e75c87fee766fc9c9f6245aed90564f271397eff50eedf3"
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
- Aktive gleichnamige Dateien im Zielordner erhalten neue Versionen statt separater Dateien. Das ist ein Upload, kein inkrementeller Synchronisierungsvergleich. Erneute Ausführung kann auch für unveränderte Dateien Versionen erstellen. Nur entfernt vorhandene Dateien werden nicht gelöscht.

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

Bestimmen Sie nach unterbrochenem Ordnerupload unfertige Dateien anhand der Übersicht und Zielliste. Wiederholen Sie sie einzeln mit ihren bestehenden Ordner-IDs. Ein blinder neuer Gesamtlauf lädt auch fertige Dateien erneut hoch und kann Zusatzversionen erstellen. Der Scanner erfasst reguläre `.dosya-upload`-Fortsetzungsdateien mit. Ein rekursiver Neulauf ist daher kein gefiltertes Fortsetzen. Ist eine alte Sitzung unbrauchbar, entfernen Sie nur deren Fortsetzungsdatei beim bewussten Neustart. Gespeicherte Cloud-Dateien bleiben davon unberührt.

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
