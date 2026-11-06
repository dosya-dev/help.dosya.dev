---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "de",
  "revision": 1,
  "title": "Nicht unterstützte Medien in der Desktop-App öffnen",
  "summary": "Kann die Desktop-Vorschau Mediendateien nicht darstellen, laden Sie sie herunter und öffnen Sie die Kopie in einer passenden App. Prüfen Sie, dass das Cloud-Objekt unverändert bleibt.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-15 lokal anhand von apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/OfficePreview.tsx und apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx geprüft. Medien-Downloads in Produktion wurden nicht wiederholt.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Desktop: nicht unterstützte Medien",
    "Desktop-Medienwiedergabe",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
Eine direkte Vorschau kann trotz intakter gespeicherter Datei scheitern. Laden Sie das Objekt über Dosya herunter und öffnen Sie die gespeicherte Kopie in einer App, die Codec oder Format unterstützt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Vier Schritte bei nicht unterstützten Desktop-Medien: Meldung der Ansicht lesen, Download wählen, Datei speichern, extern öffnen und prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Werten Sie eine nicht unterstützte Vorschau als Darstellungsgrenze. Nutzen Sie die heruntergeladene Datei als Prüfkopie. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Prüfen Sie Name, Endung, Größe und Workspace der Datei. Ihre Rolle muss `download_files` enthalten. Ohne diese Berechtigung können Sie die Datei nicht herunterladen, auch wenn Dateimetadaten sichtbar sind.

Die Ansicht kann **Keine Vorschau für diesen Dateityp. Laden Sie die Datei stattdessen herunter.** zeigen. Office-Konvertierung, Video- und Audiodekodierung haben eigene Ersatzmeldungen. Textdateien über 2 MiB bieten keine direkte Vorschau. Syntaxhervorhebung ist auf 300 × 1.024 UTF-16-Codeeinheiten begrenzt.

## Schritte

1. Öffnen Sie die Mediendatei in der Desktop-Dateiansicht. Notieren Sie die genaue Vorschau- oder Dekodierungsmeldung. Nehmen Sie nicht gleich beschädigte Dateidaten an.
2. Vergleichen Sie Endung und Größe mit dem Original oder dem Beleg zum erwarteten Dosya-Upload.
3. Wählen Sie **Herunterladen** und im Speichern-Dialog ein vertrauenswürdiges lokales Ziel.
4. Warten Sie auf **Heruntergeladen**. Notieren Sie den angezeigten Pfad und nutzen Sie bei Bedarf **Im Ordner anzeigen**.
5. Öffnen Sie die Kopie mit einer passenden lokalen App. Prüfen Sie den Medien-, Dokument- oder Textinhalt.
6. Kehren Sie zu Dosya zurück. Prüfen Sie, dass der ursprüngliche Cloud-Pfad und die Metadaten nach dem Download unverändert sind.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Referenz zu „Nicht unterstützte Medien in der Desktop-App öffnen“: Dosya-Desktop-Übersichtsseite." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Nicht unterstützte Medien in der Desktop-App öffnen“: Dosya-Desktop-Übersichtsseite. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein erfolgreicher Download erzeugt nur eine lokale Kopie und ändert das Cloud-Objekt nicht. Die Desktop-App bietet hierfür keine Aktion **Open with**. Externes Öffnen erfolgt nach dem Speichern.

## Erwartetes Ergebnis

Die lokale Kopie öffnet sich in einer passenden App und entspricht der erwarteten Datei. Das Cloud-Element bleibt am ursprünglichen Pfad, da der Download es weder verschiebt noch umbenennt oder löscht.

Bei **Download nicht möglich.** prüfen Sie `download_files`, freien Speicher auf dem Datenträger und die Verbindung. Scheitert die Datei auch in einer unabhängigen App, kann ein neuer Upload aus einem nachweislich intakten Original nötig sein.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Audio-Warteschlange verwalten](/files/audio-queue)

