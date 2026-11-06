---
{
  "articleId": "hc-notifications-load-older",
  "locale": "de",
  "revision": 1,
  "title": "Ältere dosya-Benachrichtigungen laden",
  "summary": "Laden Sie die nächste Seite mit 30 Einträgen. Erfahren Sie, wann „Mehr laden“ verschwindet und was hilft, wenn ältere Kontobenachrichtigungen fehlen.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal geprüft am 2026-10-14 anhand von apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts und apps/api/src/lib/notifications/query.ts. Bei der Prüfung der Seitennavigation wurde keine Produktions-API aufgerufen und keine Benachrichtigung als gelesen markiert oder geschlossen.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "ältere Benachrichtigungen laden",
    "Posteingang für Benachrichtigungen",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
Die vollständige Benachrichtigungsseite lädt jeweils 30 Einträge. **Mehr laden** ruft Einträge ab, die vor dem letzten Zeitstempel der aktuellen Seite erstellt wurden. Persönliche und allgemeine Mitteilungen erscheinen gemeinsam, die neuesten zuerst. Die neue Seite wird an die sichtbare Liste angehängt.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Ältere Einträge laden: von der letzten sichtbaren Benachrichtigung über den Ladezustand zur ergänzten Liste." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Beim Laden älterer Einträge bleibt die aktuelle Liste sichtbar. Der Abruf folgt dem Cursor des Servers. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Öffnen Sie `/notifications`, während Sie im richtigen Konto angemeldet sind. Die Liste enthält dessen zulässige Mitteilungen aus allen Workspaces. Ein Wechsel des aktiven Workspaces erzeugt keinen eigenen Verlauf. Weder Tarif noch Workspace-Berechtigungen steuern den Zugriff auf diese Kontoseite.

Der Server lässt geschlossene Einträge, abgelaufene persönliche Mitteilungen und durch den Kanal **In-App** ausgeblendete Einträge weg. Bei allgemeinen Mitteilungen berücksichtigt er auch, ob die Ereignisgruppe deaktiviert ist. Deshalb kann der verfügbare Verlauf kürzer als erwartet sein.

## Schritte

1. Wählen Sie die Glocke mit der Beschriftung **Benachrichtigungen** und dann **Alle ansehen**.
2. Warten Sie, bis die erste Seite geladen ist. Die neuesten zulässigen Einträge stehen zuerst unter **Heute** und **Früher**. Maßgeblich ist die lokale Mitternacht im Browser.
3. Scrollen Sie unter die Liste und wählen Sie **Mehr laden**.
4. Prüfen Sie während des Abrufs, ob die Schaltfläche **Lädt …** anzeigt und deaktiviert ist.
5. Warten Sie, bis ältere Einträge unter der vorhandenen Liste erscheinen.
6. Wiederholen Sie dies, bis die Schaltfläche verschwindet. Sie entfällt, sobald der Server keinen weiteren Cursor liefert.

Im Web lässt sich die Seitengröße nicht wählen. Die API erlaubt bis zu 50 Einträge, diese Ansicht fordert jedoch immer 30 an. Das Laden einer weiteren Seite liest nur Daten: Die Einträge werden weder als gelesen markiert noch geschlossen.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kontoangaben im dosya-Profil zur Prüfung, welchem Konto der ältere Benachrichtigungsverlauf gehört." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Benachrichtigungsverlauf gehört zum angemeldeten Konto. Prüfen Sie, ob erwartete Einträge zu einem anderen Konto gehören. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Wenn die nächste Seite fehlt

Fehlt **Mehr laden**, enthält das Ergebnis keinen weiteren Cursor. Prüfen Sie bei einem fehlenden älteren Eintrag zuerst, ob er geschlossen oder abgelaufen ist, durch **In-App** ausgeblendet wird oder zu einer deaktivierten Gruppe gehört. Kehrt die Schaltfläche nach einem Verbindungsfehler zurück, ohne dass Einträge hinzukommen, stellen Sie die Verbindung wieder her und wählen Sie sie erneut. Die Liste bleibt sichtbar. Nach dem Neuladen beginnen Sie wieder bei den neuesten 30 Einträgen.

Der Cursor vergleicht Zeitstempel und fordert nur Einträge an, die älter als der zuletzt zurückgegebene Eintrag sind. Wird dieselbe Mitteilung wiederholt übersprungen oder doppelt geladen, notieren Sie deren angezeigte Zeit und Titel, bevor Sie den Support kontaktieren.

## Erwartetes Ergebnis

Jeder erfolgreiche Abruf ergänzt die Liste um eine ältere, chronologisch sortierte Seite, ohne den Lesestatus zu ändern. Nach dem ältesten zulässigen Ergebnis wird **Mehr laden** nicht mehr angezeigt.

## Weitere Anleitungen

- [dosya-Posteingang für Benachrichtigungen öffnen](/account/notifications-open-inbox)
- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [Benachrichtigungsprobleme beheben](/troubleshooting/notifications)
