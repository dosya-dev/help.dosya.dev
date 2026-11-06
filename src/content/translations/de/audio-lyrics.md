---
{
  "articleId": "hc-audio-lyrics",
  "locale": "de",
  "revision": 1,
  "title": "Synchronisierten oder eingebetteten Liedtext anzeigen",
  "summary": "Lesen Sie eingebetteten MP3-Liedtext in dosya. Unterscheiden Sie LRC-Zeitmarken von einfachen Zeilen und klären Sie, warum Liedtext fehlt, ohne die Audiodatei zu ändern.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx und packages/audio-player/src/tags/id3.ts geprüft. Keine produktiven Audiotags geändert und keine Aktion in Produktion ausgeführt.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Audio-Liedtext",
    "Medien- und Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
Der Webplayer liest die ersten 262.144 Bytes der gespeicherten Audiodatei mit einer Bereichsabfrage. Bei MP3 kann er einen ID3-USLT-Frame oder einen als Liedtext bezeichneten TXXX-Frame auslesen. dosya sucht im Ordner nicht nach einer separaten LRC-Datei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="Vorgehen für eingebetteten Liedtext: 256-KiB-Tagabfrage, bedingte Registerkarte Lyrics, zeitgesteuerte Hervorhebung und einfache Textanzeige." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie die Registerkarte Lyrics nur, wenn sie für die aktuelle Datei erscheint. dosya blendet sie aus, wenn kein unterstützter Liedtext-Tag gefunden wurde. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie MP3 mit eingebettetem Liedtext. Der gemeinsame Parser erkennt ID3 am Dateianfang oder anhand der MP3-Endung. MP4/M4A liefert derzeit Titel, Interpret, Album, Dauer und Coverbild, aber keinen Liedtext.
- Der Liedtext muss im Tag-Kopf der Audiodatei selbst liegen. Der Webviewer lädt keine benachbarte Datei wie song.lrc.
- Beim Lesen werden keine Änderungen vorgenommen. Liedtext wird weder hochgeladen noch bearbeitet oder an einen externen Suchdienst gesendet.

## Schritte

1. Öffnen Sie die MP3 unter **Dateien** und warten Sie die Tagabfrage ab. Ohne Titelmetadaten nutzt der Player den Dateinamen.
2. Suchen Sie neben **Als Nächstes** nach **Liedtext**. Die Registerkarte erscheint nur bei mindestens einer nicht leeren Liedtextzeile im Tag.
3. Wählen Sie **Liedtext** und starten Sie die Wiedergabe. Für zeitmarkierten Text werden führende **[mm:ss]**, **[mm:ss.xx]** oder **[mm:ss:xxx]** unterstützt, auch mehrere Zeitstempel je Zeile.
4. Prüfen Sie, ob die aktuelle Zeile beim Erreichen der Zeitmarke fett wird. Sie wird durch sanftes Scrollen zentriert; bei reduzierter Bewegung springt die Ansicht ohne Animation dorthin.
5. Prüfen Sie bei Text ohne nutzbare Zeitmarken die Reihenfolge aller nicht leeren Quellzeilen. Sie bleiben statisch, da nutzbare Zeitmarken fehlen.
6. Wechseln Sie den Titel und prüfen Sie erneut. Enthält er keinen Liedtext, schließt sich die Registerkarte des vorherigen Titels automatisch.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Dateiansicht zum Prüfen des aktiven Audiodateinamens vor dem Lesen des eingebetteten Liedtexts." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie Liedtext dem aktiven Dateinamen zu. Jeder Titel lädt und verarbeitet seine eigenen Tags. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn kein Liedtext erscheint

Fehlt die Registerkarte, enthielten die ersten 256 KiB keinen unterstützten, nicht leeren Liedtext, die Tagabfrage scheiterte oder der Containerparser liefert keinen Liedtext. Metadatenköpfe wie **[ar:...]** und leere Zeilen mit Zeitstempel werden verworfen. Zeitstempel nach normalem Text gelten als Text, nicht als Zeitmarken.

Das Feld kennt den Zustand **Kein Liedtext in dieser Datei**. Ohne verarbeitete Zeilen blendet der Player Liedtext aber meist aus. Wiedergabe und Warteschlange laufen weiter. Laden Sie zum Prüfen oder Ergänzen der Tags das Original herunter und öffnen Sie einen Tag-Editor. Externe Änderungen müssen als neue Version hochgeladen werden, um hier zu erscheinen.

## Erwartetes Ergebnis

Ein unterstützter eingebetteter Tag erzeugt Liedtext für diesen Titel. Zeilen mit Zeitmarken folgen der Wiedergabe. Einfache Zeilen bleiben lesbar. Fehlende Metadaten unterbrechen die Audiowiedergabe nicht und ändern die gespeicherte Datei nicht.

## Weitere Anleitungen

- [Steuerung der Medienvorschau](/files/media-preview-controls)
- [Dateien in der Vorschau öffnen](/files/preview-files)
