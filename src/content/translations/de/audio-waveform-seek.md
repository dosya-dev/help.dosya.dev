---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "de",
  "revision": 1,
  "title": "Mit der Wellenform durch Audio spulen",
  "summary": "Klicken oder ziehen Sie auf der Wellenform im Browser. Nutzen Sie Sprünge um fünf Sekunden und die Zeitvorschau. Beachten Sie die 80-MiB-Analysegrenze und den Ersatzregler.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx und packages/audio-player/src/peaks/extract.ts geprüft. Produktive Wellenformbedienung nicht erneut getestet.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "Audio mit Wellenform spulen",
    "Erweiterte Audiowiedergabe",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
Die Wellenform im Web ordnet horizontale Positionen der Titeldauer zu. Die Analyse liefert 900 Spitzenwerte. Das Canvas passt sie an die Balkenzahl an, die sich aus seiner Breite ergibt. Zeitbezogene Kommentartasten liegen in einer separaten Zeile darüber.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Mit der Wellenform spulen: Zeitvorschau beim Bewegen des Zeigers ablesen, klicken oder ziehen, Pfeilsprünge um fünf Sekunden testen und neue Wiedergabezeit prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mit der Wellenform spulen: Zeitvorschau beim Bewegen des Zeigers ablesen, klicken oder ziehen, Pfeilsprünge um fünf Sekunden testen und neue Wiedergabezeit prüfen. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Vor dem Start

- Warten Sie auf die dem Browser bekannte Mediendauer.
- Die Analyse lädt die ganze Rohdatei nur bis einschließlich 80 MiB gespeicherter Größe.
- Senken Sie vor Sprüngen in unbekannte Abschnitte die Lautstärke.

## Schritte

1. Öffnen Sie eine unterstützte Audiodatei und suchen Sie die Wellenform unter den Titelangaben.
2. Bewegen Sie den Zeiger darüber. Die eingeblendete Zeitangabe zeigt die Position dieses horizontalen Punkts.
3. Klicken Sie gezielt einmal. Vergleichen Sie die neue Position mit dem verstrichenen `mm:ss`-Wert.
4. Ziehen Sie über die Wellenform und lassen Sie am gewünschten Zeitpunkt los.
5. Fokussieren Sie die Wellenform. Pfeil links/rechts springt um 5 Sekunden. Ziele bleiben zwischen null und der Titeldauer.
6. Wählen Sie gegebenenfalls eine Kommentartaste darüber, um zur gespeicherten Millisekunde zu springen und den Kommentar zu öffnen.


### Darstellung und Ersatzregler

Die Analyse dekodiert mit 8 kHz und reduziert auf 900 Werte. Das Canvas nutzt je neuem Werteabschnitt das Maximum für die breitenabhängige Balkenzahl. Erfolgreiche Daten werden nach Datei-ID und Version zwischengespeichert. Die Balken wachsen über 620 ms auf ihre volle Höhe. Bei reduzierter Bewegung erscheinen sie sofort.

Bei mehr als 80 MiB oder Abruf-/Dekodierungsfehlern erscheint der einfache **Spulen**-Regler. Ist die Dauer bekannt, lässt sich damit weiterhin spulen. Die Audiowiedergabe wartet dabei nicht auf einen serverseitigen Wellenformauftrag. Die Analyse läuft vollständig im Browser.

Spulen, Kommentarwahl und Spitzenwert-Cache erzeugen keine Version und ändern keine Bytes. Eine später hochgeladene Version erhält einen eigenen Cacheschlüssel.

## Erwartetes Ergebnis

Position und verstrichene Zeit wechseln zu dem Zeitpunkt, den Sie per Klick, Ziehen, Tastendruck oder Kommentarwahl gewählt haben. Ohne Spitzenwerte steht die unterstützte Spulfunktion über den Ersatzregler bereit.

## Weitere Anleitungen

- [Mediendateien in der Vorschau öffnen](/files/media-preview-controls)
- [Nicht verfügbares Spulen prüfen](/files/audio-troubleshoot-seek-unavailable)
