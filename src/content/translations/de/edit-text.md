---
{
  "articleId": "hc-edit-text",
  "locale": "de",
  "revision": 1,
  "title": "Eine Textdatei im Browser bearbeiten",
  "summary": "Bearbeiten Sie unterstützte Textdateien bis 2 MiB in dosya im Browser. Speichern Sie den gesamten Inhalt als neue Version und beheben Sie Speicherfehler bei bestehender Verbindung.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts und apps/api/src/lib/upload/init-gates.ts geprüft. Produktivverhalten nicht erneut getestet. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "Textdatei bearbeiten",
    "Browsereditor",
    "Text speichern",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
Die Browseransicht bearbeitet erkannte Textdateien bis 2 MiB. Speichern lädt den gesamten Editorinhalt als neue Version derselben dosya-Datei hoch. Einzelne Tastendrücke werden nicht automatisch gespeichert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Browser-Textbearbeitung vom Öffnen einer unterstützten Datei bis zum Speichern und Prüfen ihrer neuen Version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ändern Sie gezielt Text im Vollbildeditor, speichern Sie das ganze Dokument und prüfen Sie vor Abschluss die neue Version. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterstützte Dateien und Berechtigungen

Erkannt werden übliche Endungen für Klartext, Quellcode, Konfiguration, Auszeichnung, Daten, Untertitel, Shell und Diffs. Auch endungslose Namen wie `README`, `LICENSE`, `Dockerfile`, `Makefile` und bekannte Punktdateien eignen sich; erkannte Text-MIME-Typen bieten einen weiteren Weg. Syntaxmodi gibt es für TypeScript/JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust und Go. Sonst wird Klartext genutzt.

**Bearbeiten** erscheint, wenn die Datei als Text erkannt wird, höchstens 2 MiB groß und nicht vollständig gesperrt ist. Beim Speichern gelten weiterhin die Upload-Prüfungen: Workspace-Mitgliedschaft, **Dateien hochladen**, Ordnerbeschränkung, aktives Ziel, Sperrregel, Größen-/Endungsregeln, Speicherkontingent und Übertragungsparallelität. Nur-ansehen-Dateien oder andere beschränkte Dateien lassen sich daher unter Umständen im Editor öffnen, aber nicht speichern.

## Schritte

1. Öffnen Sie die Datei unter **Dateien** im Webbrowser. Prüfen Sie den Namen im Kopfbereich, bevor Sie **Bearbeiten** wählen.
2. Bei `.txt`, `.md` und `.markdown` öffnet sich aus Dateien der CodeMirror-Vollseiteneditor mit dem aktuellen Inhalt, auch nach einer älteren Vorschau. Andere erkannte Textdateien öffnen den Editor über der Vorschau mit der gewählten Vorschauversion. Beide brechen lange Zeilen um. Der Vollseiteneditor folgt dem App-Design, die Überlagerung nutzt ein dunkles Code-Design.
3. Ändern Sie den Text. Nutzen Sie bei Bedarf den normalen Rückgängig-Befehl für ungespeicherte Eingaben.
4. Wählen Sie **Speichern** im Vollseiteneditor oder **Version speichern** in der Überlagerung. Während der Übertragung des gesamten Texts erscheint **Wird gespeichert…**. Im Vollseiteneditor speichert auch Ctrl+S oder Command+S. Meldet die Vorprüfung eine andere Version, prüfen Sie den Konflikt, bevor Sie fortfahren.
5. Nach erfolgreichem Speichern meldet der Vollseiteneditor **Als neue Version gespeichert**, aktualisiert den Speicherstatus und bleibt offen. Die Überlagerung meldet **Gespeichert — Datei als neue Version gespeichert.**, schließt und aktualisiert die Vorschau.
6. Öffnen Sie die Datei erneut und prüfen Sie die Textstelle. Vergleichen Sie bei Bedarf frühere Inhalte unter **Versionen**.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Dateivorschau mit Edit im Kopfbereich und Versionsprüfung im Informationsbereich als Beispiel für die Browserbearbeitung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Beispiel zeigt die Vorschauüberlagerung. Klartext und Markdown öffnen nun einen eigenen Vollseiteneditor. Nutzen Sie dort **Versionsverlauf** oder kehren Sie zur Versionsprüfung zu **Dateien** zurück. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Speichern und Wiederherstellung

Beim Schließen wird der aktuelle Textpuffer nicht hochgeladen. Beim Verlassen mit ungespeicherten Änderungen bietet der Vollseiteneditor **Weiter bearbeiten**/**Änderungen verwerfen**. Beim Neuladen oder Schließen des Tabs fordert er einen Browserdialog an. Ist Browserspeicher verfügbar, sichert er lokale Entwürfe. Beim späteren Öffnen können **Wiederherstellen**/**Verwerfen** erscheinen. Das ist weder automatisches Speichern in der Cloud noch eine garantierte Wiederherstellung. Die Überlagerung bietet keine eigene Warnung vor Textverlust oder lokale Entwurfswiederherstellung. Kopieren Sie wichtige ungespeicherte Texte dort vor dem Schließen an einen anderen Ort.

Vor dem Upload prüft der Vollseiteneditor, ob eine andere Version gespeichert wurde, und bietet **Abbrechen**, **Überschreiben** oder **Als Kopie speichern**. Überschreiben fügt Ihren Entwurf als neue aktuelle Version hinzu. Als Kopie speichern erstellt und öffnet eine separate Datei im selben Ordner. Die Überlagerung prüft keine Konflikte. Die Speicheranfrage sichert die geprüfte Version nicht atomar gegen weitere Änderungen ab. Stimmen Sie parallele Bearbeitungen daher auch ohne Warnung ab.

Ladefehler im Vollseiteneditor bleiben mit **Wiederholen** sichtbar. Bei Ladefehlern schließt die Überlagerung und meldet **Editor nicht verfügbar — Der Texteditor ließ sich nicht öffnen.** Prüfen Sie vor dem erneuten Öffnen Zugriff und Verbindung. Bei Speicherfehlern meldet der Vollseiteneditor **Datei ließ sich nicht speichern.**, die Überlagerung **Speichern nicht möglich**, mit Details wie **Upload ließ sich nicht starten**/**Nicht gespeichert.** Bewahren Sie den Textpuffer auf. Beheben Sie Probleme mit Berechtigung, Regeln, Kontingent, Sperre oder Netzwerk. Prüfen Sie bei ungewisser Antwort den aktuellen Inhalt, bevor Sie annehmen, dass nichts gespeichert wurde. Verwaiste Upload-Sitzungen werden durch die Bereinigung alter Sitzungen entfernt; die Speicheroberfläche garantiert nicht, dass die dadurch belegten Übertragungsplätze sofort frei werden.

Speichern überschreibt kein bestehendes Speicherobjekt, sondern registriert eine neue Version derselben Datei. Frühere Versionen lassen sich im Rahmen der Workspace-Aufbewahrung und Versionsgrenzen wiederherstellen. Eine spätere Wiederherstellung ist eine eigene Änderung. Schließen ohne Speichern erzeugt keine Version.

## Erwartetes Ergebnis

Der bearbeitete Inhalt öffnet sich unter derselben Dateiidentität. Der Versionsverlauf zeigt eine neue Version. Wird das Speichern vor dem Schreiben abgelehnt, bleibt die vorherige Version aktuell. Sichern Sie den Entwurf separat. Prüfen Sie bei ungewisser Antwort den aktuellen Inhalt.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Versionsverlauf nutzen](/files/version-history)

