---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "de",
  "revision": 1,
  "title": "Offene Workspace-Einladung erneut senden",
  "summary": "Senden Sie die aktive Siebentageseinladung erneut, ohne Token, Rolle oder Gültigkeit zu ändern. Beachten Sie fünf Minuten Wartezeit und prüfen Sie die offene Zeile.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts und packages/test-harness/tests/team.int.test.ts geprüft. Keine Produktions-E-Mail gesendet.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "Workspace-Einladung erneut senden",
    "offene Team-Einladungs-E-Mail",
    "dosya-Einladung nicht erhalten",
    "doppelte Einladung vermeiden",
    "Workspace-Mitglied einladen",
    "Cloud-Speicher im Team",
    "dosya-Hilfe"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
Erneutes Senden nutzt dieselbe an die E-Mail-Adresse gebundene Einladung samt verbleibender Gültigkeit. Es sendet eine weitere Nachricht. Weder entsteht eine zweite offene Zeile noch verlängert sich die Siebentagesfrist oder ändert sich die Rolle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Einladung erneut senden: genaue offene E-Mail-Adresse und aktiven Status prüfen, Bestätigung abwarten und neueste Nachricht annehmen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Senden Sie die bestehende aktive Zeile einmal erneut, ohne Rolle oder Gültigkeit zu ändern. Der Empfänger nutzt die neueste E-Mail mit dem passenden Konto. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Ihre Rolle braucht **Mitglieder einladen**. Ausgehende E-Mails müssen eingerichtet sein.
- Prüfen Sie unter **Ausstehende Einladungen** genaue Adresse, einladende Person, Rolle und Restgültigkeit.
- Bitten Sie den Empfänger, vor erneutem Senden Spam, Quarantäne und Filter zu prüfen.

## Schritte

1. Öffnen Sie **Team** und suchen Sie unter **Ausstehende Einladungen** die genaue Adresse.
2. Lesen Sie Rolle und **verbleibende Gültigkeit:**. Angenommene, widerrufene oder abgelaufene Einladungen lassen sich nicht erneut senden.
3. Wählen Sie in dieser Zeile einmal **Erneut senden**, statt neu einzuladen.
4. Warten Sie auf **Neu eingeladen — Die Einladungs-E-Mail wurde erneut an _Adresse_ gesendet.**
5. Prüfen Sie, ob genau eine offene Zeile mit ursprünglicher Rolle und Gültigkeit bleibt.
6. Bitten Sie den Empfänger, die neueste Nachricht zu nutzen und sich vor Annahme mit derselben E-Mail-Adresse anzumelden.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="dosya-Teamseite mit offenen Einladungen, Empfänger, Rolle und Aktionen zum Kopieren, erneuten Senden und Widerrufen." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie <strong>Erneut senden</strong> in der geprüften vorhandenen Zeile. Eine weitere Einladung ist unnötig und kann die Zugriffsprüfung erschweren. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zustellung und Wartezeit

Ab dem Erstversand und nach jedem erfolgreichen erneuten Versand gilt eine Wartezeit von fünf Minuten. Bei einem zu frühen Versuch erscheint **This invite was just re-sent. Try again in … minute(s).** Der Server ändert `last_sent_at` erst nach erfolgreichem E-Mail-Versand.

Erneutes Senden behält URL und Gültigkeitsdatum bei. **Link kopieren** legt diese Zugangs-URL offen. Nutzen Sie dafür nur einen vertrauenswürdigen direkten Kanal.

## Erwartetes Ergebnis

dosya meldet **Neu eingeladen**. Es bleibt genau ein offener Eintrag. Der Empfänger kann die unveränderte Einladung an seine E-Mail-Adresse bis zum Ende der ursprünglichen Gültigkeit annehmen.

## Fehlerbehebung

**This invite has expired. Send a new one.** Prüfen Sie Adresse und Rolle erneut und erstellen Sie einen Ersatz.

**The email could not be sent. Try again later.** Der Versand scheiterte. Der Wartezeit-Zeitstempel blieb unverändert. Warten Sie vor einem gezielten neuen Versuch.

**Adressabweichung beim Empfänger.** Er muss sich mit der exakt eingeladenen E-Mail-Adresse anmelden. Erneutes Senden ändert die Zieladresse der Einladung nicht.

## Weitere Anleitungen

- [Offene Einladungen prüfen](/workspaces/workspace-pending-invites)
- [Einladung an falsche E-Mail-Adresse korrigieren](/workspaces/workspace-invite-correct-email)
- [Einladungslinks erstellen und steuern](/workspaces/invite-links)
