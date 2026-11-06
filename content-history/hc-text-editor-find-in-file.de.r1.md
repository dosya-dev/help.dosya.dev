---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "de",
  "revision": 1,
  "title": "Text in einer dosya-Textdatei finden",
  "summary": "Suchen Sie im CodeMirror-Texteditor und wechseln Sie zwischen Treffern, ohne Tastaturkurzbefehle für Dateien auszulösen. Das Dokument bleibt bis zum Speichern unverändert.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts und apps/api/src/pages/api/upload/init.ts am 2026-10-14 geprüft. Produktivbetrieb nicht abgefragt; Fassung wartet auf Veröffentlichung. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "Im Texteditor nach Text suchen",
    "Textbearbeitung im Browser",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
Die Browsereditoren von dosya nutzen die CodeMirror-Suche. Aus **Dateien** öffnen `.txt`, `.md` und `.markdown` den Vollseiteneditor, andere erkannte Textdateien die Vorschauüberlagerung. Suchen ändert nur die Auswahl und den sichtbaren Ausschnitt, erzeugt aber keine Version.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Vier Schritte im App-Design: unterstützte Textdatei öffnen, Editorsuche starten, zwischen Treffern wechseln und Suche ohne Speichern schließen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Schritte zeigen den Unterschied zwischen der Editorsuche und dem Suchfeld auf der Seite Files. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor der Suche.** **Bearbeiten** erscheint nur, wenn Dateiname oder MIME-Typ als Text erkannt wird, die Datei höchstens 2 MiB groß ist und nicht den Modus `full_lock` hat.

## Schritte

1. Öffnen Sie die Textdatei unter **Dateien** und wählen Sie oben **Bearbeiten**. Warten Sie auf die Namensleiste und das bearbeitbare Dokument. Der Vollseiteneditor lädt den aktuellen Inhalt, die Überlagerung die gewählte Vorschauversion.
2. Drücken Sie unter Windows/Linux Ctrl+F, auf macOS Command+F. Der Vollseiteneditor öffnet die Suche auch aus der Markdown-Vorschau und zeigt den Quelltextbereich wieder an. Klicken Sie in der Überlagerung zuerst ins Dokument, damit CodeMirror den Fokus erhält.
3. Geben Sie ein charakteristisches Wort oder eine Wortgruppe ein. Nutzen Sie Optionen für Satzzeichen oder Groß-/Kleinschreibung nur, wenn sie angeboten werden und Sie sie benötigen.
4. Wechseln Sie mit den Aktionen im Suchbereich oder den angezeigten Tastaturkurzbefehlen zum nächsten/vorherigen Treffer. Achten Sie auf die aktive Auswahl im Dokument, nicht auf den Trefferzähler der Browser-Seitensuche.
5. Kürzen Sie bei fehlenden Treffern den Suchtext und prüfen Sie Leerzeichen, Satzzeichen und geladene Inhalte. Eine ältere **Versionen**-Zeile liefert nur der Überlagerung frühere Dateidaten; der Vollseiteneditor lädt den aktuellen Inhalt.
6. Schließen Sie nach Abschluss die Suche und bei reiner Prüfung auch den Editor. Speichern Sie gewünschte Änderungen mit **Speichern** im Vollseiteneditor oder **Version speichern** in der Überlagerung.

**Die Suchen unterscheiden.** **Dateien suchen …** durchsucht Datei- und Ordnernamen in **Dateien**. Ctrl/Command+F sucht im geladenen Dokument, wenn der Editor den Fokus hat. Außerhalb von CodeMirror kann stattdessen die Seitensuche des Browsers erscheinen.

## Erwartetes Ergebnis

Der Editor wechselt zwischen Suchtreffern; die Datei bleibt unverändert. Suchen erzeugt keine neue Version. Zum Speichern nutzen Sie **Speichern** im Vollseiteneditor oder **Version speichern** in der Überlagerung.

## Weitere Anleitungen

- [Unterstützte Texte im Browser bearbeiten](/files/edit-text)
- [Versionen vor Inhaltsänderungen prüfen](/files/version-history)

