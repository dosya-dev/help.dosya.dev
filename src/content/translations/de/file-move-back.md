---
{
  "articleId": "hc-file-move-back",
  "locale": "de",
  "revision": 1,
  "title": "Datei aus dem falschen Ordner zurückverschieben",
  "summary": "Verschieben Sie eine Datei zurück, wenn der ursprüngliche Ordner noch existiert, zugänglich ist und keine gleichnamige Datei enthält. Prüfen Sie danach, dass sie nur einmal vorhanden ist.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx und apps/api/src/pages/api/files/[id]/move.ts geprüft. Keine produktive Verschiebung ausgeführt.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "Datei zurückverschieben",
    "Dateien sicher verschieben und kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
dosya bietet weder eine automatische Rückgängig-Funktion noch einen Verschiebungsverlauf. Zum Zurückverschieben müssen Sie den früheren Ordner kennen. Er muss weiter ein gültiges Ziel sein.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Vier Schritte: aktuellen Dateipfad prüfen, Verschieben wählen, ursprünglichen Ordner auswählen und Rückkehr ohne Duplikat bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Darstellung zeigt, wie Sie eine Datei manuell zurückverschieben. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was Zurückverschieben bewahrt.** Datei-ID, Bytes, Versionen und Speicherbelegung bleiben gleich. Die Ordnerreferenz ändert sich erneut. Kommentare und Links mit Datei-ID verweisen weiter auf dasselbe Element.

## Schritte

1. Ermitteln Sie den ursprünglichen Ordner anhand einer verlässlichen Aufzeichnung oder fragen Sie ein Teammitglied danach. **Info**, Pfadnavigation und aktuelle Details zeigen den aktuellen Pfad, keinen früheren.
2. Öffnen Sie unter **Dateien** das Kontextmenü des verschobenen Elements und wählen Sie **Verschieben …**.
3. Wählen Sie unter **In Ordner verschieben** mit **Ordner suchen…**, dem aufklappbaren Baum oder **Stammordner** den früheren Ordner. Die Ordnersuche wartet nach der Eingabe etwa 250 ms.
4. Prüfen Sie Name und übergeordneten Pfad. Wählen Sie dann **Verschieben**. Bei Erfolg erscheint **Verschoben — Die Datei wurde verschoben.**
5. Prüfen Sie im ursprünglichen Ordner genau eine Datei mit erwartetem Namen und erwarteter ID. Im zwischenzeitlichen Ordner darf sie nicht mehr stehen.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Englische Zielauswahl Move to folder mit Root, Ordnerbaum, Search folders, New folder in Projects, Cancel und Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die Auswahl des früheren Ordners beim manuellen Zurückverschieben. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Zurückverschieben wird abgelehnt.** Das Ziel muss im selben Workspace noch existieren, sichtbar und entsperrt sein. Sie brauchen `upload_files`. Bei einem ordnerbeschränkten Mitglied müssen Quelle und Ziel im zugewiesenen Unterbaum liegen. Bei gleichem Dateinamen erscheint `A file with this name already exists in the target folder`, beim aktuellen Ordner `File is already in this folder`. Das Web fasst dies als **Verschieben nicht möglich. — Die Datei ließ sich nicht verschieben.** zusammen.

**Geschützte Inhalte.** Eine Quell- oder übergeordnete Ordnersperre blockiert die Aktion. Eine geschützte aktive WordPress-Sicherung darf weder Quelle noch Ziel sein, bis ihre Aufbewahrungssperre nicht mehr gilt. Nutzen Sie Kopieren nicht einfach als Ersatz, sofern eine zweite Datei und zusätzlicher Speicher nicht akzeptabel sind.

## Erwartetes Ergebnis

Die bestehende Datei-ID steht einmal im ursprünglichen Ordner und nicht mehr im zwischenzeitlichen Ordner. Bytes, Versionen, Kommentare und Speicherbelegung bleiben gleich.

## Weitere Anleitungen

- [Allgemeine Verschiebe- und Umbenennungsaktionen nutzen](/files/move-and-rename)
- [Für zwei unabhängige Elemente stattdessen kopieren](/files/copy-file)
