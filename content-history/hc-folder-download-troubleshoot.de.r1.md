---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehlerbehebung beim Ordner-Archivdownload",
  "summary": "Nutzen Sie den Archiv-Tab und den genauen Ablehnungstext, um leere, gesperrte, zu große oder zu umfangreiche Inhalte, fehlende Berechtigungen und Browserfehler zu unterscheiden.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-entries.ts. Gezielte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts und apps/api/src/lib/workspace-do/repo/gates.ts geprüft. ZIP berücksichtigt persönliche Freigaben übergeordneter Ordner, schließt aber Dateien mit eigenem view_only/full_lock-Modus immer aus. Das Entsperren einer Dateivorschau ändert diesen gespeicherten Modus nicht. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "Fehlerbehebung beim Ordnerdownload",
    "Archive im Browser herunterladen",
    "Dosya-Hilfe",
    "Dateiübertragung"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
Ein Ordnerdownload nutzt **Herunterladen** im Menü der Ordnerzeile oder **ZIP herunterladen** für eine Auswahl und sendet `dosya-download.zip` direkt an den Browser. Der Server erstellt keinen Hintergrund-Archivauftrag. Prüfen Sie zur Diagnose daher den neuen Tab, die Download-Liste des Browsers und die genaue API-Ablehnung.

Für einen Ordner wird unabhängig von seinen Unterelementen eine Archivanfrage gestellt. Der Server begrenzt die aufnehmbaren Dateien auf 10.000 Einträge und 5 GiB. Verborgene sowie durch Datei- oder übergeordnete Ordnersperren blockierte Inhalte fehlen. Ist alles blockiert, kann die neutrale Antwort **No items found** lauten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="Vier Schritte zur Ordnerarchiv-Diagnose: Download-Berechtigung, leere oder verborgene Inhalte, Grenze von 10.000 Dateien und 5 GiB Quelldaten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnen Sie die genaue Ablehnung einer Ursache zu: Berechtigung, Sichtbarkeit, 10.000-Datei-Grenze oder 5 GiB Quelldaten, bevor Sie einen kleineren Ordner wählen. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie erneut **Dateien**, suchen Sie den Ordner und prüfen Sie, ob **Herunterladen** für Ihre Rolle verfügbar ist. Fehlt die Aktion, liegt es an der Download-Berechtigung, nicht an der Archivgröße.
2. Starten Sie einmal und lassen Sie den neuen Tab sichtbar. Notieren Sie die ganze Antwort, statt erneut zu klicken, während ein Datenstrom womöglich schon startet.
3. Bei **This folder is empty - there's nothing to download** fügen Sie eine Datei hinzu oder wählen Sie einen gefüllten Ordner. Bei **No items found** prüfen Sie Sichtbarkeit und entsperren zulässige passwortgesperrte übergeordnete Ordner. Eigene Modi **Passwort** oder **Nur ansehen** schließen Dateien auch nach dem Entsperren der Vorschau aus dem ZIP aus. Nur gezieltes Entfernen der Sperre durch eine berechtigte verwaltende Person ändert dies.
4. Bei **Too many files to archive at once (max 10000)** teilen Sie die Ordnerstruktur unterhalb des betroffenen Ordners und laden kleinere Unterordner herunter.
5. Bei **Archive too large (max 5 GiB)** teilen Sie nach Quelldatenmenge. Das Löschen lokaler Browserkopien verkleinert das Serverarchiv nicht.
6. Prüfen Sie den Abschluss von `dosya-download.zip` und dann Pfade und Namen. Teilweise blockierte Bäume können zulässigerweise nicht herunterladbare Dateien auslassen.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Auswahlleiste in Files mit Download ZIP über gewählten Zeilen, darunter ein Ordner und einzelne Dateien." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie dieselbe Auswahlleiste für eine kleinere Diagnosegruppe, wenn ein Ordner die Archivgrenze überschreitet. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein zulässiger, nicht leerer Testordner innerhalb beider Grenzen startet einen Browser-Download. Das fertige Archiv behält die internen Ordnerpfade der enthaltenen Dateien bei. Der Workspace bleibt unverändert.

Bei **You don't have download permission** muss der Inhaber oder ein Admin die Workspace-Rolle ändern. **Nothing to download - the selection contains no files** bedeutet, dass gewählte aktive Zeilen keine Archiveinträge ergaben. Ein Netzwerkfehler im Browser nach Streaming-Beginn kann eine lokale Teildatei ohne Dosya-Wiederholungsaktion hinterlassen. Verwerfen Sie diese Kopie und starten Sie bei wieder stabiler Verbindung erneut aus Dateien.

## Verwandte Anleitungen

- [Kleineren Testordner aus Dateien herunterladen](/uploading/download-files)
- [Langsamen Upload oder Download beheben](/troubleshooting/slow-transfer)
