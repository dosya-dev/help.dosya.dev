---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "de",
  "revision": 1,
  "title": "Optionale Benachrichtigungsgruppen eingrenzen",
  "summary": "Grenzen Sie alle 14 Ereignisgruppen und zwei ausdrücklich zu aktivierende Dateihinweise ein. Behalten Sie Pflichtmeldungen und beachten Sie die Kanalvorgaben.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal im Quelltext anhand von apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx und Gruppeneinstellungstests geprüft. Produktive Einstellungen blieben unverändert.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Benachrichtigungs-Ereignisgruppen eingrenzen",
    "Diagnose der Benachrichtigungszustellung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
Dosya liefert **14** Ereignisgruppen vom Server, damit Mobil-, Web- und Desktop-App dieselbe Auswahl zeigen: Security and sign-in, Account, Team and permissions, Billing and storage, File activity, Share links, File requests, Comments, Sync and backup, Imports and transfers, Integrations and API, Support and legal, Product updates und System.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Schritte für 14 Servergruppen, verpflichtende Ausnahmen und zwei Zusatzschalter unter File activity." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Übergeordnete Gruppen schalten optionale Untereinträge stumm. Verpflichtende Katalogeinträge bleiben als solche ausgewiesen. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Benachrichtigungseinstellungen und scrollen Sie zu **Benachrichtigungsthemen**.
2. Schalten Sie die Gruppe unerwünschter optionaler Meldungen ab. Sie sperrt alle untergeordneten optionalen Schalter.
3. Stellen Sie unter **File activity** die genauere Auswahl **Uploads to your workspace** und **Daily activity summary** ein, falls sichtbar. Beide sind standardmäßig aus und müssen einzeln aktiviert werden.
4. Lesen Sie die Pflichthinweise, bevor Sie davon ausgehen, dass keine Meldungen mehr eintreffen. Verpflichtende Einträge umgehen den Gruppenschalter.
5. Öffnen Sie die Einstellungen erneut, prüfen Sie den wirksamen Serverwert und testen Sie ein Ereignis der geänderten Gruppe.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilbereich für Server-Ereignisgruppen und ausdrücklich zu aktivierende Dateihinweise." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lesen Sie die Gruppenbeschreibungen und Pflichthinweise vor dem Abschalten optionaler Themen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Uploads to your workspace** bündelt je Ordner und Stunde eine Übersicht, wenn andere Personen Dateien hinzufügen. **Daily activity summary** zählt morgens Umbenennungen und Verschiebungen des Vortags. Ist File activity abgeschaltet, werden beide auch bei aktivem Unterschalter unterdrückt. Beim erneuten Aktivieren der Gruppe werden sie nicht automatisch aktiviert.

Eine gespeicherte Auswahl für Gruppen ersetzt die Kanalvorgaben gewöhnlicher Benachrichtigungstypen. Kanalhauptschalter entscheiden weiter, ob ein zulässiges Ereignis In-App, E-Mail oder Push nutzt. Verpflichtende E-Mail bleibt die genannte Ausnahme.

## Erwartetes Ergebnis

Nur optionale Benachrichtigungen der stummgeschalteten Gruppe werden unterdrückt. Andere Gruppen behalten ihre Werte, Zusatzschalter für Dateiaktivitäten zeigen den wirksamen Zustand und Pflichtmeldungen bleiben durch den Serverhinweis erkennbar.

## Fehlerbehebung

**Ein Unterschalter ist deaktiviert.** Die übergeordnete Gruppe ist aus. Aktivieren Sie sie vor der Änderung der genaueren Auswahl.

**Trotz aktivem File activity fehlen Upload-Hinweise.** Aktivieren Sie **Uploads to your workspace** ausdrücklich. Das Aktivieren der Gruppe hebt die standardmäßige Deaktivierung dieses Typs nicht auf.

**Ein Pflichthinweis kommt trotzdem an.** Das ist bei verpflichtenden Katalogeinträgen zu erwarten. Gruppenhinweis und Zustellungskanalanleitung erklären, welcher Kanal abschaltbar ist.

## Weitere Anleitungen

- [Einzelne Benachrichtigungsthemen einstellen](/account/notification-preferences)
- [Zustellung stummer Gruppen prüfen](/troubleshooting/notifications)
