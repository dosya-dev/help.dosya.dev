---
{
  "articleId": "hc-contacts-backup",
  "locale": "de",
  "revision": 1,
  "title": "Telefonkontakte sichern",
  "summary": "Exportieren Sie alle lesbaren Telefonkontakte als datierte vCard. Verfolgen Sie den Upload und prüfen Sie die Cloud-Datei, statt nur die anfängliche Anzahl zu betrachten.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts und apps/mobile/src/backup/folders.ts geprüft. Keine Produktionsuploads gestartet.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Kontakte sichern",
    "Mobile Kontaktsicherung",
    "dosya-Hilfe",
    "Dateiübertragung"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
Die mobile Kontaktsicherung erstellt aus dem gesamten lesbaren Adressbuch eine Cloud-vCard. Dies ist eine manuelle Momentaufnahme, keine laufende Synchronisierung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="Telefonkontakte sichern: Zugriff erlauben, seitenweise lesen, vCard erstellen, Upload einreihen und Cloud-Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie das gelesene Adressbuch bis zur datierten vCard. Unterscheiden Sie das Einreihen vom abgeschlossenen Speichern in der Cloud. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor der Sicherung

Wählen Sie zuerst den Workspace. Ihre Rolle muss fehlende Ordner erstellen und Dateien hochladen dürfen. Ziel ist **Mobile Backup** → Gerätename → **Contacts**. dosya verwendet vorhandene Ordner mit exakt gleichem Namen.

dosya liest je Seite 100 Kontakte und behält Namen sowie nicht leere Telefonnummern und E-Mail-Adressen. Die Ausgabe erfolgt als vCard 3.0 mit dem MIME-Typ text/vcard. Fotos und andere Felder fehlen.

## Schritte

1. Prüfen Sie das Adressbuch. Einzelne Kontakte lassen sich nicht auswählen.
2. Öffnen Sie **Einstellungen** → **Kontakte** und erlauben Sie den Zugriff.
3. Wählen Sie einmal **Kontakte jetzt sichern**. Die Beschriftung lautet dann **Wird gesichert…**.
4. Beachten Sie **Es werden N Kontakte gesichert**. Der Dateiname contacts-YYYY-MM-DD.vcf nutzt das lokale Datum.
5. Prüfen Sie die Upload-Warteschlange. **Letzte Sicherung** wird direkt nach dem Einreihen gesetzt, bevor der Upload auf dem Server erfolgreich abgeschlossen ist.
6. Prüfen Sie die Datei im Geräteordner **Contacts**. Eine zweite Sicherung am selben Tag nutzt denselben Namen und kann eine weitere Version einer sichtbaren entsperrten Datei erzeugen.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Karten zeigen die installierte App, die Kontakte liest und ihre Cloud-vCard zum Upload einreiht." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Der Telefonclient liest Kontakte. Dateien und Uploadstatus belegen, ob der Export in der Cloud angekommen ist. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine vCard gelangt in die Warteschlange des aktiven Workspaces. Nach Abschluss steht sie im gerätespezifischen Ordner. Das Quelladressbuch bleibt unverändert.

Der Export enthält lesbare personenbezogene Daten. Im Papierkorb bleiben gespeicherte Bytes bis zur endgültigen Löschung nach Workspace-Regeln erhalten.

## Fehlerbehebung

- **Aktionen sind deaktiviert.** Erlauben Sie den Kontaktzugriff im Betriebssystem.
- **Ordnererstellung scheitert.** Prüfen Sie Rolle und Sichtbarkeit von Mobile Backup.
- **Uploadfehler.** Beheben Sie gemeldete Richtlinien-, Kontingent-, Sperr-, Namenskonflikt- oder Netzwerkprobleme.
- **Letzte Sicherung ändert sich ohne Datei.** Die Zeit belegt nur das Einreihen. Prüfen Sie Warteschlange und Dateiverlauf.

## Weitere Anleitungen

- [Mobile Berechtigungen](/account/mobile-permissions)
- [Mobile Sicherungseinstellungen](/files/mobile-backup-settings)
