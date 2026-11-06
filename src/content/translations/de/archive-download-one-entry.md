---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen aus dem Archiv heruntergeladenen Eintrag prüfen",
  "summary": "Laden Sie einen geeigneten Archiveintrag über seine Indexzeile herunter. Prüfen Sie Zugriffs- und Komprimierungsablehnungen und die lokale Kopie, ohne das Archiv zu ändern.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts und apps/web/src/lib/archive-tree.ts geprüft. Das Download-Verhalten im Produktivbetrieb wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "Einzelnen Archiveintrag herunterladen",
    "Archivprüfung und Entpackdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Ein Einzeldownload erzeugt eine lokale Kopie dieses Eintrags. Er entpackt weder alle Einträge noch ändert er die in dosya gespeicherte ZIP-, ISO- oder IMG-Datei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Archiveintrag herunterladen: Archive contents öffnen, indizierte Dateizeile wählen, Download nutzen und gespeicherte Bytes prüfen. Lokale Namensbereinigung berücksichtigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Archiveintrag herunterladen: Archive contents öffnen, indizierte Dateizeile wählen, Download nutzen und gespeicherte Bytes prüfen. Lokale Namensbereinigung berücksichtigen. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Sie müssen das Archiv über seinen Ordnerpfad ansehen können. Eine `view_only`-Datei oder gesperrte bzw. ausgeblendete übergeordnete Ordner können die Anfrage blockieren.
- Geeignet sind ZIP-Einträge mit Store (Verfahren 0) oder Deflate (Verfahren 8). Passwortgeschützte oder anders komprimierte Einträge lassen sich hier nicht herunterladen.
- Unterscheiden Sie Dateien mit gleichem Basisnamen in verschiedenen Ordnern anhand von Eintragspfad und unkomprimierter Größe.

## Schritte

1. Öffnen Sie unter **Dateien** das Archiv. Warten Sie auf **Archivinhalte**.
2. Öffnen Sie die nötigen Ordner oder geben Sie unter **Einträge filtern** einen Namensteil ein. Wählen Sie die genaue Dateizeile, keine Ordnerzeile.
3. Prüfen Sie den angezeigten Pfad, den bereinigten Anzeigenamen und die Größe. Bei blockierten Zeilen steht **Dieser Eintrag ist passwortgeschützt** oder **Komprimierungsmethode N wird nicht unterstützt.**
4. Wählen Sie im Eintragsbereich **Herunterladen**. Ohne Inline-Darstellung nutzen Sie **Diese Datei herunterladen** auf der Ersatzkarte.
5. Lassen Sie den Browser die Antwort speichern. Der Download-Header nutzt das unveränderte letzte Pfadsegment als UTF-8-Dateinamen. Browser oder Betriebssystem können ihn anders bereinigen als dosya den Anzeigenamen. Vergleichen Sie die Größe in Byte und den Inhalt mit dem gewählten Eintrag.


### Bei abgelehntem Download

**That entry is a folder, not a file.** bedeutet, dass die nummerierte Zeile nun auf einen Ordner verweist. Öffnen Sie das Archiv erneut und wählen Sie eine Datei. 409 kennzeichnet verschlüsselte Einträge, 415 nicht unterstützte Komprimierung. Eine Ablehnung der Liste mit 413 bedeutet, dass die Ordnerstruktur das Verarbeitungsbudget überschritten hat. Laden Sie dann das ganze Archiv herunter und prüfen Sie es lokal.

Archivanfragen adressieren Einträge über ihren numerischen Verzeichnisindex statt über einen URL-Pfadnamen. Aus Anzeigenamen werden Steuer- und Bidi-Zeichen sowie `.`- oder `..`-Segmente entfernt. Der Index verhindert, dass präparierte Pfade einen anderen Servereintrag auswählen. Die Dateinamenregeln von Browser und Betriebssystem bestimmen das lokale Ziel. Wählen Sie einen isolierten Ordner und behandeln Sie die Daten weiterhin als nicht vertrauenswürdig.

## Erwartetes Ergebnis

Der Browser speichert den gewählten Eintrag unter dem Antwortdateinamen aus dem unveränderten letzten Archivpfadsegment. Die lokale Namensbereinigung kann den Namen auf dem Datenträger ändern. In dosya wird weder ein Ordner noch eine Datei hinzugefügt. Das gespeicherte Archiv und die Version bleiben unverändert. Löschen Sie eine nicht mehr benötigte lokale Kopie über das Betriebssystem.

## Weitere Anleitungen

- [Archiv vor dem Entpacken prüfen](/files/archive-preview)
- [Einen Archiveintrag in dosya speichern](/files/archive-save-entry)

