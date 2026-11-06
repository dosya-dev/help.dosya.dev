---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "de",
  "revision": 1,
  "title": "Kontaktduplikate beim Wiederherstellen vermeiden",
  "summary": "Prüfen Sie VCF und Telefon vor dem Wiederherstellen, um versehentliche Kontaktduplikate zu vermeiden. Dosya fügt derzeit jede Karte ohne Vorschau, Zusammenführen oder Deduplizierung hinzu.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts und apps/mobile/src/contacts/vcard.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "Duplikate beim mobilen Kontaktwiederherstellen",
    "Erweiterte mobile Kontaktaufgaben",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
Dosyas Kontaktwiederherstellung bietet weder Duplikatvorschau noch Abgleichregel, Zusammenführung oder Überspringen vorhandener Einträge. Jede VCF-Karte wird gelesen und einzeln über die Betriebssystem-API hinzugefügt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Kontaktwiederherstellung ohne versehentliche Duplikate: vorher prüfen, Hinweis auf fehlendes Zusammenführen lesen, einmal wiederherstellen, Zahlen lesen und am Telefon bereinigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Duplikate vermeiden: Prüfen Sie zuerst die VCF und das aktuelle Adressbuch, stellen Sie einmal wieder her, lesen Sie die genauen Zahlen und bereinigen Sie Duplikate in der Kontakte-App. Dosya dedupliziert nicht. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Zweimaliges Wiederherstellen derselben Datei kann jeden Kontakt verdoppeln. Ein teilweise erfolgreicher Lauf kann manche Kontakte hinzufügen; bei anderen treten Fehler auf. Sofortiges Wiederholen der ganzen Datei kann deshalb die erfolgreichen Einträge duplizieren.

## Schritte

1. Öffnen Sie die VCF in Dosya und prüfen Sie mit **_N_ Kontakte anzeigen** Zahl, Namen, Telefonnummern und E-Mail-Adressen.
2. Vergleichen Sie vor dem Start mehrere markante Einträge mit der Kontakte-App des Telefons.
3. Prüfen Sie den aktiven Workspace und die gewünschte VCF. Sonst wählt die Ansicht Kontakte automatisch die neueste Sicherung.
4. Tippen Sie nur einmal auf **Letzte Sicherung wiederherstellen** oder **Mehr** → **Auf dem Smartphone wiederherstellen**.
5. Notieren Sie genau **_N_ Kontakte hinzugefügt, _M_ konnten nicht hinzugefügt werden.**, bevor Sie weitere sichere Schritte abwägen.
6. Prüfen Sie hinzugefügte Kontakte und nutzen Sie zum Zusammenführen die Duplikatwerkzeuge der Kontakte-App des Telefons. Dosya kann den Sammelimport weder rückgängig machen noch zusammenführen.

### Verhalten bei Teilfehlern

Kontakte werden nacheinander verarbeitet. Jede erfolgreiche Ergänzung bleibt auf dem Telefon. Ein Fehler erhöht die Fehlerzahl; dann folgt die nächste Karte. Es gibt weder eine Transaktion noch ein automatisches Rückgängigmachen.

Prüfen Sie vor dem Wiederholen, welche Einträge in der Kontakte-App erschienen sind und welche nicht. Bei verweigerter Berechtigung erlauben Sie zuerst den Kontaktzugriff. Eine Wiederholung ohne Prüfung der erfolgreichen Einträge kann Kontakte vervielfachen.

### Grenzen des Vergleichs

Dieser Sicherungsweg speichert Namen, Telefonnummern, E-Mail-Adressen und Bezeichnungen. Eine stabile Dosya-Kontakt-ID zum Nachweis derselben Person fehlt. Ähnliche Namen mit verschiedenen Telefonnummern lassen sich deshalb nicht sicher automatisch zusammenführen.

## Erwartetes Ergebnis

Jede lesbare Karte, die Dosya hinzufügen kann, wird ein neuer Telefonkontakt. Die Meldung nennt Erfolge und Fehler. Vorhandene Kontakte bleiben unverändert; mögliche Duplikate müssen Sie mit den Kontaktwerkzeugen des Telefons prüfen oder zusammenführen.

## Verwandte Anleitungen

- [Kontakte sichern](/files/contacts-backup)
- [Kontakte wiederherstellen](/files/contacts-restore)
