---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "de",
  "revision": 1,
  "title": "Gesicherte Kontakte mobil als vCard exportieren",
  "summary": "Erstellen Sie die mobile VCF-Kontaktsicherung, prüfen Sie ihren genauen Dateinamen und Inhalt sowie die eingereihte Cloud-Kopie, bevor Sie sie übertragen oder wiederherstellen.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts und apps/mobile/src/backup/folders.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "Mobile Kontakte als vCard exportieren",
    "Erweiterte mobile Kontaktaufgaben",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
Die Ansicht Kontakte exportiert das Telefonadressbuch als eine vCard-3.0-Datei und reiht sie zum Upload ein. Hier gibt es weder eine eigene Taste **Export vCard** noch eine lokale Zielauswahl.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="Mobile vCard: Contacts-Berechtigung, Back up contacts now, contacts-YYYY-MM-DD.vcf erstellen, Upload einreihen und Cloud-Datei im aktiven Workspace prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile vCard: Erlauben Sie Kontaktzugriff, prüfen Sie den aktiven Workspace, erstellen Sie die datierte VCF mit **Back up contacts now**, warten Sie auf den Upload und prüfen Sie die Cloud-Datei. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Name `contacts-YYYY-MM-DD.vcf` nutzt das lokale Kalenderdatum des Telefons. Eine Wiederholung am selben Tag erzeugt ein weiteres Upload-Element mit gleichem Dateinamen. Cloud-Versionierung oder Namenskollisionen behandelt der Upload-Dienst.

## Schritte

1. Öffnen Sie **Einstellungen** und wählen Sie **Kontakte** im aktiven Workspace.
2. Tippen Sie bei sichtbarer Erklärung auf **Kontaktzugriff erlauben**. Nach einer Ablehnung gewähren Sie die Berechtigung in den Systemeinstellungen und kehren Sie zurück.
3. Prüfen Sie vor dem Export den Workspace-Namen: Ziel der Sicherung ist der aktive Workspace.
4. Tippen Sie auf **Kontakte jetzt sichern**. Beachten Sie **Es werden _N_ Kontakte gesichert**.
5. Beobachten Sie die Uploadleiste bis zum Abschluss des VCF-Uploads. Die Einreihungsmeldung bedeutet keinen fertigen Upload.
6. Öffnen Sie unter **Dateien** in der Cloud den Kontaktsicherungsordner. Prüfen Sie, ob die datierte VCF existiert und die erwarteten Kontaktkarten zeigt.

### Daten und Zeitpunkte

Dosya liest pro Seite 100 Kontakte aus dem Adressbuch. Namen, Telefonnummern, E-Mail-Adressen und Bezeichnungen werden mit CRLF-Zeilenenden und vCard-3.0-Maskierung serialisiert. Die temporäre VCF wird in den App-Cache geschrieben und mit MIME-Typ `text/vcard` eingereiht.

Der Zeitpunkt **Letzte Sicherung** wird schon beim Einreihen gespeichert, nicht erst nach Abschluss der Übertragung in die Cloud. Entscheidend sind Uploadleiste und Cloud-Datei. Bei verweigerter Berechtigung erscheint **Der Zugriff auf Kontakte wurde verweigert.**; andernfalls erscheint der ursprüngliche Fehler oder **Kontakte konnten nicht gesichert werden.**.

Dieser Sicherungsweg erzeugt eine Workspace-Datei. Für eine Kopie in Files, Drive, Mail oder einer anderen App öffnen Sie die fertige VCF in Dosya und nutzen die Aktionen zum Speichern oder Teilen in der Dateiansicht, soweit die Sperre es zulässt.

## Erwartetes Ergebnis

Eine einzelne datierte VCF mit den vom Telefon gelieferten Kontakten wird im Ordner Contacts des aktiven Workspace eingereiht. Erst nach abgeschlossenem Upload und erfolgreichem Öffnen der Cloud-Kopie eignet sie sich zum Übertragen oder Wiederherstellen.

## Verwandte Anleitungen

- [Kontakte sichern](/files/contacts-backup)
- [Kontakte wiederherstellen](/files/contacts-restore)
