---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "de",
  "revision": 1,
  "title": "Videodauer und Dateidetails prüfen",
  "summary": "Prüfen Sie die Dauer nach dem Laden im mobilen Player und vergleichen Sie sie mit der Zeitachse. Unterscheiden Sie Dekodierermetadaten von gespeicherten Dateidetails.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts und apps/mobile/src/files/download.ts geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "Videodauer prüfen",
    "Medienmetadaten prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
Die Videodauer in der mobilen Ansicht von dosya stammt vom aktiven Player, sobald der Medienstatus geladen ist. Sie ist kein gespeichertes Dauerfeld im allgemeinen Dateidatensatz.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Dunkle vierstufige Darstellung mit Videodatei, Vorschauaktionen, Dauervergleich, Wiedergabeprüfung und Aktualisieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Karten zeigen: Video öffnen, Dauer, Dateigröße und Format vergleichen, einen kontrollierten Abschnitt abspielen und das Ergebnis erneut öffnen. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Wertevergleich**

Prüfen Sie den genauen Namen, die Größe und die aktuelle Version. Erstellungs- und Änderungszeit sind Datumswerte, keine Wiedergabelängen. Mobil erhält die Ansicht eine signierte Medien-URL. Der native Player oder die VLC-Alternative melden die Dauer, sofern die Plattform den Inhalt dekodieren kann.

## Schritte

1. Öffnen Sie das Video unter **Dateien** in der mobilen dosya-App. Warten Sie auf das erste Bild und die Steuerelemente für die Wiedergabe. Lesen Sie die Dauer nicht schon während des anfänglichen Ladens ab.
2. Lesen Sie die Dauer in der Metadatenzeile ab, sobald ein positiver Wert erscheint. Vergleichen Sie sie mit dem Ende der Zeitachse.
3. Springen Sie nahe ans Ende und spielen Sie einen kurzen Abschnitt ab. So prüfen Sie, dass Dauer und abspielbare Zeitachse dieselbe aktuelle Version beschreiben.
4. Vergleichen Sie in den Dateidetails Name, gespeicherte Größe in Bytes, Typ und Version. Erwarten Sie dort keine vom Dekodierer ermittelte Dauer.
5. Kann die Plattform das Video nicht dekodieren, nutzen Sie die erlaubte Speicheraktion. Prüfen Sie die lokale Kopie in einem kompatiblen Player. Speichern erzeugt eine separate Gerätekopie und ändert die Cloud-Datei nicht.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Browser-Bildvorschau mit Campaign overview.png und geöffnetem Details-Bereich." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt allgemeine Vorschau und Details. Die Videodauer liefert der mobile Player nach Dekodierungsbeginn. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn die Dauer nie erscheint**

Eine langsame Verbindung, eine abgelaufene Medienfreigabe, ein nicht unterstützter Codec oder Dekodierungsfehler können das Laden verhindern. Mobil wartet die Ansicht 15 Sekunden auf das erste Bild, bevor **Wird noch geladen** erscheint. Testen Sie mit stabiler Verbindung und prüfen Sie den Zugriff auf die entsperrte aktuelle Version.

Eine erkannte Endung garantiert nicht, dass das Gerät den Codec unterstützt. Die abgebildete Browser-Vorschau zeigt allgemeine Dateimetadaten. Lesen Sie die Dauer für diese Prüfung in der mobilen Wiedergabeansicht ab.

## Erwartetes Ergebnis

Der Player meldet eine endliche Dauer, die zur Zeitachse des aktuellen Videos passt. Die Prüfung ändert die Cloud-Datei nicht und erzeugt keine neue Version.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateidetails ansehen](/files/file-details)

