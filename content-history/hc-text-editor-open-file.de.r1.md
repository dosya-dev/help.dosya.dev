---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Textdatei im dosya-Editor öffnen",
  "summary": "Öffnen Sie unterstützte Textdateien bis 2 MiB. Lernen Sie die Unterschiede zwischen Vollseiteneditor für Klartext/Markdown und Vorschauüberlagerung kennen und erkennen Sie Ladefehler.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts und apps/api/src/pages/api/upload/init.ts am 2026-10-14 geprüft. Produktivbetrieb nicht abgefragt; Fassung wartet auf Veröffentlichung. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "Textdatei im Editor öffnen",
    "Textbearbeitung im Browser",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
Textvorschau und Bearbeitung nutzen dieselbe Texterkennung. **Bearbeiten** setzt zusätzlich voraus, dass die Datei höchstens 2 MiB groß und nicht vollständig gesperrt ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Vier Schritte im App-Design: gewünschte Textvorschauversion wählen, Bearbeitbarkeit prüfen, Edit wählen und die geladenen Dateidaten in CodeMirror prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt die Vorschauüberlagerung: Die gewählte nur lesbare Version liefert den Anfangsinhalt. Klartext und Markdown öffnen nun eine eigene Vollseite mit aktuellem Inhalt. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Erkannter Text.** dosya akzeptiert übliche Endungen für Klartext, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, Shell, Konfiguration, Untertitel und Quellcode. Dazu kommen Text-MIME-Typen und endungslose Namen wie `README`, `LICENSE`, `Dockerfile`, `Makefile` und `.env`.

## Schritte

1. Wählen Sie unter **Dateien** den Dateinamen für die Vorschau. `.txt`, `.md` und `.markdown` nutzen den Vollseiteneditor mit aktuellem Inhalt, unabhängig von der Vorschauversion. Andere erkannte Textdateien nutzen die Überlagerung. Wählen Sie **Neueste** oder bewusst eine ältere Version als Anfangsinhalt.
2. Prüfen Sie, ob Text statt einer Karte für nicht unterstützte Dateien erscheint. Die Textvorschau lehnt Dateien über 2 MiB als zu groß ab.
3. Suchen Sie oben nach **Bearbeiten**. Bei Dateien über 2 MiB oder mit eigenem Sperrmodus `full_lock` fehlt die Aktion.
4. Wählen Sie **Bearbeiten**. Der Vollseiteneditor lädt aktuelle Dateidetails und validiert die aktuellen Rohdaten erneut. Die Überlagerung lädt die gewählte Vorschauversion einschließlich früherer Dateidaten. Beide starten CodeMirror mit Zeilenumbruch.
5. Prüfen Sie den Namen. Der Vollseiteneditor bietet **Speichern**, bei Markdown zusätzlich **Nebeneinander**, **Bearbeiten** und **Vorschau**. Auf schmalen Bildschirmen erscheinen **Bearbeiten** und **Vorschau**. Die Überlagerung bietet **Version speichern** und Syntaxunterstützung für erkannte Sprachen.
6. Ladefehler im Vollseiteneditor bleiben mit **Wiederholen** sichtbar. Die Überlagerung schließt und meldet **Editor nicht verfügbar — Der Texteditor ließ sich nicht öffnen.** Prüfen Sie vor einem erneuten Versuch Zugriff und Verbindung.

**Zeichenkodierung.** Die Vorschau erkennt UTF-16-Byte-Reihenfolgemarkierungen für Little- und Big-Endian. Der Editor lädt die Antwort selbst als Browsertext. Sichern Sie vor der Bearbeitung von Dateien, deren Kodierung wichtig ist, eine separate lokale Kopie.

## Erwartetes Ergebnis

Der Vollseiteneditor öffnet aktuellen Klartext oder Markdown mit **Speichern**. Die Überlagerung öffnet die gewählte Vorschauversion mit **Version speichern**. Ladefehler erzeugen keine Version und erscheinen in der jeweiligen Fehleransicht.

## Weitere Anleitungen

- [Textbearbeitung von dosya nutzen](/files/edit-text)
- [Versionsverlauf der Datei prüfen](/files/version-history)


