---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "de",
  "revision": 1,
  "title": "Datei mit Schutzregeln zwischen Ordnern verschieben",
  "summary": "Prüfen Sie vor dem Verschieben die Sperre der Datei selbst, übergeordnete Sperren, den Zielzustand, den zugewiesenen Stammordner, Berechtigungen und Namenskonflikte.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx und apps/api/src/lib/folder-lock-write-gate.unit.test.ts im Quellcode geprüft. Produktivverhalten nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "Datei mit Schutzregeln zwischen Ordnern verschieben",
    "Ordnerschutz und Zugriffsregeln",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Verschieben ändert den übergeordneten Ordner einer Datei, ohne Daten zu kopieren oder eine Version zu erstellen. Der Schutz wird an Quelle und Ziel geprüft. Testen Sie das Ergebnis daher als betroffenes Mitglied.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Übersicht in heller Darstellung: Quelle und Ziel prüfen, eine Datei verschieben, geerbten Zugriff testen und Ergebnis bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Halten Sie beide Ordnerzustände fest, verschieben Sie einmal, testen Sie den Zielzugriff als Mitglied und prüfen Sie, ob die Datei nur einmal vorhanden ist. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Verschieben der Datei**

Das Mitglied braucht die Workspace-Berechtigung zum Verschieben. Bei Ordnerbeschränkung müssen sowohl Quell- als auch Zielordner erreichbar sein. Die Datei darf keine eigene Sperre haben. Die Quellordnerkette darf für diese Person nicht weiter vollständig gesperrt sein. Das Ziel darf nicht vollständig gesperrt sein. Benennen Sie dabei um, ist zusätzlich die Umbenennungsberechtigung nötig.

## Schritte

1. Halten Sie unter **Dateien** den Dateinamen, den aktuellen Ordner, den Sperrzustand und den Zielpfad fest. Prüfen Sie, ob im Ziel keine gleichnamige Datei existiert.
2. Ist ein übergeordneter Quellordner passwortgesperrt, entsperren Sie ihn in der aktuellen Browsersitzung. Die persönliche Freigabe gilt eine Stunde und hebt den Schutz für andere nicht auf.
3. Wählen Sie im Dateiaktionsmenü die Verschiebeaktion. Wählen Sie ein zulässiges Ziel und bestätigen Sie. Bei **Verschieben nicht möglich.** und **Die Datei ließ sich nicht verschieben.** prüfen Sie die unten aufgeführten API-Ursachen.
4. Laden Sie beide Ordner neu. Die Datei soll an der Quelle fehlen und im Ziel einmal mit gleicher Größe und Version erscheinen.
5. Melden Sie sich als vorgesehenes Mitglied an und prüfen Sie Liste, Vorschau, Download und Upload unter den geerbten Regeln des Ziels.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dateisperrbeispiel für Launch review.pdf mit Unlocked, View only und Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der gezeigte Dateidialog zeigt dieselben drei Modi, mit denen Sie vor dem Verschieben den Schutz von Quell- und Zielordner bestimmen. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Genaue Ablehnungsgründe**

Der Server kann **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** oder **A file with this name already exists in the target folder** melden. Zugriffsgrenzen können stattdessen zu **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** oder **Target folder not found** führen.

Heben Sie eine Zielsperre nur auf, wenn Sie den Schreibzugriff erweitern möchten; der Erfolg einer Verschiebung allein ist kein Grund dafür. Bei Erfolg ändern sich die Ordnerzuordnung und das Aktivitätsprotokoll. Im alten Ordner bleibt keine wiederherstellbare Kopie. Verschieben Sie die Datei bei falschem Ergebnis zurück.

## Erwartetes Ergebnis

Die Datei besteht nur im gewählten Ziel, behält Daten und Versionsverlauf und folgt sofort den geerbten Sperr-, Verbergungs-, Rollen- und Stammordnerregeln des Ziels.

## Weitere Anleitungen

- [Ordner sperren](/files/lock-folder)
- [Geerbte Ordnerbeschränkungen verstehen](/files/folder-restriction-inheritance)