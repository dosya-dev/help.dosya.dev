---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "de",
  "revision": 1,
  "title": "Lightroom-Originale in dosya archivieren",
  "summary": "Archivieren Sie unveränderte Lightroom-Originale und XMP-Begleitdateien in gespiegelten dosya-Ordnern. Prüfen Sie Duplikate und setzen Sie große Uploads bei Bedarf fort.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft; keine Originale in Produktion hochgeladen. Angaben anhand von apps/lightroom/README.md, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua, apps/lightroom/tests/archive_test.lua, apps/lightroom/tests/upload_test.lua und apps/lightroom/tests/final_fix_test.lua geprüft. Die Abbildungen erklären den geprüften Vorgang ohne Kundendateien.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom Originale archivieren",
    "Lightroom Export und Archivierung",
    "Dateiarchiv",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
Der Exportdienst **dosya Archive (originals)** liest jede Quelldatei direkt vom Datenträger und speichert dieselben Bytes in dosya. Lightroom-Bildausgabe, Katalogbearbeitungen, Namensvorlagen, Schärfen, Wasserzeichen und Metadatenexport verändern diese Kopie nicht.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Lightroom-Originalarchiv: von den Exporteinstellungen über gespiegelte dosya-Ordner und Duplikatprüfungen bis zu den Abschlusszahlen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie den Originaldienst und prüfen Sie Ziel und Überspringregeln. Gleichen Sie anschließend jede gewählte Quelldatei mit den Abschlusszahlen ab. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Lightroom Classic ab Version 10 ist erforderlich. Das Plugin selbst ist kostenlos und nutzt den Speicher des verbundenen dosya-Tarifs.
- Verbinden Sie Ihr Konto über **File → Plug-in Manager → dosya.dev**. Die Zustimmung erfordert eine Workspace-Mitgliedschaft ohne Ordnerbeschränkung mit `upload_files`, `create_folders` und `create_share_links`. Lightroom erhält einen API-Schlüssel mit Vollzugriff, fest an diesen Workspace gebunden.
- Behalten Sie eine unabhängige Sicherung, bis Sie die archivierten Dateien geprüft haben. Lokale Originale werden nie verschoben oder gelöscht. Der Vorgang lädt Dateien hoch und ist kein Wiederherstellungstest.

Automatisierte Lua- und End-to-End-Tests mit echter API prüfen das Archivierungsmodul. Laut Projekthinweis wurde das Plugin noch nicht innerhalb von Lightroom erprobt. Beginnen Sie mit wenigen entbehrlichen Dateien und prüfen Sie die gespeicherten Bytes.

## Schritte

1. Wählen Sie die zu archivierenden Fotos und öffnen Sie in Lightroom **Export**.
2. Wählen Sie unter **Export To** den Dienst **dosya Archive (originals)**. Er nimmt Originalformat und Video an; Bildausgabe und Dateiumformungen sind ausgeblendet.
3. Setzen Sie unter **dosya archive** das Ziel **Folder in dosya**. Leer bleibt der Standard `Lightroom Originals`.
4. Lassen Sie **Include XMP sidecar files** an, wenn Katalogbearbeitungen in Begleitdateien stehen. Das unveränderte Original enthält keine nur im Katalog gespeicherten Bearbeitungen.
5. Lassen Sie für erneute Exporte **Skip files already in dosya (same name and size)** an. Originale werden bei gleichem Namen und gleicher Bytezahl übersprungen, XMP-Begleitdateien nur bei gleicher Größe und gleichem SHA-256-Inhalt.
6. Starten Sie **Export** und lassen Sie Lightroom laufen. Unter dem Zielstamm wird der Quellpfad ab dem obersten Katalogordner gespiegelt, etwa `Lightroom Originals/Photos/2026/Wedding`.
7. Lesen Sie im Abschlussdialog **dosya archive** die Meldung `Archived X files, skipped Y already in dosya, failed Z.`. Er nennt separat übersprungene virtuelle Kopien, nicht versuchte Fotos, gruppierte Fehler und **Your local files were not changed.**
8. Öffnen Sie das Ziel in dosya. Vergleichen Sie Namen und Bytegrößen mit lokalen Originalen. Virtuelle Kopien werden übersprungen, weil sie dieselbe Quelldatei wie das Original nutzen.

Die normale Obergrenze für eine einzelne Uploadanfrage ist 50 MiB. Über 1 MiB wird die Anfrage in 1-MiB-Blöcken vom Datenträger gestreamt; bis 1 MiB wird der Inhalt gepuffert. Lehnt der Server den Stream mit HTTP `411` ab, nutzt die aktuelle Lightroom-Sitzung gepufferte Einzeluploads bis 8 MiB und darüber fortsetzbares Multipart. Für Dateien über der aktiven Grenze bleiben Multipart-Sitzungen bis zu 23 Stunden ohne Aktivität erhalten. Ein neuer Versuch fragt empfangene Teile ab, sendet nur fehlende und prüft die vollständige Bytezahl.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom-Integrationsübersicht: Originalarchivierung und Veröffentlichung von Galerien sind getrennte Dienste." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den eigenen Originalexport für unveränderte Archivdateien. Der Veröffentlichungsdienst `dosya.dev` rendert Galeriekopien mit separaten Ausgabeeinstellungen. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede erfolgreiche Quelldatei steht mit Originalnamen und genauer Bytegröße im gespiegelten dosya-Pfad. Optionale Begleitdateien liegen daneben. Erneute Exporte überspringen bestätigte Duplikate. Lightroom lässt die lokalen Dateien an ihrem Platz.

## Unterbrechungen und Fehler beheben

- **Connect your dosya account in File > Plug-in Manager.** Verbinden Sie erneut, wählen Sie denselben Workspace und exportieren Sie erneut.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Verbinden Sie das Quelllaufwerk neu oder stellen Sie den Dateizugriff wieder her. Das Plugin sendet keinen leeren oder unvollständigen Ersatz.
- Ein voller Workspace stoppt den Durchlauf. Geben Sie Speicher frei oder erhöhen Sie die Zuteilung. Exportieren Sie die Auswahl erneut; fertige Dateien können nach Name und Größe übersprungen werden.
- Nach fünf Wiederholungsversuchen je Upload mit Netzwerkfehler stoppen drei betroffene Fotos in Folge den Rest: **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** Der nächste Export kann eine passende Sitzung für große Dateien fortsetzen.
- Ein verborgener Namenskonflikt meldet `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` Bitten Sie einen Workspace-Admin, die Datei zu klären. Das Archiv erfindet keinen Namenszusatz.
- Schließen von Lightroom stoppt laufende Uploads. Öffnen Sie den Katalog und wiederholen Sie **Export**. Lokale Originale bleiben unverändert, fertige Duplikate können übersprungen und fehlende Multipart-Teile fortgesetzt werden.

## Weitere Anleitungen

- [Lightroom-Veröffentlichungen einrichten](/integrations/lightroom-configure-publish-service)
- [Einen unterbrochenen Upload fortsetzen](/uploading/progress-and-states)
