---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "de",
  "revision": 1,
  "title": "Namenskonflikt bei Ordnern beheben",
  "summary": "Beheben Sie Ordner-Namenskonflikte beim Erstellen, Umbenennen, Verschieben oder Wiederherstellen. Wählen Sie eindeutige Namen und beachten Sie automatische Zusätze bei der Wiederherstellung.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts und zugehörigen Konflikttests geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Ordner Namenskonflikt",
    "Ordnerverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
Unter demselben übergeordneten Ordner erlaubt dosya nur einen aktiven Ordner je Name. Erstellen, Umbenennen, Verschieben und Wiederherstellen lösen Konflikte unterschiedlich. Die passende Lösung hängt daher von der Aktion ab, die die Meldung auslöste.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Ordnerkonflikte: Erstellen, Umbenennen, Verschieben und Wiederherstellen aus dem Papierkorb." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen nutzt vorhandene Pfade. Umbenennen und Verschieben lehnen Konflikte ab. Wiederherstellen wählt einen freien nummerierten Namen. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Vergleichen Sie die ganze Pfadnavigation. Unter verschiedenen übergeordneten Ordnern sind gleiche Namen erlaubt.
- Äußere Leerzeichen werden entfernt. Ordnernamen dürfen höchstens 100 Zeichen haben. `.`, `..`, enthaltene `/`, `\` oder Steuerzeichen sind unzulässig.
- Das Erstellungsfeld akzeptiert Pfade bis 500 Zeichen. Schrägstriche und umgekehrte Schrägstriche trennen Ordnerabschnitte, statt Teil eines Namens zu werden.
- Gleichrangige Namen vergleicht der Server mit SQLite-`BINARY`, also unter Beachtung der Groß-/Kleinschreibung. `Foo` und `foo` sind verschiedene Ordnernamen. Prüfen Sie auch die Schreibweise des Konfliktordners.

## Schritte

1. Bestimmen Sie die Aktion und ihre Regel:
   - **Neuen Ordner erstellen:** Eine Anfrage für einen vorhandenen Pfad gelingt und liefert den vorhandenen letzten Ordner. `created_count` kann null sein. Es entsteht kein Duplikat.
   - **Umbenennen:** dosya lehnt mit **A folder with this name already exists in this folder** ab.
   - **In Ordner verschieben:** Die Quelle bleibt unverändert. Es erscheint **A folder with this name already exists in the target folder**.
   - **Wiederherstellen:** dosya nutzt den ursprünglichen Namen, dann `name (2)`, `name (3)` bis `name (99)`. Bei ungewöhnlich vielen Konflikten erhält der Name einen Zeitstempelzusatz.
2. Öffnen Sie nach abgelehntem Umbenennen oder Verschieben den übergeordneten Zielordner. Entscheiden Sie, welcher Ordner den Namen behalten soll.
3. Geben Sie einem Ordner einen eindeutigen, aussagekräftigen Namen. Keine provisorischen Pfade mit Schrägstrichen: Umbenennen akzeptiert nur einen Abschnitt.
4. Wiederholen Sie Verschieben oder Umbenennen und laden Sie den übergeordneten Ordner neu.
5. Lesen Sie nach Wiederherstellung den tatsächlichen Namen in **Wiederhergestellt**. Nutzen Sie ihn, um den zurückgeholten Baum zu finden.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="dosya-Zielauswahl mit sichtbaren Ordnernamen vor dem Beheben eines Namenskonflikts im übergeordneten Zielordner." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das Ziel selbst, bevor Sie Namen ändern. Ein ähnlich benannter Ordner an anderer Stelle löst diesen Konflikt nicht aus. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Im übergeordneten Ordner ist jeder Name nur einmal aktiv vergeben. Abgelehntes Umbenennen oder Verschieben ändert nichts. Erstellen über vorhandene Pfade erhält Ordner und Inhalte. Wiederherstellen erhält den gesamten Unterbaum. Nur dessen Stamm erhält einen unter gleichrangigen Ordnern freien Namen.

## Fehlerbehebung

- **Erstellen meldet nach gleichzeitiger Anfrage einen vorhandenen Ordner.** Selten erscheint bei konkurrierenden Anfragen **A folder named “…” already exists here**. Laden Sie neu. Existiert der gewünschte Pfad, öffnen Sie ihn, statt erneut zu erstellen.
- **Der Name wird vor der Konfliktprüfung abgelehnt.** Beachten Sie **Name erforderlich**, **Der Name ist zu lang (max. 100).**, **Der Name enthält ungültige Zeichen.** oder die entsprechenden Pfadmeldungen mit dem betroffenen Abschnitt.
- **Verschieben scheitert trotz geändertem Zielnamen.** Prüfen Sie, ob die Quelle in sich selbst oder einen Nachfahren verschoben werden soll und ob die Zielauswahl ihren Baum aktualisiert hat.
- **Wiederherstellung nutzte den Workspace-Stamm.** Der ursprüngliche übergeordnete Ordner ist noch gelöscht oder existiert nicht mehr. Stellen Sie ihn wieder her oder erstellen Sie ihn neu. Verschieben Sie dann den zurückgeholten Ordner dorthin.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)
