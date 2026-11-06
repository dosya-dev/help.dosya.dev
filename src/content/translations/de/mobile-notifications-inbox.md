---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "de",
  "revision": 1,
  "title": "Mobilen Posteingang für Benachrichtigungen öffnen",
  "summary": "Verwalten Sie den kontoweiten mobilen Posteingang: je 30 Einträge laden, Lesestatus ändern, Hinweise schließen, Ziele öffnen und nach Offline-Fehlern fortfahren.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts und Benachrichtigungsabfragetests geprüft. Keine produktiven Posteingangsdaten gelesen.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobiler Posteingang",
    "Mobile Aktivität und Benachrichtigungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
Der mobile Posteingang vereint persönliche Benachrichtigungen und aktive allgemeine Kontomitteilungen, die neuesten zuerst. Er gilt kontoweit. Der aktive Workspace filtert die Einträge nicht.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Mobiler Posteingang mit Ungelesen-Anzeige, Today und Earlier, 30 Einträgen je Seite, Lesen und Schließen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Posteingang führt aktuelle Kontobenachrichtigungen zusammen, die neuesten zuerst. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Tippen Sie neben der Workspace-Suche auf die Glocke. Die Ungelesen-Anzeige zählt bis 99 genau, darüber steht **99+**. Die Übersicht wird neu geladen, sobald die App wieder im Vordergrund ist, und gilt **30 Sekunden** als aktuell.
2. Lesen Sie unter **Benachrichtigungen** die Abschnitte **Heute** und **Früher**. Maßgeblich für die Gruppierung ist die lokale Mitternacht des Geräts. Relative Zeiten erscheinen als gerade eben, Minuten, Stunden oder Tage.
3. Tippen Sie auf eine Zeile, um sie als gelesen zu markieren und ein unterstütztes Ziel zu öffnen. Der farbige Punkt zeigt ungelesene Einträge.
4. Schließen Sie eine Zeile über deren Schließen-Schaltfläche. Der Hinweis wird für dieses Konto ausgeblendet. Die genannte Ressource bleibt unverändert.
5. Gibt es ungelesene Einträge, wählen Sie im Kopf **Alle als gelesen**. Das ändert den Lesestatus, lässt aber die Zeilen im Posteingang.
6. Scrollen Sie zum Ende, um ältere Seiten automatisch zu laden. Mobil werden jeweils **30 Einträge** angefragt. Der Server begrenzt jede Anfrage auf **50** und nutzt die Erstellungszeit der vorherigen Seite als Seitenmarke.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite als Verfügbarkeitsreferenz für den kontoweiten Posteingang." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie einen aktuellen Client für das beschriebene Lade-, Lesestatus- und Navigationsverhalten. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die API führt persönliche Einträge und allgemeine Mitteilungen vor der Seitenbegrenzung zusammen. Abgelaufene persönliche Hinweise, geschlossene Einträge, deaktivierte allgemeine Mitteilungen und durch **In der App** unterdrückte Inhalte fehlen. Das Telefon entfernt doppelte Benachrichtigungs-IDs und sortiert erneut.

## Erwartetes Ergebnis

Die Liste zeigt für Sie sichtbare, nicht geschlossene Nachrichten des aktuellen Kontos, die neuesten zuerst. Liefert die Abfrage keine Zeilen, erscheint mobil **Sie sind auf dem neuesten Stand.**

## Fehlerbehebung

**Wieder ungelesen.** Die Änderung ist vorläufig. Bei einem Serverfehler wird der Status wiederhergestellt oder neu geladen: **Benachrichtigungen konnten nicht als gelesen markiert werden.** Verbinden Sie sich erneut und versuchen Sie es einmal.

**Ein geschlossener Eintrag kehrt zurück.** Auch das Schließen wird vorläufig angezeigt. Scheitert die Anfrage, wird die vorläufige lokale Anzeige gelöscht und die Serverliste neu geladen.

**Bei Fehlern fehlt die Zahl an der Glocke.** Bei Fehlern der Übersicht bleibt die Glocke nutzbar, zeigt aber keine erfundene Zahl. Öffnen Sie den Posteingang nach dem Neuverbinden.

## Weitere Anleitungen

- [Benachrichtigungsberechtigung dieses Telefons prüfen](/account/mobile-permissions)
- [Unvollständigen mobilen Posteingang untersuchen](/troubleshooting/notifications)
