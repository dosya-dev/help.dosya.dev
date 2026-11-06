---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "de",
  "revision": 1,
  "title": "Ereignisgruppen für Benachrichtigungen wählen",
  "summary": "Verwalten Sie auf einer Kontoseite alle 14 Benachrichtigungsgruppen und zwei häufige Ereignisse mit ausdrücklicher Zustimmung. Prüfen Sie Kanalvorgaben und verpflichtende Ereignisse.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts und apps/web/src/pages/profile/notifications.tsx geprüft. Kein produktives Ereignis wurde ausgelöst und keine Nutzereinstellung geschrieben.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "Benachrichtigungs-Ereignisgruppen",
    "Einstellungen zur Benachrichtigungszustellung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
Dosya bündelt etwa 100 einzelne Benachrichtigungstypen in 14 Schaltern. So teilen zusammengehörige Kontoereignisse eine Einstellung. Die Seite zeigt aktuelle Serverbeschriftungen und wirksame Werte. Jeder Klick speichert nur den geänderten Einstellungsschlüssel.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Ereignisgruppenauswahl mit Hauptkategorie, Pflichthinweis und untergeordneten Dateiaktivitätsoptionen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gruppenschalter steuern verwandte Ereignisse. Die zwei häufigen Zusatzschalter unter File activity brauchen eine eigene Zustimmung. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Die 14 Gruppen

- **Security and sign-in**: Anmeldungen, gescheiterte Versuche sowie Passwort-, E-Mail- und Zwei-Faktor-Änderungen.
- **Account**: Konto-/Workspace-Löschung, Inhaberschaftsübertragungen, Workspace-Einstellungen.
- **Team and permissions**: Einladungen, Mitgliedschaft, Rollen und Berechtigungsänderungen.
- **Billing and storage**: Zahlungen, Tarife, Verlängerungen und Speicherobergrenzen.
- **File activity**: Uploads, Löschen, Versionen und Sperren eigener Dateien.
- **Share links**: Aufrufe, Downloads und Linkgültigkeit.
- **File requests**: empfangene Uploads und nahende Fristen.
- **Comments**: neue Kommentare und Antworten zu Ihren Dateien.
- **Sync and backup**: Fehler, gestoppte Geräte, Konflikte und Telefonsicherung.
- **Imports and transfers**: Cloud-Importe, Downloads per URL und Verbindungsfehler.
- **Integrations and API**: API-Schlüssel, S3-Zugangsdaten und Webhook-Zustand.
- **Support and legal**: Ticketantworten, Urheberrecht und Moderation.
- **Product updates**: Funktionen, Verbesserungen und Tipps.
- **System**: geplante Wartung und Dienststörungen.

Standardmäßig sind alle Gruppen In-App zulässig. E-Mail gilt anfangs für Sicherheit, Konto, Team, Abrechnung, Anfragen, Synchronisierung, Support und System. Push gilt für Sicherheit, Abrechnung, Synchronisierung, Support und System. Der Ereigniskatalog kann weniger Kanäle erlauben. Die drei Hauptschalter unter **Zustellungskanäle** können einen Kanal global sperren.

## Schalter für häufige Ereignisse

Zwei Typen unter **File activity** sind nur nach ausdrücklicher Auswahl aktiv:

- **Uploads to your workspace** sendet höchstens eine Ordnerübersicht pro Stunde, wenn andere Personen Dateien hinzufügen.
- **Daily activity summary** zählt in einer morgendlichen Nachricht Umbenennungen und Verschiebungen des Vortags.

Bei abgeschaltetem **File activity** sind die Unterschalter deaktiviert. Erneutes Aktivieren der Gruppe aktiviert keine untergeordnete Option unbemerkt.

## Schritte

1. Öffnen Sie **Profil → Mitteilungen** und warten Sie auf die vom Server geladenen Gruppen.
2. Lesen Sie die Beschreibung und den kursiven Pflichthinweis der zu ändernden Kategorie.
3. Schalten Sie die Gruppe um. Die Anzeige ändert sich sofort. Eine Anfrage speichert nur diesen Einstellungsschlüssel.
4. Aktivieren Sie **File activity** vor der Auswahl einer untergeordneten Option.
5. Laden Sie die Seite neu und prüfen Sie die wirksamen Werte der Konto-API.
6. Lösen Sie ein unbedenkliches Ereignis der Kategorie aus. Prüfen Sie, ob nur ein zulässiger aktiver Kanal es empfängt.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilkontext zur Prüfung, zu wem die Ereignisgruppenauswahl gehört, vor Änderung der Kategorieschalter." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Diese Nutzereinstellungen hängen weder vom Workspace-Tarif noch von der Mitgliederrolle ab. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verpflichtende Ereignisse und Speicherfehler

**Immer aktiv** ersetzt den Schalter, wenn alle Katalogeinträge der Gruppe verpflichtend sind. Sind es nur einige, folgen optionale Einträge Ihrer Wahl. Die Seite warnt vor nicht abschaltbaren Nachrichten. Verpflichtende E-Mail wird auch bei abgeschalteter Gruppe oder deaktiviertem E-Mail-Kanal gesendet. Verpflichtende Push-/In-App-Zustellung beachtet weiter den Kanalhauptschalter.

Lehnt der Server das Speichern ab, stellt Dosya den alten Schalterwert wieder her und zeigt **Nicht gespeichert.** Versuchen Sie nach Wiederherstellung der Verbindung nur die betroffene Zeile erneut. Gruppenänderungen löschen keine Posteingangseinträge. Sie können gespeicherte Einstellungen später zurücknehmen.

## Erwartetes Ergebnis

Gruppe und untergeordnete Schalter behalten nach dem Neuladen ihre Werte. Neue optionale Aktivitäten unterliegen Gruppen-, Typ-, Katalog- und Kanalprüfungen. Das verpflichtende Verhalten wird weiterhin korrekt neben der betroffenen Kategorie beschrieben.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [E-Mail-Benachrichtigungen verwalten](/account/email-notifications)
- [Sicherheitsbenachrichtigungen prüfen](/account/security-notifications)
