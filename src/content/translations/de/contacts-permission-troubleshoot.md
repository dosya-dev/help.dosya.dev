---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Mobilen Kontaktzugriff wieder erlauben",
  "summary": "Erlauben Sie dosya wieder Kontaktzugriff. Verstehen Sie den Anfragezeitpunkt und aktivieren Sie Sicherung oder Wiederherstellung, ohne das Adressbuch unerwartet freizugeben.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts und zugehörigen Tests geprüft. Produktionsgeräte-Berechtigungsdialoge nicht ausgeführt.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Kontaktberechtigung Fehler beheben",
    "Mobile Kontaktsicherung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosya kann auf der mobilen Seite **Kontakte** oder beim Wiederherstellen einer offenen vCard Adressbuchzugriff anfragen. Telefonberechtigung und Workspace-Cloud-Regeln werden getrennt geprüft.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="Kontaktzugriff wiederherstellen: dosya-Erklärung lesen, Geräteeinstellungen öffnen und aktivierte Sicherungsaktionen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie den Berechtigungszustand von dosya bis zur Entscheidung des Betriebssystems. Prüfen Sie danach, ob beide Kontaktaktionen aktiv sind. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verhalten der Berechtigung

Vor der Freigabe erklärt die Seite **Kontakte** den Export des Adressbuchs als eine .vcf-Datei in den Workspace und zeigt **Der Zugriff erfolgt erst, wenn Sie auf „Erlauben“ tippen.** Beim Öffnen wird nur der Berechtigungszustand geprüft; ein Dialog erscheint nicht. **Kontakte jetzt sichern** und **Letzte Sicherung wiederherstellen** bleiben deaktiviert, solange Kontaktzugriff nicht erlaubt ist oder ein aktiver Workspace fehlt.

Auf der Seite **Kontakte** kann nur **Kontaktzugriff erlauben** den Dialog öffnen, bevor beide Aktionen aktiviert sind. Die Beschriftung lautet dann **Anfrage läuft…**. Ein gleichzeitiger zweiter Tipp wird ignoriert. Nach Ablehnung verschwindet die Schaltfläche. dosya zeigt **Der Zugriff auf Kontakte wurde abgelehnt. Sie können ihn in den Geräteeinstellungen aktivieren und anschließend hierher zurückkehren.**

Ein zweiter Weg liegt außerhalb dieser Seite: Öffnen Sie unter **Dateien** eine `.vcf`-Datei und wählen Sie in den Aktionen **Auf dem Smartphone wiederherstellen**. Dabei wird vor dem Hinzufügen von Kontakten der Kontaktzugriff angefragt. Bei Ablehnung erscheint **Der Zugriff auf Kontakte wurde verweigert.** und kein Kontakt wird hinzugefügt.

## Schritte

1. Öffnen Sie mobil **Einstellungen** → **Kontakte**.
2. Wählen Sie einmal **Kontaktzugriff erlauben** und bestätigen Sie die Anfrage des Betriebssystems.
3. Wurde der Zugriff zuvor abgelehnt, erlauben Sie dosya den Kontaktzugriff in den Geräteeinstellungen.
4. Kehren Sie zurück. Die Seite prüft die Berechtigung, wenn sie wieder aktiv wird.
5. Aktivieren Sie einen Workspace und starten Sie Sicherung oder Wiederherstellung. Beide Aktionen auf **Kontakte** benötigen ihn und erlaubten Kontaktzugriff. Eine Ablehnung auf tieferer Ebene lautet **Der Zugriff auf Kontakte wurde verweigert.**

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Verfügbarkeitskarten zeigen, dass Kontaktberechtigungen zur installierten Telefon-App gehören." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Den Kontaktzugriff regeln der installierte Client und die Datenschutzeinstellungen des Telefons, nicht die Hilfe im Browser. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Meldet das Betriebssystem erlaubten Zugriff, verschwindet die Erklärung. Mit aktivem Workspace sind beide Aktionen auf der Seite **Kontakte** aktiv. Rolle, Sperre, Ordner, Kontingent und Netzwerk können Cloud-Aktionen weiter verhindern.

Ein späterer Entzug der Berechtigung verhindert neue Scans und Wiederherstellungen. Er löscht keine vorhandenen Cloud-vCards, bereits hinzugefügten Telefonkontakte oder aus Dateien geteilten Kopien.

## Fehlerbehebung

- **Der Dialog kehrt nicht zurück.** Erlauben Sie den Zugriff in den Geräteeinstellungen und öffnen Sie Kontakte erneut.
- **Schaltflächen bleiben deaktiviert.** Wählen Sie einen aktiven Workspace. Verlassen Sie die Seite und öffnen Sie sie erneut, damit die Berechtigung geprüft wird.
- **Sicherung scheitert weiter.** Prüfen Sie Ordnererstellung, Uploadberechtigung und Speicher.
- **Letzte Wiederherstellung scheitert.** Prüfen Sie Erreichbarkeit und Downloadberechtigung.

## Weitere Anleitungen

- [Mobile Berechtigungen](/account/mobile-permissions)
- [Mobile Sicherungseinstellungen](/files/mobile-backup-settings)
