---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "de",
  "revision": 1,
  "title": "ZIP-Download als Datenstrom starten",
  "summary": "Starten Sie in Dateien einen ZIP-Datenstrom. Geben Sie dem Browser Zeit, den Download anzunehmen, und prüfen Sie dessen Beginn, ohne doppelte Archivanfragen auszulösen.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-stream.ts. Gezielte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts und apps/api/src/lib/workspace-do/repo/gates.ts geprüft. ZIP berücksichtigt persönliche Freigaben übergeordneter Ordner, schließt aber Dateien mit eigenem view_only/full_lock-Modus immer aus. Das Entsperren einer Dateivorschau ändert diesen gespeicherten Modus nicht. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "Download-Archiv vorbereiten",
    "Download-Vorbereitung und Prüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
Dosya erstellt keinen Archivauftrag mit separater Anzeige nach Fertigstellung. **ZIP herunterladen** führt den Browser zu einer Archivantwort als Datenstrom. Im Bereich Dateien erscheint sofort **Download gestartet** mit **Ihr ZIP-Archiv wird vom Browser vorbereitet.** Lassen Sie den neuen Archiv-Tab oder Browser-Download aktiv, während der Datenstrom startet.

Eine Anfrage darf höchstens 10.000 Dateien und 5 GiB Quelldaten umfassen. Das Archiv heißt `dosya-download.zip`. Sie benötigen Zugriff auf Dateien und die Berechtigung `download_files`. Bei einer Rolle ohne diese Berechtigung erscheint **You don't have download permission**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Ablaufkarte mit vier Schritten zum Archivstart: Download ZIP, direkte Streaming-Antwort, dosya-download.zip im Browser und abschließende ZIP-Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie <strong>Download ZIP</strong>, starten Sie einen direkten Datenstrom, prüfen Sie <code>dosya-download.zip</code> im Browser und die Namen auf oberster Ebene im Archiv. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien** im Workspace mit den Quelldateien und prüfen Sie, ob für Ihre Rolle Download-Aktionen verfügbar sind.
2. Wählen Sie die benötigten Dateien oder Ordner. Die Auswahlleiste zeigt die Anzahl und **ZIP herunterladen**.
3. Wählen Sie einmal **ZIP herunterladen**. Für ein Archiv öffnet Dosya den Streaming-Endpunkt in einem neuen Tab und zeigt **Download gestartet**.
4. Lassen Sie Tab oder Browser-Übertragung offen, während der Server die Ordner durchläuft und den ZIP-Datenstrom startet. Es gibt keine Dosya-Fortschrittskarte, auf die Sie warten müssten.
5. Suchen Sie `dosya-download.zip` in der Download-Liste des Browsers. Eine sichtbare JSON-Fehlerseite bedeutet, dass das Archiv vor dem Download abgelehnt wurde.
6. Öffnen Sie nach Abschluss das ZIP und vergleichen Sie die Namen auf dessen oberster Ebene mit der Auswahl, bevor Sie Originale löschen oder verschieben.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Liste Files mit zwei ausgewählten Zeilen und Download ZIP in der Auswahlleiste." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die Auswahlleiste in Files zeigt die genaue Aktion <strong>Download ZIP</strong> für ein gemeinsames Archiv. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Browser startet einen Download namens `dosya-download.zip`. Dosya erfasst die Archivübertragung vor dem Streaming. Die Originaldateien und -ordner bleiben unverändert.

Meldet der neue Tab **Too many files to archive at once (max 10000)** oder **Archive too large (max 5 GiB)**, verkleinern Sie Ordner oder Auswahl und starten Sie getrennte Archive. **This folder is empty - there's nothing to download** bedeutet, dass der Ordner keine herunterladbaren Dateien enthält. Das neutrale **No items found** kann auch heißen, dass alle Kandidaten verborgen oder gesperrt sind. Prüfen Sie in Dateien Sichtbarkeit, eigene Dateisperren und übergeordnete Ordner. Das Entsperren eines zulässigen passwortgesperrten übergeordneten Ordners kann helfen. Der eigene Modus **Passwort** oder **Nur ansehen** einer Datei muss für die Aufnahme ins ZIP von einer berechtigten verwaltenden Person gezielt entfernt werden. Wenn Sie nur die Dateivorschau entsperren, wird die Datei nicht ins Archiv aufgenommen.

## Verwandte Anleitungen

- [Dateien und Ordner für einen Archivdownload wählen](/uploading/download-files)
- [Heruntergeladenes Dosya-ZIP-Archiv prüfen](/uploading/verify-downloaded-archive)
