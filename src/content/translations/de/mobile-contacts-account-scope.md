---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "de",
  "revision": 1,
  "title": "Nur ein mobiles Kontaktkonto sichern",
  "summary": "Erfahren Sie, welche mobilen Kontakte Dosya sichert, warum eine Kontoauswahl fehlt und wie Sie die exportierte Zahl prüfen, bevor Sie sich auf die VCF verlassen.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts und apps/mobile/src/contacts/backupContacts.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "Kontoumfang mobiler Kontakte",
    "Erweiterte mobile Kontaktaufgaben",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
Dosya bietet keine Auswahl für Geräte-, Google-, iCloud- oder andere Quellkonten. **Kontakte jetzt sichern** liest jeden Kontakt, den die Kontakt-API des Betriebssystems mit der gewährten Berechtigung an Dosya zurückgibt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Kontaktumfang: Contacts-Berechtigung, fehlende Kontoauswahl, Back up contacts now, gemeldete Kontaktzahl und aktiver Ziel-Workspace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kontaktumfang: Erlauben Sie Kontaktzugriff, prüfen Sie den aktiven Workspace und beachten Sie die fehlende Quellkontoauswahl. Sichern Sie alle zurückgegebenen Kontakte und prüfen Sie die Zahl. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Fasst die Kontakte-App des Telefons mehrere Konten zusammen, kann die VCF Einträge aus allen enthalten. Kontobezeichnungen und -kennungen gehören nicht zu Dosyas normalisiertem Kontaktmodell.

## Schritte

1. Öffnen Sie **Einstellungen**, wählen Sie **Kontakte** und lesen Sie vor **Kontaktzugriff erlauben** die Berechtigungserklärung.
2. Wurde der Zugriff abgelehnt, aktivieren Sie die Kontaktberechtigung in den Systemeinstellungen und kehren Sie zu Dosya zurück.
3. Nutzen Sie vor der Sicherung die Workspace-Auswahl; die Ansicht schreibt eine VCF in den aktiven Workspace.
4. Prüfen Sie außerhalb Dosyas die sichtbaren Kontaktquellen des Telefons. Hier gibt es keinen Quellkontofilter.
5. Tippen Sie einmal auf **Kontakte jetzt sichern** und warten Sie auf **Es werden _N_ Kontakte gesichert**.
6. Öffnen Sie den Kontaktsicherungsordner des aktiven Workspace und prüfen Sie die neue Datei `contacts-YYYY-MM-DD.vcf`, bevor Sie sie als Sicherung einer begrenzten Kontaktauswahl betrachten.

### Was genau exportiert wird

Dosya fragt pro Seite 100 Kontakte ab, bis das Betriebssystem keine weiteren meldet. Je Person bleiben Anzeigename, vorhandener Vor- und Nachname sowie nicht leere Telefonnummern und E-Mail-Adressen erhalten. Bei fehlenden Telefon- oder E-Mail-Bezeichnungen wird `other` verwendet; Kontakte ohne brauchbaren Namen erhalten **Unnamed**.

Die Datei nutzt vCard 3.0. Dieser Sicherungsweg erzeugt keine Felder außerhalb der normalisierten Auswahl, auch keine ursprüngliche Kontozugehörigkeit. Die Erfolgszahl zählt gelesene Kontakte; sie beweist nicht deren Herkunft aus nur einem Konto.

### Wenn nur ein Konto gesichert werden muss

Stellen Sie vor dem Start von Dosya mit den Sichtbarkeits- oder Exportwerkzeugen für Telefonkontaktkonten die gewünschten Quellen zusammen. Prüfen Sie dann die erzeugte VCF. Dosya selbst kann kein einzelnes Adressbuchkonto wählen oder speichern. Deaktivieren oder löschen Sie Kontaktkonten nicht allein zur Sicherungsänderung, ohne das Synchronisierungsverhalten des Telefons zu verstehen.

## Erwartetes Ergebnis

Eine datierte VCF wird für den aktiven Workspace eingereiht; die Meldung nennt die Zahl enthaltener Betriebssystemkontakte. Gesichert werden alle sichtbaren Kontakte, ohne Beschränkung auf ein einzelnes Google-, iCloud-, Exchange- oder Gerätekonto.

## Verwandte Anleitungen

- [Kontakte sichern](/files/contacts-backup)
- [Kontakte wiederherstellen](/files/contacts-restore)
