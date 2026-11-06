---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "de",
  "revision": 1,
  "title": "Kontakte im richtigen Telefonkonto wiederherstellen",
  "summary": "Stellen Sie mobil die neueste Workspace-VCF wieder her, beachten Sie die fehlende Kontoauswahl und prüfen Sie hinzugefügte und fehlerhafte Kontakte in der Kontakte-App.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts und apps/mobile/src/contacts/vcard.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "Mobile Kontakte im richtigen Konto wiederherstellen",
    "Erweiterte mobile Kontaktaufgaben",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**Letzte Sicherung wiederherstellen** fügt Kontakte über die Kontakt-API des Betriebssystems hinzu. Dosya bietet keine Zielkontoauswahl und übergibt beim Anlegen eines Kontakts keine Kennung für Google-, iCloud-, Exchange- oder Gerätekonten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Kontaktwiederherstellung: aktiver Workspace, Restore from latest backup, fehlende Zielkontoauswahl, Zahlen für Erfolge und Fehler sowie Prüfung in Contacts." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kontaktwiederherstellung: Prüfen Sie den Workspace, stellen Sie die neueste VCF wieder her und beachten Sie, dass Dosya kein Konto wählt. Lesen Sie die Ergebniszahlen und prüfen Sie in der Kontakte-App des Telefons nach. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Das Telefon bestimmt anhand seiner Kontakteinstellungen und des Plattformverhaltens, wo neue Kontakte landen. Ist die Kontozuordnung wichtig, legen Sie vor dem Wiederherstellen das bevorzugte Standardkontaktkonto im Betriebssystem fest.

## Schritte

1. Prüfen Sie in den Telefon-Kontakteinstellungen das Standardkonto für neue Kontakte.
2. Öffnen Sie Dosyas **Einstellungen**, wählen Sie **Kontakte** und gewähren Sie die Kontaktberechtigung.
3. Prüfen Sie den aktiven Workspace; **Letzte Sicherung wiederherstellen** sucht in dessen Ordner Contacts.
4. Tippen Sie einmal auf **Letzte Sicherung wiederherstellen**. Lassen Sie die App aktiv, während Kontakte nacheinander hinzugefügt werden.
5. Lesen Sie **_N_ Kontakte hinzugefügt** oder **_N_ Kontakte hinzugefügt, _M_ konnten nicht hinzugefügt werden.** Ein Fehler bei einer Kontaktkarte verhindert das Hinzufügen späterer Karten nicht.
6. Öffnen Sie die Kontakte-App des Telefons. Prüfen Sie Zielkonto sowie mehrere wiederhergestellte Namen, Telefonnummern und E-Mail-Adressen.

### Welche Sicherung gewählt wird

Dosya listet bis zu 500 Dateien im Ordner Contacts auf, filtert nach Dateinamen mit der Endung `.vcf` und wählt den neuesten `created_at`-Wert. Diese Taste bietet weder Vorschau noch Auswahl älterer Dateien. Für eine bestimmte VCF öffnen Sie diese in Dosya und wählen Sie **Mehr** → **Auf dem Smartphone wiederherstellen**.

### Was die Wiederherstellung erzeugt

Der einfache Sicherungsparser stellt Anzeigename, Vor- und Nachname, Telefonnummern, E-Mail-Adressen und Bezeichnungen wieder her. Jeder Eintrag wird als Personenkontakt hinzugefügt. Der Prozess ergänzt nur und bietet kein Rückgängigmachen. Unerwünschte Ergebnisse entfernen Sie in der Kontakte-App.

Bei verweigerter Berechtigung meldet Dosya **Der Zugriff auf Kontakte wurde verweigert.**. Fehlt der Ordner Contacts oder eine VCF, erscheint **Keine Kontaktsicherung gefunden.**. Ein Teillauf zählt fehlgeschlagene Ergänzungen, statt bereits hinzugefügte Kontakte zurückzunehmen.

## Erwartetes Ergebnis

Lesbare Kontakte der gewählten VCF werden dem Telefon hinzugefügt, mit genauen Erfolgs- und Fehlerzahlen. Die Kontozuordnung richtet sich danach, wie das Betriebssystem neue Kontakte anlegt; Dosya bietet keine Kontoauswahl für die Wiederherstellung.

## Verwandte Anleitungen

- [Kontakte sichern](/files/contacts-backup)
- [Kontakte wiederherstellen](/files/contacts-restore)
