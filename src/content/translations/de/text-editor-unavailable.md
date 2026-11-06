---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "de",
  "revision": 1,
  "title": "Fehler beim Öffnen einer Textdatei zur Bearbeitung beheben",
  "summary": "Fehlt Bearbeiten oder erscheint Editor nicht verfügbar? Prüfen Sie 2 MiB-Grenze, Texterkennung, Sperrmodus, Rohdatenzugriff und Upload-Regeln.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts und apps/api/src/pages/api/upload/init.ts am 2026-10-14 geprüft. Produktivbetrieb nicht abgefragt; Fassung wartet auf Veröffentlichung. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "Texteditor nicht verfügbar",
    "Textbearbeitung im Browser",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
Fehlt **Bearbeiten**, liegt das meist an Texterkennung, Größe oder Sperrmodus. Die beiden Editorwege melden Ladefehler unterschiedlich: Bei Klartext/Markdown erscheint eine eigene Fehlerseite im Vollseiteneditor, bei anderen lesbaren Textdateien **Editor nicht verfügbar** in der Vorschauüberlagerung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Vier Schritte im App-Design zur Prüfung von Texterkennung, 2 MiB-Grenze, Dateisperre und Ladefehler Editor unavailable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung unterscheidet die Voraussetzungen vor dem Öffnen von Fehlern nach der Auswahl von Edit. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die Größe unter **Details**. Textvorschau und **Bearbeiten** erlauben bis einschließlich 2 × 1024 × 1024 Bytes. Größere Dateien müssen Sie herunterladen und lokal bearbeiten.
2. Prüfen Sie Endung oder MIME-Typ. Nicht unterstützte Binärformate erhalten keinen Texteditor, auch wenn der Name lesbare Zeichen enthält.
3. Prüfen Sie den eigenen Sperrmodus der Datei: Bei `full_lock` gibt es auch nach gültiger Passwortentsperrung kein Text-**Bearbeiten**.
4. Wählen Sie **Bearbeiten** einmal, sofern die Aktion vorhanden ist. Bei `.txt`, `.md` und `.markdown` aus **Dateien** bleiben Ladefehler im Vollseiteneditor mit **Wiederholen** sichtbar. Die Überlagerung für andere Textdateien schließt mit **Editor nicht verfügbar — Der Texteditor ließ sich nicht öffnen.**, wenn Rohdatenabruf oder Initialisierung scheitern.
5. Aktualisieren Sie die Vorschau, sobald die Verbindung wieder besteht, und versuchen Sie es erneut. Scheitert auch die normale Vorschau, testen Sie **Herunterladen**: Zugriff, Ausblendungen, übergeordnete Sperren oder fehlende Dateien können den Rohdatenabruf blockieren.
6. Fehler beim Speichern nach erfolgreichem Öffnen sind ein eigener Fall. Die Meldung **Datei ließ sich nicht speichern.** im Vollseiteneditor oder **Speichern nicht möglich** in der Überlagerung kann an `upload_files`, Speicher, Endungsregeln, Parallelität, Ziel oder gesperrten Sicherungen liegen.

**Vollständige Sperre.** Entsperren gewährt Datenzugriff, ändert aber den gespeicherten `full_lock`-Modus nicht. Der Editor schließt ihn immer aus. Ändern oder entfernen Sie die vollständige Sperre nur mit entsprechender Berechtigung vor dem erneuten Öffnen. Laden Sie die Datei andernfalls herunter und bearbeiten Sie sie lokal.

**Grenzen der Fehlerdiagnose.** **Editor nicht verfügbar** fasst in der Überlagerung Abruf- und Initialisierungsfehler zusammen. Der Vollseiteneditor zeigt Ladefehler mit einer Aktion zum Wiederholen. Beide Meldungen allein bedeuten nicht, dass die Datei beschädigt ist. Es gibt keine Aktion zum Zurücksetzen eines Editor-Caches.

## Erwartetes Ergebnis

Sie öffnen die Datei in CodeMirror oder erkennen die genaue Hürde: Die Datei wird nicht als Text erkannt, ist über 2 MiB groß, hat weiterhin eine vollständige Sperre oder lässt sich wegen eines Datenzugriffs- oder vorübergehenden Editor-Ladefehlers nicht öffnen.

## Weitere Anleitungen

- [Lesbare Textdateien bearbeiten](/files/edit-text)
- [Versionsverlauf nach Speicherfehlern nutzen](/files/version-history)

