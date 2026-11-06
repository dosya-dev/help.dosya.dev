---
{
  "articleId": "hc-carplay-voice",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Audio mit Sprache steuern",
  "summary": "Suchen Sie mit Siri eine eindeutige dosya-Audiodatei. Beachten Sie aktiven Workspace, Mehrdeutigkeit, fehlende Treffer, Kaltstart und Grenzen der sicheren Bedienung.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts und apps/mobile/app.config.ts geprüft. Produktions-Siri-Erkennung nicht im Fahrzeug getestet.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay-Sprachsteuerung",
    "Audiowiedergabe im Auto",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Siri-Medien-Intents sind nur in einem mit `DOSYA_CARPLAY=1` erstellten dosya-iOS-Build enthalten. Standard-Produktionsbuilds lassen sie ohne Apples beschränktes CarPlay-Audio-Entitlement weg. Im freigeschalteten Build übergibt die Schnittstelle gesprochenen Medien-, Künstler- oder Albumtext an die Suche im aktiven Workspace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Freigeschalteter Siri-Ablauf: dosya-Medien-Intents prüfen, eine eindeutige entsperrte Audiodatei anfragen und den Titel in der nativen Now Playing-Ansicht kontrollieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie, welche dosya-Medien-Intents verfügbar sind, fordern Sie einen eindeutigen entsperrten Audiotitel an und prüfen Sie ihn in der nativen Ansicht **Now Playing**. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Vor dem Start

- Prüfen Sie die Siri-Medienintegration des installierten dosya-Builds. Melden Sie sich auf dem iPhone an, bevor Sie es mit dem Fahrzeug verbinden, und wählen Sie den richtigen Workspace.
- Wählen Sie einen eindeutigen Audionamen oder einen Teil des Pfads. Entscheidend ist die dosya-Suche; Künstler- oder Album-Tags, die der Browser ausliest, werden nicht semantisch abgeglichen.
- Üben Sie im Stand. Der JavaScript-Handler bietet bei Mehrdeutigkeit weder eine sichtbare Auswahl noch eine gesprochene Hilfe zur Wiederherstellung.

## Schritte

1. Prüfen Sie das Audio am Telefon unter **Dateien**. Notieren Sie einen markanten Teil des gespeicherten Namens.
2. Rufen Sie im freigeschalteten Build Siri zur Medienwiedergabe in dosya auf und sprechen Sie Ihre Anfrage. Der genaue Wortlaut hängt von der Siri-Sprache und dem verfügbaren App-Vokabular ab.
3. dosya stellt die mobile Sitzung wieder her und liest den zuletzt aktiven Workspace. Bei einem Kaltstart wartet die Anfrage auf den JavaScript-Handler. Bei laufender App trifft sie als Ereignis ein.
4. Die Suche filtert Dateien nach Audio, nicht nach Sperren. Bei genau einer Audiodatei ohne Ordner fordert dosya eine Einzeltitel-Warteschlange unter **Suchergebnisse** an. Abspielbare, entsperrte Dateien starten. Gesperrte oder anderweitig ungeeignete Treffer werden beim Aufbau entfernt, starten nicht und können **Diese Datei lässt sich nicht abspielen.** anzeigen.
5. Prüfen Sie den gewünschten Titel in der nativen Ansicht **Now Playing**. Wenn nichts zu hören ist, prüfen Sie zuerst am Telefon, ob der Titel gesperrt ist oder die Wiedergabe abgelehnt wurde. Bestätigen Sie dann den Workspace und präzisieren Sie bei einem mehrdeutigen Ergebnis die Anfrage.


### Kein Treffer, Mehrdeutigkeit und Fehler

Ohne Datei- oder Ordnertreffer startet nichts. Eine sichtbare Erklärung fehlt. Eine eindeutige, aber gesperrte oder anderweitig nicht abspielbare Audiodatei kann **Diese Datei lässt sich nicht abspielen.** anzeigen, obwohl die Sprachverarbeitung nach dem Startauftrag intern `played` zurückgibt. Suchfehler stehen nur im App-Protokoll. Mehrere Dateien oder bereits ein Ordner neben einer Datei gelten als mehrdeutig und starten ebenfalls nichts. Eine leere Anfrage, ein fehlender Workspace oder eine abgemeldete Sitzung führen zu keiner Aktion.

Mit Sprachaktionen lassen sich Audiodateien weder umbenennen noch verschieben, löschen oder bearbeiten. Eine Umbenennung für eindeutigere Namen ist ein eigener, bleibender Vorgang und kann Links oder die Zusammenarbeit beeinträchtigen. Testen Sie mit einem eindeutig benannten Element, bevor Sie Produktionsnamen ändern.

## Erwartetes Ergebnis

Im freigeschalteten Build startet eine eindeutige, abspielbare und entsperrte Audiodatei in einer Einzeltitel-Warteschlange. Mehrdeutige, leere, abgemeldete, erfolglose, gesperrte oder anderweitig nicht abspielbare Ergebnisse müssen am Telefon geprüft werden.

## Weitere Anleitungen

- [CarPlay-Mediathek durchsuchen](/files/carplay-browse-library)
- [Gesicherte Dateien mobil durchsuchen](/files/mobile-browse-files)
