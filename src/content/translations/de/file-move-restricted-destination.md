---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "de",
  "revision": 1,
  "title": "Zugriff vor dem Verschieben in eingeschränkte Ordner prüfen",
  "summary": "Prüfen Sie bei blockierten Dateiverschiebungen Upload-Berechtigung, Ordnerbeschränkung, Zielsichtbarkeit, Sperren, Sicherungsschutz und Namenskonflikte.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts und apps/web/src/pages/files.tsx geprüft. Produktive Berechtigungen wurden nicht verändert.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "Datei verschieben eingeschränktes Ziel",
    "Dateien sicher verschieben und kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Ein Zielordner kann in der Auswahl erscheinen und trotzdem die letzte Berechtigungsprüfung des Servers nicht bestehen. Prüfen Sie die genaue Ursache, bevor Sie umfassenderen Workspace-Zugriff anfordern.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Vier Schritte: Zielauswahl öffnen, Rollen- und Zugriffsregeln prüfen, Verschieben in ein erlaubtes Ziel versuchen und die Liste neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Darstellung zeigt die Berechtigungsprüfung vor dem Verschieben in einen eingeschränkten Zielbereich. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Nötige Berechtigung.** Zum Verschieben von Dateien benötigen Sie `upload_files`. Ohne diese Berechtigung blendet das Web **Verschieben …** normalerweise aus. Eine direkte Anfrage kann `You don't have permission to move files` melden.

## Schritte

1. Prüfen Sie, dass die Quelle sichtbar und entsperrt ist. Eine eigene Dateisperre meldet `This file is locked and cannot be moved`, eine übergeordnete Ordnersperre `This file is inside a locked folder. Unlock the folder to move it.`
2. Öffnen Sie **Verschieben …** und wählen Sie ein Ziel im selben Workspace. Sichtbarkeit in der Auswahl ist keine endgültige Berechtigung.
3. Bei Ordnerbeschränkung müssen Quelle und Ziel im zugewiesenen Unterbaum liegen. Die API kann `This file is outside the folder you're confined to` oder `You cannot move a file outside the folder you're confined to` melden.
4. Prüfen Sie, ob das Ziel noch existiert, sichtbar und entsperrt ist. Genaue API-Antworten sind unter anderem `Target folder not found` und `Target folder is locked`.
5. Prüfen Sie das Ziel auf gleiche Dateinamen. Ein Konflikt meldet `A file with this name already exists in the target folder`. dosya überschreibt nicht.
6. Versuchen Sie, die Datei in ein erlaubtes Ziel zu verschieben. Prüfen Sie danach dieselbe Datei-ID dort und ihr Verschwinden aus dem Quellordner.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Englische Zielauswahl Move to folder mit Root, Projects, Brand assets, Client contracts, Cancel und Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt mögliche Zielordner. Die API prüft nach der Auswahl weiter Ordnerbeschränkung, Sichtbarkeit und Sperren. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Geschützte Sicherungsordner.** Eine aktive WordPress-Sicherung darf während ihres Schutzes weder Quelle noch Ziel einer Verschiebung sein. Nutzen Sie einen normalen Workspace-Ordner oder den vorgesehenen Lebenszyklus der Sicherung, statt den Schutz zu umgehen.

**Was Ablehnung ändert.** Eine abgelehnte Verschiebung lässt Ordnerreferenz, Bytes, Versionen und Speicherzuweisung unverändert. Das Web meldet **Verschieben nicht möglich. — Die Datei ließ sich nicht verschieben.** Prüfen Sie daher Rolle, Ordnerbeschränkung, Sperren, Ziel und Namenskonflikte auch ohne genaue API-Meldung.

**Support einschalten.** Nennen Sie Datei-ID, Quellordner-ID, gewünschte Ziel-ID, aktiven Workspace und möglichst die genaue API-Antwort. Geben Sie keine Sperrzugangsdaten oder geheimen Wiederherstellungsdaten weiter.

## Erwartetes Ergebnis

Die Datei steht mit ihrer bisherigen ID im erlaubten Ziel. Der alte Ordner listet sie nicht mehr. Eine abgelehnte Anfrage erzeugt keine Teilkopie und belässt die Datei im ursprünglichen Pfad.

## Weitere Anleitungen

- [Verschiebeberechtigungen und Dateipfade prüfen](/files/move-and-rename)
- [Nur für ein zweites Objekt Kopieren nutzen](/files/copy-file)
