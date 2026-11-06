---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "de",
  "revision": 1,
  "title": "Live Photo auf dem Mobilgerät ansehen",
  "summary": "Spielen Sie ein gepaartes Live Photo mobil durch Antippen oder genau 400 ms Halten ab. Beachten Sie die stumme Einzelwiedergabe und den fehlenden Paarkontext.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts und apps/mobile/src/files/FileRow.tsx geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Live Photo mobil ansehen",
    "Mobile Medienansicht",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
Dosya zeigt ein Live Photo nur, wenn der Dateilisteneintrag das Begleitvideo des Standbilds benennt. Das Standbild erscheint sofort; die Videoebene wird nur während der Wiedergabe eingeblendet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Live Photo ansehen: Live-Markierung in Files, Standbild, 400 ms gedrückt halten oder LIVE antippen, stumme Bewegung und Paarprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Live Photo ansehen: Öffnen Sie das Standbild aus der Dateiliste, prüfen Sie **Live**, halten Sie 400 ms gedrückt oder tippen Sie auf **LIVE**. Sehen Sie die stumme Bewegung an und prüfen Sie das Paar. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Rasteransicht versteckt das Begleitvideo unter dem Standbild. Die Listenansicht zeigt am Standbild **Live** und direkt darunter einen eingerückten Eintrag **Live Photo-Video**.

## Schritte

1. Öffnen Sie **Dateien** im gewünschten Workspace und suchen Sie ein Standbild mit **Live**.
2. Öffnen Sie es aus dieser Liste, damit die Dateiansicht seine Begleitvideo-ID erhält.
3. Warten Sie auf das Standbild. Drücken und halten Sie es dann 400 Millisekunden.
4. Halten Sie es weiter gedrückt, um die stumme Bewegung zu sehen. Das Loslassen pausiert sofort.
5. Alternativ wird beim Antippen von **LIVE** die Bewegung einmal von Beginn an abgespielt.
6. Prüfen Sie in der Listenansicht, ob Standbild und **Live Photo-Video**-Eintrag das erwartete Paar bilden.

### Wiedergabeverhalten

Die Bewegung ist stumm, läuft ohne Schleife und beginnt jedes Mal bei null. Am Ende kehrt der native Player automatisch zum Standbild zurück. Das Video nutzt `contain`; weder Standbild noch Bewegung werden zum Füllen der Fläche beschnitten.

Beim Öffnen einer Datei per Deep-Link, Benachrichtigung oder Suchergebnis kann der Paarkontext der Ordnerliste fehlen. Dann enthält der Detailendpunkt kein `live_video_id`. Dosya zeigt deshalb eine normale Bildansicht, selbst wenn der Server anderswo ein Paar kennt.

### Fehlende oder falsche Bewegung

Fehlen **Live** und Begleitvideoeintrag, prüfen Sie beide Dateien im Workspace und öffnen Sie das Standbild aus der Ordnerliste. Ein separat hochgeladenes Kurzvideo genügt nicht; die API muss die Datei-IDs gepaart haben.

Beim Verschieben des Standbilds aus der Dateiansicht in den Papierkorb fragt die App **Foto löschen?** und **Auch das Live-Photo-Video löschen?** Wählen Sie bewusst **Video behalten** oder **Beide löschen**. Diese Löschwahl ist unabhängig von der Wiedergabe.

## Erwartetes Ergebnis

Das Standbild öffnet sich sofort. Durch 400 ms langes Gedrückthalten oder Antippen von **LIVE** wird die Begleitbewegung einmal stumm abgespielt. Loslassen oder Wiedergabeende führt zum Standbild zurück. Ungepaarte oder kontextlose Aufrufe bleiben normale Bildvorschauen.

## Verwandte Anleitungen

- [Medienvorschau nutzen](/files/media-preview-controls)
- [Mobil herunterladen](/files/mobile-download-file)
