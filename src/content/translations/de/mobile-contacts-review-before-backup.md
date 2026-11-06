---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "de",
  "revision": 1,
  "title": "Kontakte vor der mobilen Sicherung prüfen",
  "summary": "Prüfen Sie die von Dosya exportierten Kontaktfelder und zuerst das Telefonadressbuch. Kontrollieren Sie die eingereihte vCard, bevor Sie sie als Sicherung ansehen.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts und apps/mobile/src/viewer/stages/ContactsStage.tsx am 2026-10-14 geprüft; auf Produktions-Kontaktdaten wurde nicht zugegriffen.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "Kontakte vor mobiler Sicherung prüfen",
    "Erweiterte mobile Kontaktaufgaben",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
Dosya hat keine Kontaktauswahl oder Vorabprüfungsliste. **Kontakte jetzt sichern** scannt alle vom Betriebssystem gelieferten Kontakte. Prüfen Sie deshalb zuerst das Telefonadressbuch.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Prüfung vor der Sicherung: unterstützte Felder, Export aller Kontakte, eingereihte Zahl und Cloud-vCard prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Gerätedatensätze vor dem Scan aller Kontakte und danach die hochgeladene vCard. Die eingereihte Zahl bedeutet keinen Uploadabschluss. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Enthaltene Felder

Dosya fragt pro Seite 100 Kontakte mit Name, Vorname, Nachname, Telefonnummern und E-Mail-Adressen ab. Fehlt der Anzeigename, nutzt Dosya Vor- und Nachname oder ersatzweise **Unnamed**. Leere Nummern oder Adressen werden übersprungen; leere Bezeichnungen erhalten den Wert other.

Die vCard enthält weder Quellkonto noch Kennungen, Anschriften, Organisationen, Geburtstage, Notizen, Beziehungen, Fotos oder eigene Eigenschaften. Es gibt keine Kontoauswahl oder Kontrollkästchen je Kontakt.

## Schritte

1. Prüfen Sie in der Kontakte-App des Telefons beispielhafte Namen, benötigte Telefonnummern und E-Mail-Adressen sowie Duplikate.
2. Korrigieren Sie unerwünschte oder unvollständige Gerätedaten vor dem Export aller lesbaren Kontakte.
3. Wählen Sie den Dosya-Ziel-Workspace, öffnen Sie **Einstellungen** → **Kontakte** und gewähren Sie Zugriff.
4. Wählen Sie **Kontakte jetzt sichern**. **Es werden N Kontakte gesichert** nennt die Anzahl der serialisierten und eingereihten Kontakte, keinen Uploadnachweis.
5. Öffnen Sie nach Abschluss der Warteschlange **Dateien** → **Mobile Backup** → Gerätename → **Contacts**.
6. Öffnen Sie die datierte vCard. Bis einschließlich 5 MiB zeigt die mobile App bis zu vier Namen, **und N weitere** und die Gesamtzahl.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-App zum Scannen des gesamten Adressbuchs und späteren Prüfen der vCard." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die mobile Dosya-App zum Adressbuchscan und zur Prüfung der erzeugten Kontaktdatei. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die gespeicherte vCard enthält jeden lesbaren Kontakt, begrenzt auf unterstützte Namens-, Telefon- und E-Mail-Felder. Vorschauzahl und angezeigte Beispielkontakte entsprechen dem gewünschten Adressbuch.

Das Prüfen allein ändert nichts. Wenn Sie Quellkontakte entfernen, kann ihr Kontaktdienst die Löschungen synchronisieren. Nutzen Sie bei Bedarf dessen Wiederherstellungswerkzeuge.

## Fehlerbehebung

- **Keine Auswahlansicht erscheint.** Aktuell wird das gesamte lesbare Adressbuch exportiert.
- **Die Zahl ist zu hoch.** Prüfen Sie verknüpfte Konten und Duplikate auf dem Telefon.
- **Ein Feld fehlt.** Prüfen Sie, ob es ein unterstützter Namens-, Telefon- oder E-Mail-Wert ist.
- **Keine Datei kommt an.** Prüfen Sie Uploadberechtigung, Kontingent, Ordner- und Warteschlangenfehler.

## Verwandte Anleitungen

- [Kontakte sichern](/files/contacts-backup)
- [Kontakte wiederherstellen](/files/contacts-restore)
