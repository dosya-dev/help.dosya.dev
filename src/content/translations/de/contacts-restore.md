---
{
  "articleId": "hc-contacts-restore",
  "locale": "de",
  "revision": 1,
  "title": "Kontakte auf einem Telefon wiederherstellen",
  "summary": "Fügen Sie Kontakte aus gewählter oder letzter vCard hinzu. Verstehen Sie Duplikate und Teilerfolge und prüfen Sie die genaue hinzugefügte Anzahl auf dem Telefon.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts und apps/mobile/app/(tabs)/(files)/file/[id].tsx geprüft. Produktionsadressbücher nicht verändert. Begrenzte Ordnersuchprüfung am 2026-10-22: apps/mobile/src/backup/folders.ts sucht zuerst diese Installation, dann den alten Gerätenamen und andere Geräteordner. apps/mobile/app/contacts.tsx wählt die .vcf mit größtem created_at nur im ersten gefundenen Contacts-Ordner.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Kontakte wiederherstellen",
    "Mobile Kontaktsicherung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
Die Wiederherstellung fügt Kontakte aus einer dosya-vCard hinzu. Vorhandene Kontakte werden nie zusammengeführt. Zweimaliges Wiederherstellen derselben Sicherung kann Duplikate erzeugen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="Kontakte hinzufügen: letzte Sicherung wählen, nacheinander einfügen, Teilerfolge und Duplikatrisiko beachten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die vCard vor dem Hinzufügen. Bereits hinzugefügte Kontakte bleiben bei einem späteren Kontaktfehler erhalten. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Quelle wählen

**Letzte Sicherung wiederherstellen** durchsucht **Mobile Backup** im aktiven Workspace: zuerst diese Installation, dann ihren alten Gerätenamen, dann andere Geräte nach Namen. Verwendet wird der erste Geräteordner mit **Contacts**. Dort werden bis zu 500 Elemente angefordert und auf .vcf-Dateien gefiltert. Verwendet wird die Datei mit dem größten created_at. Sicherungsdaten mehrerer Geräte werden nicht verglichen. Fehlt Inhalt, erscheint **Keine Kontaktsicherung gefunden.** Dieser Weg benötigt eine Download-URL.

Öffnen Sie eine bestimmte vCard mobil unter Dateien und wählen Sie **Auf dem Smartphone wiederherstellen**. Die Aktion erscheint bei Endung .vcf oder MIME-Typ text/vcard. Mit Vorschau-Bytes ist dies im Nur-ansehen-Modus auch bei deaktiviertem Kopiespeichern möglich. Entsperren Sie zuerst eine vollständige Sperre.

## Schritte

1. Prüfen Sie Dateidatum, Anzahl und stichprobenartig Namen.
2. Erlauben Sie Kontaktzugriff zum Einfügen.
3. Nutzen Sie die letzte Sicherung oder **Auf dem Smartphone wiederherstellen** für die gewählte Datei.
4. Lassen Sie dosya aktiv, während die Kontakte nacheinander hinzugefügt werden.
5. Lesen Sie **N Kontakte hinzugefügt** oder **N Kontakte hinzugefügt, M konnten nicht hinzugefügt werden.**
6. Prüfen Sie Namen, Telefonnummern und E-Mail-Adressen in der Kontakte-App.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Seite zeigt die Telefon-App, die Cloud-vCard-Datensätze ins Adressbuch einfügt." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Die Wiederherstellung läuft auf dem Telefon. Jede gelesene Karte wird an dessen Kontaktdienst übergeben. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede unterstützte Karte erzeugt einen neuen Kontakt mit gelesenem Namen, Telefon- und E-Mail-Werten. Unbekannte Eigenschaften werden ignoriert. Ein Fehler bei einem Kontakt verhindert nicht das Hinzufügen späterer Karten.

Es gibt kein atomares Zurückrollen und keine dosya-Rückgängigfunktion. Hinzugefügte Kontakte bleiben auf dem Telefon, die Cloud-Quelle unverändert. Löschungen können mit dem zugehörigen Dienst synchronisiert werden.

## Fehlerbehebung

- **Zugriff abgelehnt.** Erlauben Sie ihn in den Geräteeinstellungen.
- **Keine Sicherung gefunden.** Prüfen Sie Workspace und Geräteordner oder öffnen Sie die Datei direkt.
- **0 Kontakte hinzugefügt.** Prüfen Sie vollständige BEGIN:VCARD- und END:VCARD-Blöcke.
- **Einige scheiterten.** Ohne Fehlerliste je Kontakt ist ein manueller Vergleich nötig.
- **Wiederherstellung scheitert.** Prüfen Sie Erreichbarkeit, Sperre, Netzwerk und Downloadberechtigung vor einer Wiederholung. Diese kann bereits hinzugefügte Kontakte duplizieren.

## Weitere Anleitungen

- [Mobile Berechtigungen](/account/mobile-permissions)
- [Mobile Sicherungseinstellungen](/files/mobile-backup-settings)
