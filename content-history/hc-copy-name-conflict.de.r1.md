---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "de",
  "revision": 1,
  "title": "Namenskonflikt beim Kopieren einer Datei beheben",
  "summary": "Beheben Sie Dateikopierkonflikte ohne Überschreiben des Ziels. Beachten Sie Namen mit dem Zusatz „Copy of“ und versuchen Sie es mit eindeutigem Namen oder anderem Ordner erneut.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts und apps/web/src/pages/files.tsx geprüft. Keine produktive Kopie versucht.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Kopie Namenskonflikt",
    "Dateidetails und Kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosya ersetzt beim Kopieren keine vorhandene Datei still. Die Web-Dateiseite kopiert sofort in den aktuellen Ordner. Sie öffnet keinen Konfliktdialog und fragt nicht nach einem Ziel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Vier Schritte im hellen und dunklen Design: Dateien öffnen, kopieren, Namenskonflikt prüfen und bestätigen, dass das Ziel nicht überschrieben wurde." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung im hellen und dunklen Design zeigt die Konfliktprüfung. Beide Elemente brauchen verschiedene Namen. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Automatische Namen.** Im Quellordner heißt die Kopie standardmäßig `Copy of {filename}`. Ein anderer Client oder die API nutzt beim Kopieren in einen anderen Ordner standardmäßig den ursprünglichen Namen. Existiert der Zielname bereits, meldet die API `A file with this name already exists in the target folder` mit Status 409.

## Schritte

1. Öffnen Sie unter **Dateien** den Quellordner. Prüfen Sie, ob `Copy of {filename}` schon existiert, bevor Sie im Quell-Kontextmenü **Kopieren** wählen.
2. Ohne Konflikt wählen Sie **Kopieren**. Bei Erfolg meldet das Web **Kopiert — Eine Kopie wurde diesem Ordner hinzugefügt.**
3. Bei **Kopierfehler — Die Datei ließ sich nicht kopieren.** laden Sie den Ordner neu und suchen den automatischen Namen. Die Web-Meldung zeigt den genauen API-Konflikttext nicht.
4. Sollen beide bleiben, benennen Sie das vorhandene `Copy of …`-Element um oder verschieben Sie es und versuchen Sie es erneut. Unterstützt ein Client eigene Kopienamen oder Zielordner, kann er stattdessen ein eindeutiges Ziel angeben.
5. Prüfen Sie, dass Datei-ID und Inhalt des schon vorhandenen Zielelements gleich blieben. Öffnen Sie die neue Kopie gesondert und bestätigen Sie ihre neue Identität.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Bildvorschau für Campaign overview.png mit Details zu Größe, Typ, Region, hochladender Person, Datumswerten und Herkunft." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Referenzvorschau zeigt Metadaten zum Unterscheiden einer vorhandenen Zieldatei von einer neuen Kopie. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Berechtigungen und Speicher.** Kopieren braucht `upload_files`, eine sichtbare Quelle und ein sichtbares Ziel sowie genug Workspace-Kontingent für die ganze Datei. Eine Dateisperre oder die Sperre eines übergeordneten Ordners kann die Quelle blockieren. Geschützte WordPress-Sicherungsziele lehnen neue Inhalte ab. Bei Ordnerbeschränkung müssen Quelle und Ziel innerhalb der erlaubten Grenze liegen.

**Andere Kopierfehler.** Die API kann `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, Kontingentfehler oder Fehler wegen der Dateigrößengrenze der Zugangsdaten, `Source file not found in storage` oder `Could not copy file in storage` melden. Beheben Sie die genannte Ursache. Löschen Sie nicht das vorhandene Ziel.

## Erwartetes Ergebnis

Die ursprüngliche Zieldatei bleibt bytegenau erhalten. Eine erfolgreiche Wiederholung erstellt eine eigene Kopie mit eindeutigem Namen. Sie belegt Speicher in der Größe des kopierten Objekts.

## Weitere Anleitungen

- [Vor der Konfliktlösung beide Dateien prüfen](/files/preview-files)
- [Vorhandenes Zielelement umbenennen oder verschieben](/files/organize-files)
