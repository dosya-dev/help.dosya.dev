---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "de",
  "revision": 1,
  "title": "Wiedergabe im Auto steuern",
  "summary": "Steuern Sie aktives dosya-Audio über CarPlay. Erfahren Sie, wie Warteschlange und Metadaten funktionieren und wie Sie Streaming- oder Sitzungszugriffsfehler sicher im Stand klären.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts und apps/mobile/src/player/metadata/triggers.ts geprüft. Produktions-Fahrzeugsteuerung nicht ausgeführt.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay-Wiedergabe steuern",
    "Audiowiedergabe im Auto",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlay nutzt Apples gemeinsame native Wiedergabeansicht für eine aktive dosya-Audiositzung. dosya liefert Warteschlange und Metadaten. Das Fahrzeug bestimmt die Anordnung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="CarPlay Now Playing mit aktuellen Audio-URLs, Wiedergabebefehlen, Metadaten und einem Wiederholungsversuch vor dem Überspringen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie, wie ein Cloud-Titel in die native Warteschlange gelangt. Nutzen Sie die Fahrzeugbefehle, während dosya URLs und Metadaten ermittelt. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wiedergabeverhalten

Dies gilt nur für iOS mit Apples CarPlay-Audio-Entitlement. Die Ansicht öffnet bei Wiedergabe oder Pufferung. dosya deaktiviert ihre Schaltflächen **Up Next** und Album/Künstler.

Der Dienst bietet Start, Pause, Titel- und Positionswechsel. Der Fernbefehl „Nächster Titel“ springt am Ende einer gefüllten Warteschlange wieder zum Anfang. Aktueller und nächster Titel haben gültige URLs, spätere bei Bedarf. Ordnerwarteschlangen enthalten höchstens 500 entsperrte Audiodateien.

Titel, Künstler, Coverbild, Fortschritt und Wiedergabestatus werden über die native Medienzentrale angezeigt. Als Ersatz dienen der Dateiname ohne Endung sowie der Ordner- oder Quellenname. ID3- oder MP4-Tags im Cache können Titel, Künstler und Coverbild ersetzen.

## Schritte

1. Parken Sie, verbinden Sie das iPhone und öffnen Sie **dosya**.
2. Wählen Sie entsperrtes Audio und warten Sie die Pufferung ab.
3. Öffnen Sie die Wiedergabeansicht und prüfen Sie den Titel.
4. Testen Sie Pause, Start und Positionswechsel, wenn sichtbar.
5. Wählen Sie bei mehreren Titeln den nächsten. Prüfen Sie Ton und Metadaten.
6. Legen Sie das Handy vor der Fahrt weg.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Telefon-Dateivorschau zum Prüfen der Quelle bei unerwarteten CarPlay-Audiometadaten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Quelle am Telefon, wenn CarPlay einen Ersatzdateinamen zeigt oder den erwarteten nächsten Titel nicht erreicht. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Fahrzeug und das iPhone steuern dieselbe native Wiedergabesitzung. Wiedergabebefehle ändern die Warteschlange, nicht die Cloud-Dateien.

Bei Fehler ermittelt dosya eine neue URL und versucht einmal an der bisherigen Position erneut. Scheitert dies, zeigt das Telefon **„title“ übersprungen: nicht abspielbar.** und geht soweit möglich weiter. Audio im Cache kann einen Ausfall überstehen. Ungepufferte Titel benötigen Zugriff.

## Fehlerbehebung

- **Die Wiedergabeansicht öffnet nicht.** Starten Sie zuerst Audio.
- **Up Next fehlt.** dosya deaktiviert es ausdrücklich.
- **Nur ein Dateiname erscheint.** Lassen Sie Cache und Tag-Auslesen fertig werden.
- **dosya fehlt im Auto.** Prüfen Sie einen freigeschalteten iOS-Build und unterstütztes CarPlay. Android Auto ist hier nicht implementiert.

## Weitere Anleitungen

- [Medienvorschau steuern](/files/media-preview-controls)
- [Dateien mobil durchsuchen](/files/mobile-browse-files)
