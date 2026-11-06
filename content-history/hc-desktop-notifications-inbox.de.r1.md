---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Benachrichtigungen prüfen",
  "summary": "Nutzen Sie die Desktop-Glocke und den Posteingang. Markieren Sie Einträge als gelesen oder schließen Sie sie, laden Sie ältere Seiten und prüfen Sie unterstützte Desktop-Aktionen.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts und apps/api/src/pages/api/notifications/index.ts geprüft. Produktivverhalten nicht getestet und keine Benachrichtigungszustände verändert.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Benachrichtigungsposteingang",
    "Desktop-Navigation und Benachrichtigungen",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
Desktop-Benachrichtigungen gehören zum angemeldeten dosya-Konto. Die Glocke in der Titelleiste zeigt zehn Einträge. **Alle ansehen** öffnet den Posteingang, in dem Sie ältere persönliche und allgemeine Nachrichten seitenweise laden können.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Desktop-Benachrichtigungen: Ungelesen-Zähler, Vorschau mit zehn Einträgen, View all und Aktionen im vollständigen Posteingang." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die Glocke für neue Aktivitäten. Öffnen Sie für ältere Einträge den vollständigen Posteingang. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie sich bei dem Konto an, dem die Benachrichtigung gehört. Der Posteingang ist kontobezogen und unabhängig von Tarif oder Workspace-Rolle.
- Prüfen Sie die Internetverbindung der Desktop-App. Der Ungelesen-Zähler wird alle 60 Sekunden neu geladen. Beim Öffnen der Glocke wird eine aktuelle Vorschau geladen.
- Benachrichtigungsaktionen führen tatsächliche Aktionen in dosya aus. Lesen Sie Titel, Text, handelnde Person, Alter und Ziel, bevor Sie eine Aktion wählen.

## Schritte

1. Wählen Sie die Glocke **Benachrichtigungen** in der Titelleiste. Ihre Beschriftung für Screenreader enthält die genaue Zahl ungelesener Einträge. Bei mehr als 99 zeigt die sichtbare Kennzeichnung **99+**.
2. Prüfen Sie unter **Benachrichtigungen** die zehn neuesten, nach Tagen gruppierten Einträge. Ungelesene Einträge haben einen Punkt und einen kräftiger dargestellten Titel. Darunter können eine relative Zeitangabe und der Name der handelnden Person stehen.
3. Klicken Sie eine Zeile an, um sie als gelesen zu markieren. Gibt es für den gespeicherten Web-Pfad ein Desktop-Ziel, öffnet dosya es ebenfalls. Andernfalls bleibt die Nachricht lesbar, ohne eine ungültige Seite zu öffnen.
4. Mit **Alle als gelesen markieren** markieren Sie alle aktiven persönlichen und allgemeinen Kontobenachrichtigungen als gelesen.
5. Wählen Sie **_Titel_ schließen**, um einen Eintrag auszublenden. Eingebettete Aktionen können ihn ebenfalls schließen oder zu einem unterstützten Desktop-Ziel führen.
6. Öffnen Sie über **Alle ansehen** die vollständige Seite **Benachrichtigungen**. Sie lädt je Seite 30 Einträge und zeigt **Ältere laden**, solange eine Seitenmarke vorhanden ist. Der Server erlaubt höchstens 50 je Anfrage.
7. Öffnen Sie über **Einstellungen** in der Vorschau die Desktop-Profileinstellungen, um Ihre Benachrichtigungseinstellungen zu ändern.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="dosya-Desktop-Übersicht mit der Benachrichtigungsglocke in der plattformspezifischen Titelleiste." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Glocke sitzt in der Titelleiste und öffnet sich auf jeder Desktop-Plattform zur sichtbaren Fensterseite hin. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Lesen, Schließen und Navigation

Lesen und Schließen ändern den Serverzustand. Der Ungelesen-Zähler muss anschließend neu geladen werden. Der vollständige Posteingang zeigt Änderungen sofort. Gelingt die Anfrage nicht, verwirft er den vorläufigen Zustand und lädt die maßgebliche Serverliste neu.

Schließen unterscheidet sich von Lesen. Gelesene Einträge bleiben im Verlauf. Geschlossene Einträge fehlen bei späteren Posteingangsabfragen. Die Desktop-App bietet dafür keine Rückgängig-Funktion. Prüfen Sie daher den Titel, bevor Sie auf das X klicken.

Benachrichtigungspfade werden als Web-Routen erstellt und bekannten Desktop-Zielen zugeordnet. Nicht unterstützte Navigationsaktionen werden ausgeblendet. Bei einer gültigen Nachricht kann ein Klick daher lediglich den Posteingang geöffnet lassen.

## Fehlerbehebung

- Bleibt **Lädt …** bestehen, ist meist die Sitzung abgelaufen oder die Netzwerkverbindung gestört. Stellen Sie die Verbindung wieder her, melden Sie sich bei Bedarf erneut an und öffnen Sie die Glocke.
- **Alles gelesen.** bedeutet, dass die aktuelle Abfrage keine sichtbaren Einträge enthält. Die Meldung kann auch nach dem Schließen des letzten Eintrags erscheinen.
- Bleibt der Zähler nach dem Markieren als gelesen unverändert, warten Sie auf das Speichern und Neuladen oder schließen und öffnen Sie die Glocke.
- Gelingt **Ältere laden** nicht, bleiben Sie auf der aktuellen Seite und versuchen Sie es später erneut. Geladene Benachrichtigungen werden anhand ihrer ID dedupliziert. Wiederholen erzeugt keine doppelten Zeilen.
- Benachrichtigungen eines anderen Kontos erscheinen nach dem Kontowechsel nicht. Wechseln Sie zum empfangenden Konto zurück.

## Erwartetes Ergebnis

Glocke und vollständiger Posteingang zeigen nur sichtbare Benachrichtigungen des angemeldeten Kontos. Der Lesestatus bleibt gespeichert. Schließen entfernt Einträge aus künftigen Listen. Ältere Seiten werden in Tagesgruppen geladen. Nur Aktionen mit gültigem Desktop-Ziel öffnen andere Ansichten.

## Weitere Anleitungen

- [dosya im Infobereich nutzen](/desktop/desktop-system-tray)
- [Desktop-Updates prüfen](/desktop/desktop-check-updates)
