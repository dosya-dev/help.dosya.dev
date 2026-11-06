---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Einladung erneut senden",
  "summary": "Senden Sie eine aktive Workspace-Einladung erneut. Beachten Sie fünf Minuten Wartezeit und prüfen Sie, was der Empfänger erhält. Die Gültigkeit verlängert sich nicht.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/teams.tsx, Team-, Wiederholungsversand- und Einladungsannahme-APIs, apps/api/src/lib/workspace.ts und Wartezeittests geprüft. Lokal bestätigt, ohne Produktionsanfrage oder echte Empfänger-E-Mail.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "Workspace-Einladung erneut senden",
    "Team-Einladung erneut senden",
    "Einladungsgültigkeit",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Senden Sie erneut, wenn Adresse und Rolle noch stimmen, der Empfänger die erste E-Mail aber nicht findet. dosya nutzt dieselbe an die E-Mail-Adresse gebundene Einladung mit dem ursprünglichen Gültigkeitsdatum. Das unterscheidet erneutes Senden von Widerruf und Neuerstellung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Workspace-Einladung von Team erneut senden: Empfänger, Rolle, Link und Gültigkeit bleiben gleich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erneut senden verschickt die vorhandene Einladung nochmals. Empfänger, zugewiesene Rolle, Annahmelink und Frist bleiben gleich. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor erneutem Senden

Öffnen Sie den gewünschten Workspace und **Team**. Die Seite erfordert **Team aufrufen** und **Teammitglieder ansehen**. Für erneutes Senden ist **Mitglieder einladen** erforderlich. Auch eine benutzerdefinierte Rolle kann dies ausführen, wenn die Berechtigung aktiviert ist.

Die Zeile unter **Ausstehende Einladungen** zeigt E-Mail-Adresse, einladende Person, Restgültigkeit und Rolle, keinen Zeitstempel des letzten Versands. Hier stehen nur aktive Einladungen. Angenommene, widerrufene oder abgelaufene Einträge fehlen.

Prüfen Sie E-Mail und Rolle vor Versand. Der Empfänger muss sich zur Annahme mit derselben Adresse anmelden. Wählen Sie bei falscher Adresse oder Rolle **Widerrufen** und erstellen Sie eine neue Einladung. **Erneut senden** kann keinen der beiden Werte ändern.

## Schritte

1. Suchen Sie unter **Team** die Adresse unter **Ausstehende Einladungen**.
2. Lesen Sie Rollenmarkierung und **verbleibende Gültigkeit:** dieser Zeile.
3. Wählen Sie einmal **Erneut senden**. Während der Anfrage ist die Schaltfläche deaktiviert und zeigt eine Ladeanzeige.
4. Warten Sie auf **Neu eingeladen** mit der Bestätigung des erneuten E-Mail-Versands an die Adresse.
5. Der Empfänger öffnet die neueste dosya-Einladungs-E-Mail und wählt vor Fristende **Accept invitation**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Offene Team-Einladung mit Empfängeradresse, einladender Person, Restgültigkeit, Rolle sowie Kopieren, erneut Senden und Widerrufen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die offene Zeile vor Erneut senden. Über Link kopieren können Sie dieselbe Annahme-URL bei Bedarf manuell zustellen. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was der Empfänger erhält

dosya sendet eine weitere E-Mail mit Workspace-Name, Rolle, Annahme- und Ablehnungslinks sowie bestehendem Gültigkeitsdatum. Gehört die Adresse schon zu einem dosya-Konto, erhielt es auch die ursprüngliche Einladung als App-Benachrichtigung mit **Accept invitation** sowie bei Aktivierung als Push-Benachrichtigung.

Erneutes Senden setzt die ursprüngliche Siebentagesfrist nicht zurück. Token und Rolle bleiben gleich. Zwischen Sendungen derselben Einladung liegen fünf Minuten Wartezeit, gemessen ab Erstversand oder letztem erfolgreichen erneuten Versand.

Erneutes Senden reserviert keinen Mitgliedsplatz. Ein Workspace im Free-Tarif darf höchstens fünf Mitglieder ohne Inhaber aufnehmen. dosya prüft das bei Annahme erneut. Ist der Workspace vorher voll, meldet die Annahme **Free plan workspaces can have at most 5 members. Upgrade to add more.**.

## Wenn erneutes Senden scheitert

- **This invite was just re-sent. Try again in N minutes.** Warten Sie die fünf Minuten ab. Weitere Klicks verkürzen sie nicht.
- **This invite has expired. Send a new one.** Öffnen Sie **Zum Workspace einladen** → **E-Mail-Einladung** und erstellen Sie einen Ersatz. Der alte Link bleibt ungültig.
- **This invite was already accepted** oder **This invite was revoked** bedeutet, dass die Einladung nicht mehr versendbar ist. Laden Sie **Team** für aktuelle Mitgliedschaften und offene Zeilen neu.
- **You don't have permission to resend invites** bedeutet, dass der Rolle **Mitglieder einladen** fehlt. Eine rollenverwaltende Person muss dies ergänzen oder selbst erneut senden.
- **Email is not configured on this server** oder **The email could not be sent. Try again later.** bedeutet: Kein erfolgreicher erneuter Versand wurde erfasst. Versuchen Sie es später oder stellen Sie über **Link kopieren** die aktive URL auf anderem Weg zu.

Widerruf wirkt sofort und ist endgültig. Der Link nimmt niemanden mehr auf. Ein eingeladener Empfänger mit dosya-Konto erhält eine Rücknahmebenachrichtigung in der App. Danach ist eine neue Einladung nötig.

## Erwartetes Ergebnis

Der Absender sieht **Neu eingeladen**. Der Empfänger erhält eine neue E-Mail für dieselbe offene Einladung. Die Zeile behält Rolle und Restgültigkeit. Erneutes Senden wird auch als Einladungsaktivität erfasst.

## Weitere Anleitungen

- [Workspace-Rollen](/workspaces/roles)
- [Teammitglieder einladen](/workspaces/invite-team)
