---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen unterstützten Archiveintrag in der Vorschau ansehen",
  "summary": "Prüfen Sie bei einem geeigneten Archiveintrag Pfad, Komprimierung, Größe und Darstellungsgrenzen. Nutzen Sie die Vorschau, ohne das Cloud-Originalarchiv zu ändern.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts und apps/api/src/lib/container/refusals.ts geprüft. Das Vorschauverhalten im Produktivbetrieb wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "Unterstützter Archiveintrag in der Vorschau",
    "Archivprüfung und Entpackdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosya zeigt gewählte Einträge direkt aus ZIP oder unterstützten Datenträgerabbildern in der Vorschau. Dabei wird ein Eintrag gelesen, das Archiv aber nicht in den Cloud-Speicher entpackt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Archiveintragsvorschau: geeignete Store- oder Deflate-Dateizeile wählen, Pfad und Größe prüfen, passende Darstellung öffnen und Quellcontainer unverändert lassen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Archiveintragsvorschau: geeignete Store- oder Deflate-Dateizeile wählen, Pfad und Größe prüfen, passende Darstellung öffnen und Quellcontainer unverändert lassen. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Wählen Sie eine unverschlüsselte Datei. ZIP-Einträge müssen Store (0) oder Deflate (8) nutzen. Andere Komprimierungsverfahren bleiben sichtbar, aber unzugänglich.
- Die Eintragsanfrage nutzt dieselbe Prüfung zum Ansehen wie das Archiv, einschließlich übergeordneter Sperren und ausgeblendeter Pfade.
- Bilder, PDF, Video, Audio und erkannter Text werden unterstützt. Bei Medien hängt die Verfügbarkeit auch von der Dekodierung durch den Browser ab.

## Schritte

1. Öffnen Sie das Archiv unter **Dateien** und klappen Sie **Archivinhalte** bis zum richtigen Ordner auf.
2. Wählen Sie die Dateizeile mit passendem Pfad und unkomprimierter Größe.
3. Die Zeile darf weder ein Schloss noch ein Symbol für nicht unterstützte Komprimierung zeigen. Laden Sie andernfalls den ganzen Container herunter und nutzen Sie ein vertrauenswürdiges lokales Werkzeug.
4. Warten Sie auf den rechten Bereich. Bilder, PDF-, Audio- und Videodaten öffnen die passende Ansicht. Bei erkannten Textdateinamen erscheint die Textansicht.
5. Vergleichen Sie vor **Herunterladen** oder **In dosya speichern** die Vorschau mit der gewählten Zeile.


### Vorschaugrenzen und Abhilfe

Text wird nur bis 2 MiB für die Inline-Vorschau abgerufen. Auch dann zeigt die Darstellung höchstens 200.000 Zeichen und meldet **Die ersten 200.000 Zeichen werden angezeigt. Laden Sie die Datei herunter, um den Rest zu sehen.** Die Texterkennung nutzt Dateinamen oder Endung, da die Archivvorschau keinen MIME-Wert übergibt.

Größere geeignete Einträge zeigen **Zu groß für die Vorschau in der App (size).** mit **Diese Datei herunterladen**. Auch bei nicht unterstützten Inhaltstypen erscheint die Download-Karte. **Eintrag ließ sich nicht öffnen.** bedeutet, dass sich der Eintrag nicht abrufen ließ. Öffnen Sie den Container erneut, um den Index zu erneuern. Prüfen Sie, ob weiterhin dieselbe Dateiversion geöffnet ist.

Passwortgeschützte Einträge werden mit 409 abgelehnt. Nicht unterstützte Komprimierung ergibt 415 samt Verfahrensname. Fehlerhafte oder geänderte Container können 422 liefern, obwohl die äußere Datei weiterhin existiert.

## Erwartetes Ergebnis

Der Vorschaubereich zeigt den per Index gewählten Eintrag mit bereinigtem Namen und Größe. Das Archiv bleibt Byte für Byte unverändert. Eine eigenständige dosya-Datei entsteht erst, wenn Sie später **In dosya speichern** wählen.

## Weitere Anleitungen

- [Archiv vor dem Entpacken prüfen](/files/archive-preview)
- [Einen Archiveintrag speichern](/files/archive-save-entry)

