---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "de",
  "revision": 1,
  "title": "Posteingang für Dosya-Benachrichtigungen öffnen",
  "summary": "Nutzen Sie die Glocke und den vollständigen Posteingang. Lernen Sie die Ungelesen- und Leeranzeigen kennen und vermeiden Sie, noch benötigte Kontoaktivität aus der Liste zu entfernen.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx und apps/api/src/lib/notifications/query.ts geprüft und validiert. Die Prüfung war lesend. Im produktiven Posteingang wurde nichts geöffnet, gelesen oder geschlossen.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Benachrichtigungsposteingang öffnen",
    "Benachrichtigungsposteingang",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
Die Glockenvorschau zeigt die jüngsten Kontoaktivitäten. **Alle ansehen** öffnet den vollständigen Posteingang mit Seitenaufteilung. Beide bündeln zulässige Aktivität des angemeldeten Kontos, statt auf den ausgewählten Workspace zu filtern.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="Von der Glocke Notifications zur Vorschau letzter Meldungen und zum vollständigen Posteingang, Neueste zuerst." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie für die jüngsten Aktivitäten die Glocke. Nutzen Sie See all für den Kontoverlauf mit Seitenaufteilung. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Glocke zeigt

Die Glocke ist mit **Benachrichtigungen** beschriftet. Ihre Markierung zeigt die Anzahl ungelesener Einträge, sichtbar höchstens **99+**. Beim Öffnen werden die neuesten Einträge als **Heute** und **Früher** gruppiert. Maßgeblich ist die lokale Tagesgrenze des Geräts.

Die Vorschau enthält **Alle als gelesen markieren**, **Alle ansehen** und **Einstellungen**. **Alle als gelesen markieren** leert die lokale Markierung sofort und setzt alle aktuellen Kontobenachrichtigungen auf gelesen, auch nicht geladene ältere Seiten. Der Status „ungelesen“ lässt sich nicht wiederherstellen. **Einstellungen** öffnet `/profile/notifications`.

Die Auswahl einer Karte mit Ziel markiert sie als gelesen und öffnet ihren gespeicherten Pfad. **Schließen** oder eine Schließen-Aktion in der Karte entfernt den Eintrag ohne Rückgängig-Funktion aus dem Posteingang. Prüfen Sie Titel, Text, handelnde Person und Ziel vor dem Schließen wichtiger Sicherheits-, Abrechnungs- oder Freigabeaktivität.

## Schritte

1. Prüfen Sie das Konto im Avatar-Menü und wählen Sie die Glocke mit der zugänglichen Beschriftung **Benachrichtigungen**.
2. Warten Sie bei **Lädt …**. Sind keine Einträge zulässig, erscheint **Sie sind auf dem neuesten Stand.**
3. Prüfen Sie Ungelesen-Punkte, relative Zeiten wie **gerade eben**, **5m**, **2h** oder **3d** und die Tagesgruppen.
4. Wählen Sie **Alle ansehen** für `/notifications`.
5. Lassen Sie die neueste Seite laden. Ohne Einträge meldet sie **Noch keine Einträge.**
6. Wählen Sie eine Benachrichtigung nur, wenn Sie ihr Ziel öffnen und sie als gelesen markieren möchten.
7. Nutzen Sie unter einer nicht leeren Seite **Mehr laden**, wenn ältere zulässige Einträge verbleiben.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kontoprofil zur Zuordnung des Posteingangs zum gewünschten angemeldeten Dosya-Nutzer." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Posteingang gehört zum Konto. Eine unerwartet leere Ansicht kann daher am falschen aktiven Konto liegen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn Aktivität fehlt

Prüfen Sie unter **Profil → Mitteilungen**, ob **In-App** aktiv ist. Die Posteingangsabfrage blendet geschlossene Einträge, abgelaufene persönliche Einträge und per Gruppenwahl stumme Rundsendungen aus. Bei einem vorübergehenden Fehler der Übersicht oder Liste bleibt der bisherige Clientzustand erhalten. Stellen Sie die Verbindung wieder her und öffnen Sie die Glocke vor Einstellungsänderungen erneut.

Das Öffnen der Posteingangsansicht markiert nicht alle Einträge als gelesen. Erst das Öffnen eines Ziels, **Alle als gelesen markieren** oder eine ausdrückliche Aktion ändern den Zustand.

## Erwartetes Ergebnis

Die Glocke zeigt die aktuelle Zahl ungelesener Einträge und die jüngsten zulässigen Aktivitäten. **Alle ansehen** öffnet den Kontoverlauf mit neuesten Einträgen zuerst, Tagesgruppen und Seitenaufteilung. Der Lese- oder Schließen-Zustand ändert sich erst durch die entsprechende Aktion.

## Weitere Anleitungen

- [Ältere Dosya-Benachrichtigungen laden](/account/notifications-load-older)
- [Ereignisgruppen für Benachrichtigungen wählen](/account/notifications-event-groups)
- [Benachrichtigungsfehler beheben](/troubleshooting/notifications)
