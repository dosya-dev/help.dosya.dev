---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Mediathek in CarPlay durchsuchen",
  "summary": "Durchsuchen Sie Audio im aktiven Workspace über Apple CarPlay. Beachten Sie bis zu 20 Verlaufseinträge, Ordnerseiten mit 100 Elementen, Tiefengrenzen und Telefonhilfe.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts und apps/mobile/app.config.ts geprüft. Produktions-CarPlay nicht im Fahrzeug getestet. Begrenzte Verlaufskorrektur am 2026-10-23 anhand von apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts und apps/mobile/src/incar/browseScreen.test.ts geprüft: aktuelle und letzte Titel stehen in der Hauptliste, ohne eigenes Recent-Bedienelement. Verlauf startet bei null. Continue Listening übergibt die gespeicherte Position. Bisheriges vollständiges Prüfdatum und Aufnahmen behalten ihren ursprünglichen Umfang. Keine CarPlay-Hardware oder Produktionsdienste verwendet.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay-Mediathek durchsuchen",
    "Audiowiedergabe im Auto",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
Die CarPlay-Integration erfordert iOS 15.1 oder neuer und einen mit `DOSYA_CARPLAY=1` erstellten dosya-iOS-Build. Standard-Produktionsbuilds enthalten die Integration nicht, solange Apples beschränktes CarPlay-Audio-Entitlement fehlt. Ohne entsprechend freigeschalteten Build erscheint dosya daher nicht im Fahrzeugdisplay.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="CarPlay mit freigeschaltetem Audio-Entitlement: dosya-Anzeige prüfen, aktiven Workspace öffnen, entsperrten Titel wählen und die native Now Playing-Ansicht prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CarPlay mit freigeschaltetem Audio-Entitlement: Prüfen Sie, ob dosya erscheint. Öffnen Sie den aktiven Workspace, wählen Sie entsperrtes Audio und prüfen Sie die native Now-Playing-Ansicht. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Vor dem Start

- Prüfen Sie zuerst, ob der installierte dosya-Build in CarPlay erscheint. Melden Sie sich dann auf dem iPhone an, wählen Sie den Workspace und verbinden Sie das iPhone im Stand mit dem Fahrzeug.
- Die Mediathek im Auto ist schreibgeschützt. Dateien werden weder hochgeladen noch verschoben, umbenannt, geteilt oder gelöscht.
- Nur Audiodateien mit `lock_mode` gleich `none` sind abspielbar. Ordner können auch ohne geeignetes Audio erscheinen.

## Schritte

1. Öffnen Sie dosya, sofern es im CarPlay-Display erscheint. Ohne Anmeldung wird in der Hauptliste **Öffnen Sie dosya auf Ihrem iPhone, um sich anzumelden.** angezeigt.
2. Wählen Sie gegebenenfalls **Weiterhören**, um die aktuelle Datei dieses Workspace an der gespeicherten Position fortzusetzen.
3. Prüfen Sie die Verlaufszeilen oben in der Hauptliste. Eine eigene Verlaufsseite oder -schaltfläche gibt es nicht. Das Gerät speichert bis zu 20 letzte Einträge über alle Workspaces und zeigt nur Einträge aus dem aktiven Workspace. Eine Verlaufszeile startet bei `0:00`. **Weiterhören** setzt das aktuelle Element an der gespeicherten Position fort.
4. Öffnen Sie einen Ordner, um seine direkten Unterelemente anzuzeigen. Eine Anfrage lädt eine Seite mit höchstens 100 Elementen. Eine Audiozeile reiht geeignete Audio-Nachbardateien dieser geladenen Ebene ein und startet den gewählten Titel.
5. Nutzen Sie die native Ansicht **Now Playing**. dosya öffnet sie während der Wiedergabe oder beim Puffern einer Auswahl.
6. Beachten Sie die Navigationstiefe. Nach der Hauptliste und drei geöffneten Ordnerebenen zeigt die nächste Ansicht **Zu viele Ordnerebenen. Öffnen Sie diesen Ordner auf Ihrem iPhone.** an.


### Wieder zugreifen

Bei Antwort 401 erscheint **Verbinden Sie Ihr iPhone erneut, um weiter zu stöbern.** Andere Listenfehler zeigen **Dateien konnten nicht geladen werden. Prüfen Sie Ihre Verbindung.** Melden Sie sich im Stand neu an oder stellen Sie die Telefonverbindung wieder her. Öffnen Sie dann die CarPlay-Ansicht erneut.

Gelöschte oder unzugängliche Verlaufstitel lassen sich nicht öffnen; eine Meldung erscheint nicht. Die App protokolliert dies nur. Prüfen Sie den Titel unter **Dateien** am Telefon. Wählen Sie einen anderen. Abmelden löscht den lokalen Verlauf.

## Erwartetes Ergebnis

In einem freigeschalteten Build gelangt das gewählte entsperrte Audio mit geeigneten Nachbardateien seiner geladenen Ordnerebene in die native Wiedergabe. Durchsuchen und Abspielen ändern die Cloud-Mediathek nicht.

## Weitere Anleitungen

- [Gesicherte Dateien mobil durchsuchen](/files/mobile-browse-files)
- [Medien in der Vorschau öffnen](/files/media-preview-controls)
