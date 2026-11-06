---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "de",
  "revision": 1,
  "title": "Ordnerstruktur beim Upload erhalten",
  "summary": "Nutzen Sie Ordner auswählen oder legen Sie Ordner ab. Dosya erstellt zuerst übergeordnete Ordner. Prüfen Sie ausgelassene Teilbäume, statt Dateien ohne Ordnerstruktur abzulegen.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-drop.ts; apps/web/src/lib/dropped-entries.ts; apps/web/src/lib/folder-upload.ts; apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "Ordnerstruktur beim Upload erhalten",
    "Upload-Vorbereitung und Vorabprüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
Nutzen Sie **Ordner auswählen** oder ziehen Sie einen Ordner auf **Dateien oder Ordner zum Hochladen hier ablegen**. Der Browser liefert relative Dateipfade. Dosya erstellt übergeordnete Ordner vor Unterordnern und sendet jede Datei in den ermittelten Ordner. Eine Auswahl loser Dateien übermittelt keine Ordnerstruktur.

Eine Ordneraktion übernimmt die ersten 2.000 Dateien. Ziehen und Ablegen kann über die FileSystem Entry API leere Ordner erhalten. **Ordner auswählen** baut Ordner nur aus relativen Dateipfaden auf, daher fehlen vollständig leere Ordner. `.DS_Store`, `Thumbs.db`, `desktop.ini` und AppleDouble-Einträge beginnend mit `._` werden übersprungen. Sie benötigen `access_upload`, `upload_files` und `create_folders`. Ohne Ordnererstellung lässt Dosya Dateien in den betroffenen Teilbäumen aus, statt sie ohne Ordnerstruktur im Ziel abzulegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Ablaufkarte zum Ordnerupload: Ziel wählen, Select folder oder Ablegen mit Erhalt leerer Ordner, verschachtelte Zeilen prüfen und endgültige Pfade vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie <strong>Select folder</strong> für Pfade mit Dateien oder Ziehen und Ablegen, wenn vollständig leere Ordner wichtig sind. Prüfen Sie danach verschachtelte Zeilen und entstandene Pfade. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter **Uploads** mit **Ordner** in **Upload-Einstellungen** den Ordner, der den hochgeladenen obersten Ordner enthalten soll.
2. Nutzen Sie **Ordner auswählen** um Ordner anhand von Dateipfaden zu übertragen. Ziehen Sie den Ordner in den Ablagebereich, wenn auch vollständig leere Ordner erhalten bleiben müssen. Nutzen Sie dafür nicht **Dateien auswählen**.
3. Bestätigen Sie den Browser-Ordnerzugriff und lassen Sie den Tab offen, während Dosya **Recreating N folders, then uploading** meldet.
4. Klappen Sie **Upload-Warteschlange** auf und prüfen Sie verschachtelte Ordnerzeilen, Dateizahlen, Gesamtbytes und Fehlerzahlen. Bei Ordnerstrukturen mit über 50 sichtbaren Zeilen wird zunächst nur die oberste Ebene aufgeklappt.
5. Bei **Einige Ordner ließen sich nicht erstellen.** notieren Sie die Anzahl gescheiterter Ordner und ausgelassener Dateien. Beheben Sie den genannten Berechtigungs-, Sperr- oder Namensfehler und wiederholen Sie den Teilbaum.
6. Zeigen alle erwarteten Dateien **Erledigt**, wählen Sie bei typischen Zeilen **Speicherort öffnen** und vergleichen Sie die entstandenen über- und untergeordneten Pfade mit der Quelle.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Dosya-Ansicht Files mit Ordner Client delivery und hervorgehobenem Upload vor der Ordnerbaumauswahl." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie vor dem Ordnerupload den gewünschten Speicherort in Files, damit der neu erstellte Baum den richtigen übergeordneten Ordner hat. <a href="/screenshots/files-upload-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Ziel enthält die von der gewählten Auswahl- oder Ablagemethode unterstützte Struktur. Angenommene Dateien werden gemäß ihren relativen Pfaden abgelegt. Leere Ordner bleiben nur erhalten, wenn der Browser sie beim Ziehen und Ablegen übermittelt. Quelldateien auf dem Gerät werden weder verschoben noch gelöscht.

**Zu viele Dateien auf einmal.** bedeutet, dass nur die ersten 2.000 Dateien eingereiht wurden. Die Meldung nennt die ausgelassene Zahl. Fügen Sie diese Dateien separat hinzu. Bei **You don't have permission to create folders** muss der Inhaber oder ein Admin die Rolle ändern. Scheitert ein übergeordneter Ordner, scheitern seine Unterelemente und deren Dateien werden nicht eingereiht. So wird die Ordnerstruktur nicht stillschweigend aufgehoben.

## Verwandte Anleitungen

- [Dateien und Ordner zu Dosya hochladen](/uploading/files-and-folders)
- [Verschachtelte Ordnerzeilen in der Upload-Warteschlange verfolgen](/uploading/progress-and-states)
