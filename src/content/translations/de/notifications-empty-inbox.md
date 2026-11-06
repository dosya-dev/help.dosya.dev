---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "de",
  "revision": 1,
  "title": "Leeren Posteingang für Benachrichtigungen prüfen",
  "summary": "Prüfen Sie bei leerem Posteingang das Konto, den In-App-Kanal, geschlossene oder abgelaufene Einträge, weitere Seiten und die Verbindung. Testen Sie danach erneut.",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal geprüft am 2026-10-14 anhand von apps/mobile/app/notifications.tsx, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/query.ts, apps/mobile/src/notifications/inbox.ts und Tests für Posteingang und Abfragen. Es wurde keine Benachrichtigung aus der Produktion eingesehen oder geschlossen.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "leerer Posteingang für Benachrichtigungen",
    "Posteingang für Benachrichtigungen",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
Ein leerer Posteingang kann bedeuten: Es gibt keine sichtbaren Mitteilungen, alle wurden geschlossen, der Kanal **In-App** ist deaktiviert oder für das Konto liegt keine zulässige Benachrichtigung vor. Daraus folgt nicht, dass in allen Workspaces nichts geschieht.

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="Leeren Posteingang prüfen: angemeldetes Konto, In-App-Kanal, Gruppen, geschlossene und abgelaufene Einträge sowie Neuladen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ein leeres Ergebnis hängt von Sichtbarkeit und Zustellung ab, nicht allein von der Workspace-Auswahl. <a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die E-Mail-Adresse in den mobilen Einstellungen oder im Web-Profil. Der kontoweite Verlauf wird nie zwischen Konten übertragen.
2. Tippen Sie mobil auf die Glocke. Ist die gemeinsame Liste leer, steht dort **Sie sind auf dem neuesten Stand.** Im Web zeigt die vollständige Seite **Noch keine Einträge.**
3. Prüfen Sie **In-App** in den Benachrichtigungseinstellungen. Ist der Kanal aus, fehlen persönliche und allgemeine Einträge im Posteingang. Einträge können gespeichert bleiben. Separat aktivierte E-Mail- oder Push-Zustellungen sind möglich.
4. Prüfen Sie die Ereignisgruppen. Allgemeine Mitteilungen aus deaktivierten Gruppen fehlen. Optionale persönliche Ereignisse wurden möglicherweise nie gespeichert.
5. Stellen Sie die Verbindung wieder her und öffnen Sie den Posteingang erneut. Mobil werden die neuesten 30 Einträge und am Listenende ältere Seiten geladen. Im Web gibt es **Mehr laden**.
6. Lösen Sie mit einem zweiten Konto oder mithilfe eines anderen Mitglieds ein harmloses, zulässiges Ereignis aus. Laden Sie die App neu oder holen Sie sie in den Vordergrund.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="dosya-Profil zur Prüfung, welchem Konto der leere Posteingang gehört." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie bei fehlenden Benachrichtigungen zuerst die Konto-E-Mail-Adresse. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Der Server lässt abgelaufene persönliche Mitteilungen und Einträge mit einem Schließzeitstempel weg. Bei aktiven allgemeinen Mitteilungen berücksichtigt er auch, ob die Kontogruppe deaktiviert oder der Eintrag geschlossen ist. Als gelesen markierte Einträge bleiben sichtbar. Erst das Schließen entfernt sie.

## Erwartetes Ergebnis

Entweder erscheint das Testereignis im Posteingang, oder die Prüfung grenzt die Ursache ein: Konto, Kanal, Gruppe, abgelaufener oder geschlossener Eintrag oder Verbindung.

## Fehlerbehebung

**Die Glocke zeigt null, Einträge sind aber sichtbar.** Gelesene Einträge bleiben sichtbar und zählen nicht als ungelesen. **Alle als gelesen markieren** ändert die Anzahl, nicht die Aufbewahrung.

**Ein Workspace-Wechsel ändert nichts.** Der Posteingang gehört zum Konto, nicht zum aktiven Workspace. Für das Ziel einer geöffneten Mitteilung kann dennoch ein Workspace-Wechsel nötig sein.

**Ein Testereignis kommt nur per E-Mail an.** Verpflichtende E-Mails können den E-Mail-Schalter umgehen, während In-App oder Push deaktiviert bleibt. Testen Sie das normale Kanalverhalten mit einem optionalen Ereignis.

## Weitere Anleitungen

- [Einstellungen für Mitteilungen im Posteingang wiederherstellen](/account/notification-preferences)
- [Ursache einer leeren Benachrichtigungsliste ermitteln](/troubleshooting/notifications)
