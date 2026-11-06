---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "de",
  "revision": 1,
  "title": "Bild mobil vergrößern und verschieben",
  "summary": "Betrachten Sie auf dem Mobilgerät das ganze Bild. Beachten Sie: Zweifingerzoom und Verschieben fehlen. Für Details nutzen Sie Herunterladen oder Teilen über… und eine andere App.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht. Gezielte Fußleistenprüfung am 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 nutzt ringLabel aus apps/mobile/src/files/downloadModel.ts:171; die Aktion der ruhenden Bildansicht heißt Download. ImageStage hat keinen eigenen Save-Ersatz. Verhalten unverändert.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobiles Bild vergrößern und verschieben",
    "Mobile Medienansicht",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
Die mobile Bildansicht passt mit `contain` das gesamte Bild ein. Zweifingerzoom und Verschieben durch Ziehen stehen nicht zur Verfügung. Diese Gesten können deshalb in Dosya keine weiteren Details zeigen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Mobile Bildprüfung: vollständig eingepasste Vorschau, Bedienelemente antippen und ausblenden, fehlender Zweifingerzoom, Download oder Share via und Prüfung in anderer App." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Bildprüfung: Öffnen Sie die eingepasste Vorschau, blenden Sie Bedienelemente für mehr Platz aus und beachten Sie die Zoomgrenze. Exportieren Sie, wenn erlaubt, und prüfen Sie Details anderswo. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Nach erfolgreichem nativem Laden zeigt die Ansicht die tatsächlichen Pixelmaße. Unbeschränkte Bilder können im Datenträger-Cache liegen; bei reinem Lesezugriff und vollständiger Sperre wird nur Arbeitsspeicher genutzt.

## Schritte

1. Öffnen Sie das Bild und prüfen Sie Dateiname, Typ, Größe und Sperrmarkierung.
2. Warten Sie auf das Ende der Ladeanzeige und lesen Sie die gemessenen Maße in den Metadaten.
3. Tippen Sie einmal auf die Bildfläche. Obere und untere Bedienleisten verschwinden; die Einpassung nutzt die größtmögliche Fläche.
4. Verlassen Sie sich nicht auf Zweifinger- oder Ziehgesten. Der veröffentlichten Ansicht fehlen Zoom- und Verschiebesteuerung.
5. Bei erlaubten Downloads nutzen Sie **Herunterladen** oder **Mehr** → **Teilen über…**. Öffnen Sie die lokale Kopie in einer Foto-App mit Detailzoom.
6. Vergleichen Sie Details mit Originaldateiname und Maßen, bevor Sie eine Aktion an der Cloud-Datei ausführen.

### Wenn sich das Bild nicht dekodieren lässt

Die Ansicht unterscheidet Übertragungsfehler und fehlenden Dekodierer. Nach erfolglosem Byteabruf bietet sie **Wiederholen**. Speichern Sie nicht dekodierbare Dateien und öffnen Sie sie in einer geeigneten App, statt es wiederholt zu versuchen. Unter Android kann etwa TIFF- oder ältere HEIC-Dekodierung fehlen, obwohl Dosya den Dateityp als Bild erkennt.

**Nur ansehen** deaktiviert bewusst Herunterladen und Teilen über…. Eine verkleinerte Vorschau kann trotzdem erscheinen; Screenshots bleiben möglich. Ein vollständig gesperrtes Bild muss vor der Bereitstellung seiner Bytes entsperrt werden.

### Wischen navigiert zwischen Dateien

Wurde das Bild aus einer Ordnerliste geöffnet, wechselt horizontales Wischen zu Nachbardateien. Es verschiebt nicht das aktuelle Bild. Bilder auf beiden Seiten können vorgeladen werden; nur die aktive Seite lädt ihre volle Ansicht. Prüfen Sie im unteren Detailbereich oder am Dateinamen, welche Datei aktuell ist.

## Erwartetes Ergebnis

Dosya zeigt das ganze Bild unbeschnitten und nach erfolgreicher Dekodierung seine Maße. Detailzoom braucht eine externe Ansicht nach erlaubtem Herunterladen oder Teilen über…. Eingeschränkte Dateien bleiben ohne Exportsteuerung sichtbar.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Mobil herunterladen](/files/mobile-download-file)
