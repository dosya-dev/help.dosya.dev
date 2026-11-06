---
{
  "articleId": "hc-contacts-source",
  "locale": "de",
  "revision": 1,
  "title": "Umfang der Telefonkontaktsicherung bestimmen",
  "summary": "Verstehen Sie den Kontaktumfang der mobilen dosya-Sicherung. Prüfen Sie das Adressbuch vor dem Export und erstellen Sie eine verifizierte vCard im aktiven Workspace.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand des aktuellen lokalen Produktquellcodes geprüft: Kontaktseite, Geräteberechtigung, seitenweises Adressbuchlesen, vCard-Export, Workspace-Ordnerpfad und Wiederherstellungsverhalten.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Kontaktsicherung nach Konto auswählen",
    "Telefonkontakte in der Cloud sichern",
    "vCard-Sicherung",
    "Mobile Kontaktsicherung",
    "dosya-Kontakte"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
dosya sichert Kontakte, die das Telefon über seine Systemberechtigung zugänglich macht. Die mobile App bietet keine Kontoauswahl für Google, iCloud, Exchange, SIM oder nur lokale Kontakte. Mit **Kontakte jetzt sichern** liest dosya alle für die App verfügbaren Kontakte und schreibt sie in eine `.vcf`-Datei.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Bedienübersicht: Kontaktzugriff erlauben und eine vCard-Sicherung erstellen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bedienübersicht: Workspace bestätigen, Kontaktzugriff erlauben, Sicherung starten und datierte vCard prüfen. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

### Quelle vor der Sicherung prüfen

1. Öffnen Sie die Kontakte-App des Telefons und prüfen Sie die verfügbaren Kontakte.
2. Filtern Sie dort nach Möglichkeit nach Konto oder Liste, um zu erkennen, aus welchen Konten die Kontakte stammen. Eine gefilterte Ansicht begrenzt nicht zwingend, was andere Apps lesen können.
3. Führen Sie unerwünschte Duplikate vor der Sicherung zusammen oder entfernen Sie sie aus dem Telefonadressbuch, wenn sie nicht enthalten sein sollen.
4. Prüfen Sie in dosya den aktiven Workspace. Sicherungen landen dort unter **Mobile Backup / [Gerätename] / Contacts**.
5. Öffnen Sie **Einstellungen → Kontakte**.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Downloads für iPhone und Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die aktuelle veröffentlichte mobile App. Die Kontaktsicherung läuft auf dem Telefon, weil sie dessen Adressbuchberechtigung benötigt. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Zugriff erlauben und vCard sichern

1. Lesen Sie auf der Seite **Kontakte** die Berechtigungserklärung.
2. Wählen Sie **Kontaktzugriff erlauben** und bestätigen Sie die Anfrage des Betriebssystems. dosya fragt hier, damit Sie den Zweck vor dem Systemdialog kennen.
3. Wählen Sie **Kontakte jetzt sichern**.
4. Warten Sie auf die Bestätigung mit der Kontaktanzahl und dem Dateinamen des eingereihten Exports, etwa `contacts-2026-10-14.vcf`.
5. Prüfen Sie **Letzte Sicherung** und im aktiven Workspace die neue Datei im Ordner **Contacts**.

Die vCard enthält Kontaktnamen, verfügbare Telefonnummern und E-Mail-Adressen. Fotos und Metadaten des Kontodienstes werden nicht exportiert. dosya liest seitenweise, exportiert aber auch große Kontaktlisten in eine einzige Datei.

## Nur ein Konto sichern

Ohne Quellauswahl in dosya begrenzt eine gefilterte Kontaktliste den Export nicht sicher. Benötigen Sie nur die Kontakte eines Kontos, exportieren Sie diese über den Dienst oder die Kontaktverwaltung des Telefons als eigene `.vcf`-Datei und laden Sie sie zu dosya hoch. So bleibt der gewünschte Umfang erhalten, ohne Telefonkontakte vorübergehend zu löschen.

## Fehlerbehebung

### Wenn Kontaktzugriff fehlt

Nach Ablehnung fordert dosya zum Aktivieren in den Geräteeinstellungen auf. Öffnen Sie die App-Einstellungen des Betriebssystems für dosya und erlauben Sie den Kontaktzugriff. Kehren Sie zurück und öffnen Sie **Kontakte** erneut. Die Seite prüft die Berechtigung jedes Mal, wenn sie wieder aktiv wird.

**Letzte Sicherung wiederherstellen** fügt Telefonkontakte hinzu, ohne sie mit vorhandenen zusammenzuführen. Prüfen Sie zuerst die neueste `.vcf`. Zweimaliges Wiederherstellen derselben Sicherung kann Duplikate erzeugen.

## Erwartetes Ergebnis

Die Seite Kontakte zeigt eine aktuelle Zeit unter **Letzte Sicherung**. Im aktiven Workspace liegt eine datierte vCard unter **Mobile Backup / [Gerätename] / Contacts**.

## Grenzen und wichtige Details

dosya exportiert alle vom Betriebssystem zugänglichen Kontakte ohne Kontoauswahl. Beim Wiederherstellen werden Kontakte hinzugefügt, ohne mit vorhandenen zusammengeführt zu werden. Duplikate sind möglich.

## Weitere Anleitungen

- [Mobile Berechtigungen verwalten](/account/mobile-permissions)
- [Mobile Sicherungseinstellungen wählen](/files/mobile-backup-settings)
