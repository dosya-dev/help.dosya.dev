---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "de",
  "revision": 1,
  "title": "Dateinamen vor dem Upload vorbereiten",
  "summary": "Prüfen Sie vor großen Upload-Paketen die Dosya-Namensbereinigung, die Grenze von 255 Zeichen, Endungsregeln und die Versionierung bei gleichen Namen.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/lib/upload-limits.ts; apps/web/src/lib/validation-policy.generated.ts; apps/web/src/lib/dropped-entries.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "Dateinamen für Upload vorbereiten",
    "Upload-Vorbereitung und Vorabprüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
Der Web-Uploader bereinigt eingehende Namen vor der Prüfung. Leerraum am Anfang und Ende entfällt, `/` und `\\` werden `_`, ASCII-Steuerzeichen werden entfernt. Vollständige Namen `.` oder `..` werden `_`. Das Ergebnis darf höchstens 255 Zeichen lang sein.

Workspace-Uploadregeln erlauben oder sperren Dateiendungen. Dosya leitet die Endung aus dem letzten Suffix in Kleinschreibung ab. Ein gleicher Name am selben Ziel ergibt normalerweise eine neue Version der vorhandenen Datei. Benennen Sie vorher eine Quelle um, wenn beide als eigenständige aktive Dateien erhalten bleiben sollen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Namensvorprüfung: Kollisionen, Grenze von 255 Zeichen, Workspace-Endungsregeln und gespeicherter Name einer Testdatei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie vor dem Upload der Gruppe Namenskollisionen, Länge und Endungen. Laden Sie dann ein Beispiel hoch und prüfen Sie den gespeicherten Namen über <strong>View file</strong>. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Vergleichen Sie im endgültigen Dosya-Ordner Quellnamen mit vorhandenen aktiven Dateien. Wählen Sie neue Namen, wenn keine neue Version beabsichtigt ist.
2. Begrenzen Sie Dateinamen nach dem Entfernen von Leerraum am Anfang und Ende samt Endung auf 255 Zeichen. Längere Ergebnisse werden mit **Name too long (max 255)** abgelehnt.
3. Ersetzen Sie Pfadtrenner und ASCII-Steuerzeichen selbst, wenn die genaue Schreibweise wichtig ist. Sonst werden sie beim Übernehmen automatisch bereinigt.
4. Lassen Sie normale Anführungszeichen, Apostrophe, `<` und `>` unverändert, sofern die lokale Plattform dies erlaubt. Dosyas aktuelle Einzelpfadsegment-Regel lehnt sie nicht ab.
5. Gleichen Sie alle Endungen mit den erlaubten oder gesperrten Endungen des Workspaces ab. Verlangt die Positivliste eine Endung, erscheinen endungslose Dateien als **(no extension)**.
6. Laden Sie ein Beispiel hoch. Warten Sie auf **Fertig** und prüfen Sie mit **Datei ansehen** den Namen. Hat die Bereinigung den gewünschten Namen verändert, benennen Sie die lokale Quelle vor dem Upload der großen Gruppe um.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Dosya-Ansicht Files mit vorhandenen Dateinamen und hervorgehobenem Upload nach der Kollisionsprüfung." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie vorhandene Namen am Ziel vor <strong>Upload</strong>. Eine exakte Namenskollision wird als Versionierung behandelt. <a href="/screenshots/files-upload-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede angenommene Warteschlangenzeile hat einen erkennbaren, gültigen Namen und eine erlaubte Endung. Unterschiedliche Quellnamen erzeugen eigene aktive Dateien. Eine beabsichtigte exakte Übereinstimmung ergänzt den Versionsverlauf der vorhandenen Datei.

Ordneruploads überspringen automatisch `.DS_Store`, `Thumbs.db`, `desktop.ini` und AppleDouble-Namen beginnend mit `._`. Dateien mit gesperrten Endungen bleiben als Fehlerzeile mit **File type .ext is not allowed in this workspace**. Fehlt die Endung in der Positivliste, lautet die Meldung **is not in the allowed list**. Korrigieren Sie den lokalen Namen, entfernen Sie die abgelehnte Zeile und fügen Sie die umbenannte Quelle neu hinzu, statt unveränderte Eingaben mit Wiederholen zu senden.

## Verwandte Anleitungen

- [Dateien und Ordner zu Dosya hochladen](/uploading/files-and-folders)
- [Ablehnungs- und Abschlussstatus umbenannter Dateien verstehen](/uploading/progress-and-states)
