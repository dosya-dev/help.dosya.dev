---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "de",
  "revision": 1,
  "title": "Live Photos und Bewegungsfotos sichern",
  "summary": "Sichern Sie Live Photos und Bewegungsfotos, unterscheiden Sie Paarerkennung und Uploadfehler der Begleitdatei und beachten Sie die aktuelle Nachholgrenze von 25 Elementen.",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/src/backup/livePhoto.ts, apps/mobile/src/backup/motionPhoto.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts und apps/mobile/src/backup/transport/backgroundTransport.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Mobile Sicherung bewegter Medien",
    "Mobile Sicherungssteuerung",
    "dosya-Hilfe",
    "Dateiübertragung"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
dosya erkennt unterstützte Medienpaare bei der mobilen Sicherung automatisch. Es gibt keinen Schalter für Live Photos oder Bewegungsfotos. Lassen Sie die normale Fotosicherung aktiviert und unterscheiden Sie ein nie erkanntes Paar von einer erkannten Begleitdatei mit Uploadfehler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="Sicherung bewegter Medien: Photos ohne Paarschalter aktiv lassen, Begleitvideo automatisch erkennen lassen, Standbild und Begleitdatei prüfen und Abhilfe nach deren Eintragsstatus wählen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sicherung bewegter Medien: Photos ohne Paarschalter aktiv lassen, Begleitvideo automatisch erkennen lassen, Standbild und Begleitdatei prüfen und Abhilfe nach deren Eintragsstatus wählen. <a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**So funktioniert die Paarerkennung**

Unter iOS ruft die native Medienhilfe das Begleitvideo über die Photos-Elementkennung ab. Unter Android durchsucht dosya die ersten 256 KiB eines Bewegungsfotos nach unterstützten XMP-Offsets oder Container-Item-Metadaten und kopiert den angehängten Videoteil. Wird kein Paar erkannt, ist das Format nicht unterstützt oder scheitert die Extraktion, wird das Standbild weiterverarbeitet und als paargeprüft markiert. Es gibt dann keinen `#video`-Registereintrag zum Wiederholen. Ein vorübergehendes Budgetlimit oder Speichermangel bei der Hintergrundvorbereitung lässt die Prüfung dagegen offen: Das Standbild kann später erneut geprüft werden.

## Schritte

1. Aktivieren Sie unter **Sicherungseinstellungen** Fotos und wählen Sie Geräteordner und Ziel. Erlauben Sie dem Betriebssystem den Zugriff auf die Originalmedien und stellen Sie sicher, dass Uploads und der Zugriff auf den Zielordner erlaubt sind.
2. Starten Sie eine Sicherung mit einem unterstützten Live Photo oder Bewegungsfoto. Es sollte keine eigene Einstellung für Medienpaare erscheinen.
3. Suchen Sie unter **Dateien** in der Cloud das Standbild und nach erfolgreicher Erkennung und Vorbereitung die Begleitdatei im selben Ordner. Beide haben denselben Basisnamen. Die Verarbeitung im iOS-App-Prozess erzeugt `.MOV`; die native iOS-Hintergrundvorbereitung behält den exportierten Begleitdateinamen bei. Android erzeugt `.MP4`.
4. Öffnen Sie beide Dateien, falls die Begleitdatei vorhanden ist. Ein erkannter und vorbereiteter Videoteil erhält einen eigenen Registereintrag aus Standbild-ID plus `#video`. Nur dieser Eintrag kann unabhängig dedupliziert werden, beim Upload scheitern und erneut versucht werden.
5. Wurden ältere Standbilder vor der Paarprüfung hochgeladen, starten Sie die Sicherung erneut. Pro Sicherungslauf werden höchstens 25 zuvor hochgeladene, ungepaarte Standbilder nachgeprüft. Weitere warten auf spätere Läufe.


**Zahlen und Abhilfe**

Die Sicherungsabdeckung der Mediathek in der Übersicht zählt das Quellmedium. Die Begleitdatei zählt nicht als zweites Element. Nach erfolgreicher Vorbereitung erhält sie einen `#video`-Registereintrag. Welchen Status dieser bei einem späteren Fehler erhält, hängt von der Art des Fehlers ab:

- Ein Fehler nativer Hintergrundaufgaben oder ihrer Registrierung setzt den Eintrag meist auf `pending` und erhöht die Versuchszahl um eins. Bei weniger als fünf Versuchen kann die Hintergrundplanung einen neuen Versuch starten. Als ausstehender Eintrag erscheint er nicht unter **Problemfälle**.
- Ein Uploadfehler im App-Prozess setzt den Status `error` und erhöht die Versuchszahl um eins. Ein späterer Scan im App-Prozess kann bei weniger als fünf Versuchen einen erneuten Versuch auslösen. Er kann auch unter **Problemfälle** erscheinen.
- Eine abgelehnte Direkt-Upload-Initialisierung setzt sofort den Status `error`. Nutzen Sie nach Behebung der Ursache die Sammelaktion **Alle erneut versuchen**. Es gibt keine Wiederholung einzelner Einträge.

Ein bestehender `#video`-Eintrag wird unabhängig vom Standbild geplant. Ist das Ergebnis seiner erneuten nativen Vorbereitung unlesbar, bleibt er bei steigender Versuchszahl ausstehend. Ein Stopp wegen des Budgets oder Gerätespeichers lässt die Prüfung offen und zählt nicht als Versuch.

Liefert die Erkennung oder Extraktion vor dem Erstellen des Eintrags keine Begleitdatei, markiert dosya das Standbild als paargeprüft, ohne einen zurücksetzbaren Fehler zu erstellen. Im Ziel liegt nur das Standbild. Löschen Sie das Geräteoriginal erst, wenn sich beide erwarteten Dateien korrekt öffnen lassen. Standbild und Begleitvideo sind getrennte Cloud-Dateien: Löschen oder Verschieben einer Datei ändert die andere nicht automatisch.

## Erwartetes Ergebnis

Ein erkanntes, erfolgreich hochgeladenes Paar besteht aus einem lesbaren Standbild und einer MOV- oder MP4-Begleitdatei. Bei einer Ablehnung vor dem Erstellen des Begleiteintrags bleibt nur das Standbild ohne Wiederholungseintrag. Nach dem Erstellen eines `#video`-Eintrags kann ein nativer Hintergrundfehler ihn als `pending` für einen erneuten Versuch belassen. Ein Fehler im App-Prozess oder bei der direkten Initialisierung setzt ihn auf `error`.

## Verwandte Anleitungen

- [Mobile Sicherung einrichten](/files/mobile-photo-backup)
- [Sicherungseinstellungen ändern](/files/mobile-backup-settings)
