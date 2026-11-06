---
{
  "articleId": "hc-archive-save-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen Archiveintrag in dosya speichern",
  "summary": "Speichern Sie einen geeigneten Archiveintrag als neue dosya-Datei. Wählen Sie ein erlaubtes Ziel und beachten Sie Größen-, Berechtigungs-, Kontingent- und Fehlerregeln.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts und apps/api/src/lib/ingest/register.ts geprüft. Das Produktivverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Archiveintrag speichern",
    "Archivwerkzeuge",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**In dosya speichern** entpackt einen geeigneten Eintrag im selben Workspace als normale Cloud-Datei. Er bleibt im Quellcontainer erhalten. Existiert bereits eine gleichnamige Datei, erhält der neue Eintrag einen Namenszusatz, um einen Konflikt zu vermeiden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Entpacken in die Cloud: gewählter Archiveintrag, Zielauswahl und gespeicherte dosya-Datei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie einen geprüften Eintrag und einen erlaubten Cloud-Ordner. Bestätigen Sie den von der Speicheraktion zurückgegebenen Namen. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen

Sie müssen das Quellarchiv ansehen dürfen. Zudem muss dieselbe Prüfung für Datenkopien wie bei Eintragsdownloads erfolgreich sein: Ein Nur-ansehen-Sperrmodus am Archiv oder blockierende übergeordnete Ordner verhindern das Entpacken. Die Route verlangt `download_files` nicht gesondert. Zum Speichern brauchen Sie **Dateien hochladen** im Workspace. Mitglieder mit Ordnerbeschränkung dürfen nur in ihrem zugewiesenen Teilbaum speichern, nie im Stammordner des Workspaces. Das Ziel muss existieren, sichtbar sein und Inhalte annehmen können. Vollständige Sperren und gesperrte WordPress-Sicherungsordner verhindern das Schreiben.

Der Eintrag muss STORE oder DEFLATE nutzen, darf nicht passwortgeschützt sein und darf höchstens 4 GiB groß sein. Tarif, Dateigrößenregeln Ihrer Zugangsdaten, freies Speicherkontingent, Egress-Kontingent und die Grenze für gleichzeitige Übertragungen können die wirksamen Grenzen senken.

## Schritte

1. Öffnen Sie das Archiv und suchen Sie die gewünschte Zeile. Vergleichen Sie Anzeigenamen und unkomprimierte Größe mit dem erwarteten Inhalt.
2. Wählen Sie die Datei und **In dosya speichern** in der Aktionsleiste.
3. Öffnen Sie unter **In Ordner speichern** ein erlaubtes Ziel und wählen Sie **Hier speichern**. Den Stammordner dürfen Sie nur wählen, wenn Ihre Mitgliedschaft keiner Ordnerbeschränkung unterliegt.
4. Warten Sie auf **In dosya gespeichert**. Der Detailtext nennt den tatsächlich registrierten Zielnamen mit einem möglichen Zusatz bei Namenskonflikten.
5. Öffnen Sie den Zielordner und die Vorschau des neuen Eintrags. Vergleichen Sie die zurückgegebene Größe und den Inhalt mit dem Archiveintrag, bevor Sie sich darauf verlassen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Gespeichertes Bild zum Vergleich einer entpackten dosya-Datei mit der Vorschau des gewählten Archiveintrags." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie nach dem Entpacken die Vorschau der neuen Datei. So bestätigen Sie nach der Registrierung auch ihren Inhalt. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler und Abhilfe

**You don't have upload permission in this workspace** erfordert eine Rollenänderung. **Destination folder not found** bedeutet, dass das Ziel entfernt, ausgeblendet oder unzugänglich ist. Öffnen Sie die Auswahl erneut und wählen Sie ein verfügbares Ziel. Bei einem gesperrten Ziel erscheint `folder_locked`. **This entry is larger than 4 GiB. Download the archive to extract it.** lässt sich nicht durch die Wahl eines anderen Cloud-Ordners beheben.

Der Server prüft beim Streamen die deklarierte Eintragslänge. **This entry's data does not match its declared size; the archive is malformed.** erfordert einen korrigierten Quellcontainer. **Could not write the extracted file to storage** bedeutet, dass die Registrierung nicht abgeschlossen wurde. Der Dienst versucht, das unvollständige Objekt zu entfernen. Prüfen Sie daher das Ziel, bevor Sie es erneut versuchen.

Aus Sicht der Oberfläche ist das Speichern eines Eintrags atomar: Bei Erfolg entsteht die neue Datei und `file_uploaded` wird mit Archiv-Entpackmetadaten protokolliert. Das Quellarchiv bleibt intakt. Entfernen Sie die gespeicherte Kopie später, gelten für diese separate Datei die normalen Papierkorb- und Aufbewahrungsregeln.

Für Ordner oder **Alles in dosya speichern** braucht Ihre Rolle auch **Ordner erstellen**. Die App verarbeitet höchstens 500 geeignete Dateien, erstellt einen umschließenden Ordner mit Unterordnern und speichert Einträge nacheinander. Ein Abbruch stoppt die Verarbeitung vor der nächsten Datei. Bereits erstellte Ordner und Dateien bleiben erhalten. Passwortgeschützte oder nicht unterstützte Einträge werden übersprungen. Tritt bei einem späteren Eintrag ein Fehler auf, werden frühere Erfolge nicht zurückgenommen.

## Erwartetes Ergebnis

Der Eintrag erscheint als eigenständige dosya-Datei im gewählten erlaubten Ordner mit sicherem Namen und deklarierter Größe in Byte. Das Archiv und seine Versionen bleiben unverändert.

## Weitere Anleitungen

- [Archive prüfen](/files/archive-preview)
- [Dateivorschau](/files/preview-files)
