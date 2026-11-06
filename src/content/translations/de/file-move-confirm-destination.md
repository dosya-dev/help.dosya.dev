---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "de",
  "revision": 1,
  "title": "Ziel vor dem Verschieben einer Datei prüfen",
  "summary": "Prüfen Sie Workspace, Ordnerbaum, Suchtreffer und Zielliste vor dem Verschieben. Die Änderung des Dateipfads lässt sich nicht automatisch rückgängig machen.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx und apps/api/src/pages/api/files/[id]/move.ts geprüft. Produktive Ordner blieben unverändert.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "Datei Verschiebeziel bestätigen",
    "Dateien sicher verschieben und kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
Die Zielauswahl zeigt Ordner des aktiven Workspaces. Prüfen Sie vor der Bestätigung die ganze Hierarchie. Gleichnamige Ordner können unter verschiedenen übergeordneten Ordnern liegen. Das Web bietet kein automatisches Rückgängigmachen.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Vier Schritte: Move to folder öffnen, Pfad aufklappen, letzten Zielordner wählen, ein Beispiel verschieben und das Ziel prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Darstellung betont die Prüfung von Workspace und übergeordnetem Pfad vor dem Verschieben. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Bedienelemente.** Der Dialog heißt **In Ordner verschieben**. Er bietet **Ordner suchen…**, **Stammordner**, einen bei Bedarf geladenen Baum, **Neuer Ordner in „…“** oder **Neuer Ordner auf der Hauptebene**, **Abbrechen** und **Verschieben**. Die Suche beginnt nach 250 ms Eingabepause.

## Schritte

1. Prüfen Sie den aktiven Workspace sowie Name, Ordner und ID der Quelle, bevor Sie ihr Kontextmenü öffnen.
2. Wählen Sie **Verschieben …**. Klappen Sie den Baum ab einem bekannten übergeordneten Ordner auf, statt den ersten Treffer mit passendem letzten Namen zu wählen.
3. Wählen Sie genau das Ziel und lesen Sie seine übergeordneten Ebenen erneut. Prüfen Sie vor dem Erstellen, ob **Neuer Ordner in „…“** oder **Neuer Ordner auf der Hauptebene** angezeigt wird.
4. Wählen Sie einmal **Verschieben**. Bei Erfolg erscheint **Verschoben — Die Datei wurde verschoben.**
5. Öffnen Sie den Zielordner. Prüfen Sie die unveränderte Datei-ID und die erwarteten Metadaten. Im alten Ordner darf das Element nicht mehr stehen.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Englischer Dialog Move to folder mit Root sowie Projects, Brand assets und Client contracts in der Hierarchie." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Das Bild zeigt den Ordnerbaum und den ausgewählten übergeordneten Ordner zum Unterscheiden ähnlich benannter Ziele. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Serverprüfung.** Das Ziel muss ein aktiver, sichtbarer Ordner desselben Workspaces sein. Ein gesperrtes Ziel meldet `Target folder is locked`, ein fehlendes oder ausgeblendetes `Target folder not found`. Für den aktuellen Ordner erscheint `File is already in this folder`. Bei Ordnerbeschränkung müssen Quelle und Ziel im erlaubten Unterbaum des Mitglieds liegen.

**Namenskonflikt.** dosya überschreibt keine andere Datei. Existiert derselbe Name im Ziel, meldet die API `A file with this name already exists in the target folder`. Benennen Sie zuerst ein Element um oder wählen Sie einen anderen Ordner. Öffnen Sie dann die Auswahl neu. Die allgemeine Web-Fehlermeldung lautet **Verschieben nicht möglich. — Die Datei ließ sich nicht verschieben.**

**Zurückverschieben.** Das geht nur, wenn der alte Ordner noch existiert, zugänglich ist und keinen Namenskonflikt enthält. Notieren Sie die Quelle, wenn Sie später zurückverschieben möchten.

## Erwartetes Ergebnis

Dieselbe Datei steht im bestätigten Ziel und nicht mehr im bisherigen Ordner. Bytes, Versionen und Speicherzuweisung bleiben gleich.

## Weitere Anleitungen

- [Regeln zum Verschieben und Umbenennen von Dateien prüfen](/files/move-and-rename)
- [Kopieren wählen, wenn die Quelle bleiben soll](/files/copy-file)
