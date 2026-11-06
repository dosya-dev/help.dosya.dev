---
{
  "articleId": "hc-download-folder-archive",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Ordner als ZIP-Archiv herunterladen",
  "summary": "Laden Sie einen Dosya-Ordner mit verschachtelten Pfaden herunter. Erkennen Sie gesperrte oder leere Inhalte und beachten Sie die genauen Grenzen für Archivgröße und Dateizahl.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Ordner-Kontextaktion, rekursive Eintragsregeln und Ablehnungstexte in apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts und apps/api/src/pages/api/files/download-archive.ts geprüft. Nur lokale Repository-Belege; keine produktive Anfrage. Gezielte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts und apps/api/src/lib/workspace-do/repo/gates.ts geprüft. ZIP berücksichtigt persönliche Freigaben übergeordneter Ordner, schließt aber Dateien mit eigenem view_only/full_lock-Modus immer aus. Das Entsperren einer Dateivorschau ändert diesen gespeicherten Modus nicht. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "Cloud-Ordner herunterladen",
    "Ordner-ZIP-Archiv",
    "Ordnerbaum herunterladen",
    "Cloud-Speicher-Download"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Ein Ordnerdownload erzeugt einen ZIP-Datenstrom mit herunterladbaren Dateien aus diesem Ordner und seinen Unterordnern. Pfade zu enthaltenen Dateien bleiben erhalten. Leere Unterordner fehlen, weil das ZIP Dateieinträge statt eigenständiger Ordnereinträge enthält.

Ihre Workspace-Rolle benötigt **download_files**. Ohne diese Berechtigung fehlt die Ordneraktion **Herunterladen**. Ausgeblendete oder durch Sperren unzugängliche Inhalte werden durch das Archiv nicht offengelegt. Entsperren Sie zuvor passwortgesperrte übergeordnete Ordner, auf die Sie zugreifen dürfen. Den eigenen Modus **Nur ansehen** oder **Passwort** einer Datei muss eine berechtigte verwaltende Person gezielt entfernen, bevor das ZIP sie aufnehmen kann. Eine persönliche Entsperrung der Dateivorschau genügt nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Aktion Download im Ordner-Kontextmenü, gefolgt von einem ZIP-Datenstrom mit erhaltenen verschachtelten Dateipfaden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Starten Sie das Archiv über die Ordnerzeile. Warten Sie auf den Browser-Download und vergleichen Sie dann die entpackte Struktur mit Dosya. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Dateien** den Workspace und öffnen Sie den übergeordneten Ordner.
2. Öffnen Sie bei Bedarf zuerst den Zielordner und prüfen Sie seinen Inhalt. Kehren Sie zurück, sobald die Liste stimmt.
3. Öffnen Sie das Aktionsmenü der Ordnerzeile und wählen Sie **Herunterladen**. Im per Rechtsklick geöffneten Kontextmenü steht dieselbe Aktion zwischen **Öffnen** und **Teilen**.
4. Der Browser öffnet die Archivanfrage und speichert `dosya-download.zip`. Wird der Anhang erfolgreich übergeben, schließt sich der temporäre Tab normalerweise und die Download-Anzeige des Browsers übernimmt.
5. Warten Sie auf die Fertigmeldung des Browsers, bevor Sie die Datei öffnen, verschieben oder umbenennen.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Ordnerzeile in Files, bereit für einen Ordner-Archivdownload." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Für einen einzelnen ausgewählten Ordner wird eine Archivanfrage gestellt, auch wenn seine Ordnerstruktur viele untergeordnete Elemente enthält. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Enthaltene Namen und gesperrte Elemente

Jeder enthaltene Dateipfad beginnt mit dem Namen des gewählten Ordners. Die Ordnerabschnitte zur Datei bleiben erhalten. Dosya sichert jeden Pfadabschnitt für das lokale Entpacken ab. Bei identischen Pfaden bleiben beide Dateien mit nummerierten Namen erhalten, statt einander zu überschreiben.

Dateien mit **Nur ansehen**, passwortgesperrte Dateien und verborgene Inhalte außerhalb Ihrer Ansicht fehlen. So verrät die Archivantwort keine gesperrten Namen. Prüfen Sie bei erwarteten Dateien deren eigene Sperre und alle übergeordneten Ordner. Eine persönliche Ordnerentsperrung kann zulässige Unterelemente freigeben. Eigene Modi **Nur ansehen** oder **Passwort** schließen Dateien aber auch nach dem Entsperren der Vorschau aus. Bitten Sie eine berechtigte verwaltende Person nur dann, diese Dateisperre zu entfernen, wenn der Download freigegeben werden soll. Fordern Sie anschließend ein neues Archiv an.

## Grenzen für Ordnerdownloads

Mehr als **10.000 herunterladbare Dateien** im Baum werden mit **„Too many files to archive at once (max 10000)“** abgelehnt. Die gesamte Quellgröße darf **5 GiB** nicht überschreiten; sonst erscheint **„Archive too large (max 5 GiB)“**. Diese Grenzen gelten pro ZIP, unabhängig vom freien Speicher auf Ihrem Computer.

Ein tatsächlich leerer Ordner ergibt **„This folder is empty - there's nothing to download.“** Bei mehreren leeren Ordnern über die Sammelaktion erscheint **„These folders are empty - there's nothing to download.“** Ein gesperrter oder nicht verfügbarer Ordner kann stattdessen **„No items found“** melden, ohne Verborgenes zu erläutern.

## Erwartetes Ergebnis

Entpacken Sie das ZIP in einen neuen lokalen Ordner. Vergleichen Sie den obersten Ordnernamen, die untergeordneten Pfade und einige Dateigrößen mit den Angaben unter Dateien. Löschen Sie den Cloud-Ordner erst, wenn sich das Archiv öffnen lässt, erwartete Zweige vorhanden und typische Dateien lesbar sind.

Verschwindet eine archivierte Datei aus dem Objektspeicher, obwohl die Datenbank sie noch aufführt, legt Dosya am passenden Pfad einen Hinweis `MISSING - <original filename>.txt` ab. Aus `report.pdf` wird etwa `MISSING - report.pdf.txt`. Die Originaldaten fehlen dann im ZIP. Versuchen Sie **Herunterladen** für die Einzeldatei. Scheitert auch das, nennen Sie dem Support den sichtbaren Dateinamen.

## Verwandte Anleitungen

- [Großen Ordner herunterladen](/uploading/large-folder-download)
- [Heruntergeladenes ZIP prüfen](/uploading/verify-downloaded-archive)
