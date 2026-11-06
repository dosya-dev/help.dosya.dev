---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "de",
  "revision": 1,
  "title": "Entscheiden Sie, ob Sie eine Datei verschieben oder kopieren",
  "summary": "Verschieben Sie eine Datei für einen Ordnerwechsel. Kopieren Sie sie für ein eigenständiges zweites Objekt. Prüfen Sie Berechtigung, Speicher und Identität.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts und apps/api/src/lib/repo/file-copy.ts geprüft. Keine Änderungen im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "Datei verschieben oder kopieren",
    "Dateien sicher verschieben und kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Wählen Sie **Verschieben …**, wenn dieselbe Datei in einem anderen Ordner liegen soll. Wählen Sie **Kopieren**, wenn Sie ein zweites unabhängiges Element brauchen und Speicher für ein weiteres vollständiges Objekt haben.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Vier Schritte: Verschieben für Ordnerwechsel mit Kopieren für ein zweites Objekt vergleichen und danach die Anzahl prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Darstellung vergleicht Identität und Elementanzahl beim Verschieben und Kopieren. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Verschieben.** Datei-ID, Bytes, Versionen und Speicherbelegung bleiben gleich. Die Ordnerreferenz ändert sich. Im alten Pfad erscheint die Datei nicht mehr. Das Web öffnet **In Ordner verschieben**. Dort können Sie Ordner suchen, den Baum aufklappen, **Stammordner** wählen oder einen Ordner erstellen. Wählen Sie anschließend **Abbrechen** oder **Verschieben**.

**Kopieren.** Im Web wirkt **Kopieren** sofort im aktuellen Ordner. Das Ergebnis heißt `Copy of {filename}`. Es erhält eine neue Datei-ID und ein neues Speicherobjekt. Als hochladende Person und Herkunft gelten das aktuelle Konto und der Client. Die volle Byte-Größe wird reserviert. Die Quelle bleibt unverändert.

## Schritte

1. Sollen Links, Kommentare, Versionen und Identität weiter zu einer Datei gehören? Nutzen Sie dann **Verschieben …**. Sollen sich zwei Elemente unabhängig umbenennen, verschieben oder löschen lassen, wählen Sie **Kopieren**.
2. Prüfen Sie `upload_files`. Das Ziel muss im selben Workspace, sichtbar, entsperrt und innerhalb einer Ordnerbeschränkung liegen.
3. Zum Verschieben öffnen Sie das Kontextmenü und wählen **Verschieben …**. Wählen Sie den Ordner unter **In Ordner verschieben** und dann **Verschieben**. Bei Erfolg erscheint **Verschoben — Die Datei wurde verschoben.**
4. Zum Kopieren bleiben Sie im gewünschten Quellordner und wählen **Kopieren**. Bei Erfolg erscheint **Kopiert — Eine Kopie wurde diesem Ordner hinzugefügt.**
5. Prüfen Sie beim Verschieben ein Element mit gleicher ID am neuen Pfad. Beim Kopieren müssen zwei getrennte IDs und mehr Speicherbelegung vorhanden sein.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Englischer Dialog Move to folder über Files mit Search folders, Root, Projects, Brand assets, Client contracts, Cancel und Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die Zielauswahl beim Verschieben. Die Web-Kopieraktion öffnet diesen Dialog nicht. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Einschränkungen.** Gesperrte Dateien und übergeordnete Sperren blockieren beide Aktionen. Ein gesperrtes Verschiebeziel meldet `Target folder is locked`. Eine Kopie darf eine geschützte WordPress-Sicherung verlassen, aber nicht darin entstehen. Verschieben in und aus einer geschützten aktiven Sicherung wird abgelehnt. Keine der Aktionen überschreibt Dateien mit gleichem Namen am Ziel.

**Live Photos.** Web-Kopieren verarbeitet Standbild und Partnervideo getrennt. Gelingt die Kopie des Standbilds, die des Videos aber nicht, erscheint **Kopiert — Foto kopiert. Video ließ sich nicht kopieren.** Prüfen Sie beide Teile, bevor Sie das Paar als vollständig betrachten.

## Erwartetes Ergebnis

Verschieben belässt eine Datei mit bisheriger Identität in einem anderen Ordner, ohne zusätzlichen Speicher zu belegen. Kopieren belässt die Quelle und erstellt ein unabhängiges Element mit zusätzlicher Speicherbelegung in Dateigröße.

## Weitere Anleitungen

- [Vorhandenes Element verschieben oder umbenennen](/files/move-and-rename)
- [Unabhängige Dateikopie erstellen](/files/copy-file)
