---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Hintergrundsicherung wiederherstellen",
  "summary": "Kommt die automatische Cloud-Sicherung im Hintergrund nicht weiter, prüfen Sie Sicherungseinstellungen, Netzwerkregeln, Strombedingungen und iPhone-Uploads bei gesperrtem Bildschirm.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand aktueller lokaler Produktquellen zu automatischen Sicherungsregeln, Hintergrundaufgabenregistrierung, iOS-Transport bei gesperrtem Bildschirm, Sicherungsstatus und Hinweisen geprüft.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "Mobile Sicherung im Hintergrund erneuern",
    "Automatische Cloud-Sicherung",
    "Foto-Upload im Hintergrund",
    "iPhone-Sicherung bei gesperrtem Bildschirm",
    "Android-Hintergrundsicherung"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
Die automatische mobile Sicherung läuft, wenn Sie in Dosya angemeldet sind, **Automatische Sicherung** an ist und das Gerät Ihre Netzwerk- und Stromregeln erfüllt. Das Betriebssystem teilt der Hintergrundarbeit Zeit zu. Die Sicherung kann deshalb in Schüben vorankommen statt sofort nach jedem Foto.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Grafik zu Automatik, Netzwerk, Strom und iPhone-Einstellungen bei gesperrtem Bildschirm." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oberflächengrafik: Die automatische Sicherung folgt den gewählten Netzwerk- und Stromregeln; auf dem iPhone kommt Upload while locked hinzu. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

1. Öffnen Sie Dosya und wählen Sie **Sicherung**.
2. Lesen Sie den Status am Fortschrittsring und Einträge unter **Elemente mit Handlungsbedarf**.
3. Bei **Warten auf WLAN** verbinden Sie sich mit einem WLAN oder öffnen Sie **Einstellungen → Sicherungseinstellungen** und schalten Sie **Nur WLAN** aus.
4. Wartet der Status auf ein Ladegerät, schließen Sie das Gerät an die Stromversorgung an oder schalten Sie **Nur beim Aufladen** aus.
5. Bei **Automatische Sicherung pausiert** tippen Sie auf den Eintrag oder die Sicherungstaste. Ein manueller Lauf hebt die gespeicherte Pause auf und versucht, die Warteschlange erneut abzuarbeiten.
6. Prüfen Sie, ob **Was gesichert wird** mindestens einen Geräteordner und die erwarteten Foto- oder Videotypen umfasst.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Seite zur automatischen Fotosicherung und Verfügbarkeit der mobilen App." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die mobile Dosya-Sicherung soll nach der Einrichtung weiterlaufen. Maßgeblich für Pausen und Fortschritt bleibt die Ansicht Sicherung. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Hintergrundsicherung wiederherstellen

Öffnen Sie **Einstellungen → Sicherungseinstellungen** und prüfen Sie:

- **Automatische Sicherung** ist an.
- **Nur WLAN** passt zum gerade genutzten Netzwerk.
- **Nur beim Aufladen** passt zur Stromversorgung des Telefons.
- Auf dem iPhone ist **Upload bei gesperrtem Bildschirm** an, wenn der native Hintergrundübertragungsdienst vorbereitete Uploads bei gesperrtem Telefon übernehmen soll.

Lassen Sie Dosya auf dem iPhone in der App-Übersicht und schließen Sie das Gerät für eine große erste Sicherung an die Stromversorgung an. Bei aktiven nativen Hintergrundaufgaben zeigt die Ansicht Sicherung **Upload im Hintergrund.** Erzwungenes Beenden kann reguläre Ausführungen im Hintergrund verhindern.

Prüfen Sie auf beiden Plattformen bei eingeschränkter Hintergrundaktivität die Dosya-Betriebssystemeinstellungen. Erlauben Sie Hintergrundaktivität und Datenzugriff. Entfernen Sie Akkubeschränkungen, die Dosya gezielt anhalten. Die Bezeichnungen variieren nach Hersteller und Betriebssystemversion.

## Kontrollierten Test durchführen

1. Fügen Sie einem einbezogenen Ordner ein neues, nicht vertrauliches Foto hinzu.
2. Öffnen Sie Dosya und **Sicherung**. Tippen Sie einmal auf die Sicherungstaste.
3. Warten Sie auf Scan oder Upload des Elements. Verlassen Sie Dosya ohne erzwungenes Beenden.
4. Öffnen Sie die App erneut. Prüfen Sie die Zahl zur Sicherungsabdeckung und die letzte Aktivität.

Der Test gelingt, wenn das neue Element als hochgeladen markiert und im aktiven Dosya-Workspace verfügbar bleibt. Funktioniert es nur bei sichtbarer App, prüfen Sie erneut Betriebssystem-Hintergrundberechtigungen und den iPhone-Schalter **Upload bei gesperrtem Bildschirm**.

## Fehlerbehebung

Niedriger Akkustand kann automatische Starts verhindern. Netzwerkausfall, Workspace-Speichergrenze, widerrufene Mitgliedschaft oder fehlende Uploadberechtigung können die Sicherung ebenfalls pausieren. Dosya zeigt blockierende Pausen unter Sicherung und kann **Sicherung angehalten** senden. Öffnen Sie die Benachrichtigung, beheben Sie die genannte Ursache und versuchen Sie es einmal manuell erneut.

## Erwartetes Ergebnis

Ein neues Testelement wird nach dem Wechsel in den Hintergrund hochgeladen. Die Ansicht Sicherung zeigt keine regelbedingte oder blockierende Pause mehr.

## Grenzen und wichtige Details

Das Betriebssystem bestimmt die genaue Hintergrundzeit. Dosya kann Hintergrundarbeit vorbereiten und registrieren, aber keinen sofortigen Lauf nach jedem neuen Foto zusagen.

## Verwandte Anleitungen

- [Fehlerhafte Sicherungselemente erneut versuchen](/files/mobile-backup-retry-failed)
- [Hintergrundsicherung prüfen und beheben](/troubleshooting/mobile-background-backup)
