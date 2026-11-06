---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "de",
  "revision": 1,
  "title": "Eine Sammelverschiebung vorbereiten",
  "summary": "Prüfen Sie die Auswahl auf der aktuellen Seite, Ziel, Berechtigungen, Sperren und Namenskonflikte vor dem Verschieben von Dateien oder Ordnern und kontrollieren Sie jedes Ergebnis.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts und apps/api/src/pages/api/folders/[id]/move.ts geprüft. Produktivverhalten nicht abgefragt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "Sammelverschiebung vorbereiten",
    "Mehrfachauswahl von Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Eine Sammelverschiebung erfasst die gewählten Zeilen der aktuellen Ansicht unter **Dateien**. Prüfen Sie Seite und Ziel vorher: Ein Wechsel von Seite, Ordner, Filter, Suche, Mediathektyp oder Workspace setzt die Auswahl zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Themenabhängige Karte mit vier Schritten: Auswahl prüfen, Move öffnen, Ziel wählen und verschobene oder übersprungene Einträge kontrollieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diese Karte trennt die Prüfung der seitengebundenen Auswahl von der Ziel- und Ergebniskontrolle. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Berechtigungen und Hindernisse.** Das Verschieben von Dateien erfordert `upload_files`, das Verschieben von Ordnern `rename_folders`. Ein eingeschränktes Mitglied darf nichts aus seinem zugewiesenen Teilbaum verschieben. Vollständige Dateisperren, gesperrte übergeordnete Ordner, verborgene Ziele, gesperrte Ziele und gesperrte WordPress-Sicherungen können die Aktion verhindern.

## Schritte

1. Öffnen Sie unter **Dateien** den Ausgangsordner und die Seite mit den Einträgen. Entfernen Sie Suchen oder Filter, die gewünschte Zeilen verbergen.
2. Wählen Sie Dateien/Ordner per Auswahlfeld, Strg- oder Command-Klick. Prüfen Sie die Anzeige **N ausgewählt**. **Alle auswählen** erfasst nur hier geladene Zeilen; vollständig gesperrte Dateien erst nach Entsperren.
3. Prüfen Sie das Ziel vorab. Gleiche Datei-/Ordnernamen führen zur Ablehnung mit `409`; der aktuelle Ordner wird als bereits erreicht abgelehnt.
4. Wählen Sie **Verschieben** und nutzen Sie **Ordner suchen…**, den Ordnerbaum oder **Stammordner**. Die Ordnersuche wartet 250 ms vor der Anfrage; der Auswahldialog wechselt nie den Workspace.
5. Wählen Sie Ziel und **Verschieben**. Dosya verschiebt gewählte Einträge parallel. Ein Live-Photo-Standbild nimmt sein gekoppeltes Video mit, auch wenn dessen Zeile nicht ausgewählt war.
6. Lesen Sie die Abschlussmeldung. **Verschoben** zählt erfolgreich verschobene gewählte Einträge; **Verschieben abgeschlossen** nennt verschobene und übersprungene. Öffnen Sie Ausgangs- und Zielordner erneut, bevor Sie übersprungene Einträge erneut verschieben.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Files-Liste mit zwei gewählten Zeilen, 2 selected sowie Download ZIP, Share, Move, Delete, Select all und Clear." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die Files-Symbolleiste zeigt die Zahl und genau die Sammelaktionen, die die aktuelle Auswahl nutzen. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Beheben Sie die Ablehnung vor einem neuen Versuch.** Die APIs können `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` oder `Cannot move a folder into its own subfolder` zurückgeben. Benennen Sie den kollidierenden Eintrag um oder verschieben Sie ihn, entsperren Sie Ausgangs- oder Zielordner bzw. -datei oder wählen Sie einen Speicherort im erlaubten Teilbaum.

## Erwartetes Ergebnis

Jeder erfolgreich verschobene Eintrag erscheint einmal im Zielordner und verlässt den Ausgangsort. Übersprungene bleiben dort. Beheben Sie Sperren, fehlende Berechtigungen, zyklische Ziele oder Namenskonflikte, ohne erfolgreiche Einträge erneut zu verschieben.

## Verwandte Anleitungen

- [Mehrere Dateien für eine Aktion auswählen](/files/select-multiple-files)
- [Auswahl ohne Dateiänderung zurücksetzen](/files/clear-file-selection)
