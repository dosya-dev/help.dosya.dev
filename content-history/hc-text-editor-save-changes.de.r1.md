---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "de",
  "revision": 1,
  "title": "Änderungen einer Textdatei speichern",
  "summary": "Speichern Sie Text aus dem Browser als neue Version. Lernen Sie die Unterschiede zwischen Speichern im Vollseiteneditor und Version speichern in der Überlagerung kennen. Prüfen Sie danach den aktuellen Inhalt.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts und apps/api/src/pages/api/upload/init.ts am 2026-10-14 geprüft. Produktivbetrieb nicht abgefragt; Fassung wartet auf Veröffentlichung. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "Texteditor-Änderungen speichern",
    "Textbearbeitung im Browser",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Die Texteditoren laden das gesamte bearbeitete Dokument als neue Version derselben Datei hoch. Klartext und Markdown aus **Dateien** nutzen **Speichern** im Vollseiteneditor, der nach erfolgreichem Speichern offen bleibt. Andere erkannte Textdateien nutzen **Version speichern** in der Vorschauüberlagerung, die danach schließt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Vier Schritte im App-Design: Textänderung prüfen, Save version wählen, Saving abwarten und neueste Version erneut öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt Save version in der Vorschauüberlagerung. Der Vollseiteneditor für Klartext/Markdown nutzt **Speichern** und bleibt nach Erfolg offen. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Nötiger Zugriff.** Sie brauchen Workspace-Mitgliedschaft, Zugriff auf Dateien, `upload_files`, ein beschreibbares Ziel und genügend Tarif-/Workspace-Speicher. Regeln für Upload-Endungen, Dateigröße, Mitgliedskontingent, Parallelität, Ausblendungen und gesperrte Sicherungen gelten weiterhin.

## Schritte

1. Öffnen Sie eine unterstützte Datei mit **Bearbeiten** und ändern Sie möglichst wenig. Der Zeilenumbruch formatiert die Datei nicht um.
2. Lesen Sie die umgebenden Zeilen erneut. dosya sendet das gesamte Dokument, keinen Patch. Auch versehentliche Löschungen an anderen Stellen werden mitgesendet.
3. Wählen Sie **Speichern** im Vollseiteneditor oder **Version speichern** in der Überlagerung. Während der Anfrage ist die Aktion deaktiviert und zeigt **Wird gespeichert…**. Meldet der Vollseiteneditor zuerst eine Dateiänderung, prüfen Sie den Konflikt. Brechen Sie zum Zusammenführen ab, speichern Sie eine Kopie oder überschreiben Sie erst nach bewusster Prüfung.
4. Lassen Sie den Tab bis zum Abschluss offen. Entwürfe im Vollseiteneditor können bei verfügbarem Browserspeicher zur Wiederherstellung dienen, speichern aber nicht in der Cloud. Die Überlagerung hält ungespeicherten Text nur im Arbeitsspeicher.
5. Nach erfolgreichem Speichern meldet der Vollseiteneditor **Als neue Version gespeichert** und bleibt mit aktualisiertem Speicherstatus offen. Die Überlagerung meldet **Gespeichert — Datei als neue Version gespeichert.**, schließt und aktualisiert die Vorschau.
6. Prüfen Sie die Textänderung und die neueste **Versionen**-Zeile. Im Vollseiteneditor öffnen Sie **Versionsverlauf**; die Überlagerung kehrt zur Vorschau zurück. Sichern Sie bei Fehlern den Text vor einem erneuten Versuch lokal. Prüfen Sie nach ungewisser Netzantwort den aktuellen Inhalt.

**Fehlermeldungen.** Der Vollseiteneditor meldet **Datei ließ sich nicht speichern.** mit Details, die Überlagerung **Speichern nicht möglich**. Bei Initialisierung oder Übertragung können Servermeldungen, `Could not start upload` oder `Failed to save` erscheinen. Bewahren Sie den Entwurf auf und beheben Sie die Ursache. War der Server erfolgreich, ging aber die Antwort verloren, bedeutet eine Fehlermeldung nicht, dass keine neue Version angelegt wurde.

## Erwartetes Ergebnis

Nach bestätigtem Speichern bleiben Datei-ID und Name erhalten; der bearbeitete Text ist nun aktuell. Frühere Versionen unterliegen weiterhin Aufbewahrung und Versionsgrenzen. Die Konfliktaktion **Als Kopie speichern** im Vollseiteneditor erzeugt dagegen eine Datei mit eigenem Namen. Prüfen Sie nach Fehlermeldungen den aktuellen Inhalt, bevor Sie annehmen, dass nichts geschrieben wurde.

## Weitere Anleitungen

- [Bearbeitbare Textdateien erkennen](/files/edit-text)
- [Versionsverlauf öffnen und prüfen](/files/version-history)

