---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "de",
  "revision": 1,
  "title": "Benachrichtigungen nach Tagen lesen",
  "summary": "Prüfen Sie die dosya-Benachrichtigungen Ihres Kontos in Eingangsreihenfolge: mit „Heute“, „Früher“, relativen Zeitangaben, Punkten für ungelesene Einträge und „Mehr laden“.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand lokaler Quellen geprüft: apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts und apps/api/src/pages/api/notifications/index.ts. Posteingangsdaten aus der Produktion wurden nicht eingesehen.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Benachrichtigungen nach Tagen prüfen",
    "Posteingang für Benachrichtigungen",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
Im Posteingang stehen persönliche und aktive allgemeine Mitteilungen zusammen, die neuesten zuerst. Der erste Abruf liefert 30 Einträge. Der Dienst erlaubt höchstens 50 pro Seite. Die Web-App ruft mit **Mehr laden** jeweils die nächsten 30 ab.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Posteingang mit Glockenmenü, Tagesgruppen, Punkt für ungelesene Einträge, Aktion zum Schließen und Navigation zu älteren Einträgen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Tagesgruppen richten sich nach der Erstellung, nicht der Zustellung. Über „Mehr laden“ und den Cursor folgen jeweils 30 ältere Mitteilungen. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie das Glockenmenü und wählen Sie die vollständige Ansicht **Benachrichtigungen**.
2. Lesen Sie zuerst **Heute**. Die Grenze ist Mitternacht in der lokalen Browserzeitzone. Ändern sich Geräteuhr oder Zeitzone, kann eine Mitteilung die Gruppe wechseln.
3. Unter **Früher** finden Sie alle bereits geladenen älteren Einträge. Es gibt keine eigenen Gruppen für gestern oder einzelne Kalenderdaten.
4. Die kleine Zeitangabe zeigt die verstrichene Zeit: **gerade eben**, Minuten wie 8m, Stunden wie 3h oder ganze Tage wie 2d.
5. Ein grüner Punkt markiert ungelesene Einträge. Beim Öffnen eines Eintrags mit verknüpftem Ziel wird er als gelesen markiert und das Ziel geöffnet. **Schließen** entfernt ihn aus dem sichtbaren Posteingang. Schließen ist etwas anderes als Lesen.
6. Wählen Sie für ältere Einträge **Mehr laden**, bis die Schaltfläche verschwindet. Abgelaufene, geschlossene oder durch den deaktivierten Kanal **In-App** ausgeblendete Einträge werden nicht geliefert.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kontoangaben im dosya-Profil zur Prüfung, zu welchem angemeldeten Konto der angezeigte Benachrichtigungsverlauf gehört." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das aktive Konto im Profil, bevor Sie dessen Benachrichtigungen unter „Heute“ und „Früher“ vergleichen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Die Tagesüberschriften beziehen sich auf die Erstellung des Benachrichtigungseintrags, nicht auf den Eingang einer E-Mail oder das Erscheinen eines Push-Banners. Die Zustellung über die Kanäle erfolgt unabhängig und kann unterschiedlich lange dauern.

## Erwartetes Ergebnis

Die geladenen Mitteilungen stehen unter **Heute** oder **Früher**, nach Erstellungszeit absteigend sortiert. Weitere Seiten werden unter der Liste angehängt. Die Tageszuordnung bleibt gleich. **Mehr laden** verschwindet, sobald der Server keinen Cursor liefert. Enthält der Posteingang keine zulässigen Einträge, steht dort **Noch keine Einträge.**

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [Benachrichtigungsprobleme beheben](/troubleshooting/notifications)
