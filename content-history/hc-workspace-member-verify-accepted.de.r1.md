---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "de",
  "revision": 1,
  "title": "Neu aufgenommenes Workspace-Mitglied prüfen",
  "summary": "Prüfen Sie, ob eine Einladung zur aktiven Workspace-Mitgliedschaft wurde. Kontrollieren Sie Rolle und Ordnerumfang und testen Sie Zugriff in der eigenen Sitzung des Empfängers.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts und packages/test-harness/tests/team.int.test.ts geprüft. Kein Produktionskonto ist einem Workspace beigetreten.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "aufgenommenes Workspace-Mitglied prüfen",
    "Workspace-Mitgliedschaftsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
Nur das angemeldete Konto mit der eingeladenen E-Mail-Adresse kann die Einladung annehmen. Der Server erstellt Mitgliedschaft und Annahmemarkierung gemeinsam und leitet danach zur Übersicht weiter.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Mitgliedsannahme prüfen: vorherige Zähler, entfernte Einladungszeile, vollständige Mitgliedszeile sowie erlaubten und ausgeschlossenen Zugriff testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die Annahme in Team und in der Empfängersitzung. Eine verschwundene offene Zeile allein belegt keine wirksamen Berechtigungen. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Fragen Sie den Empfänger nach der verwendeten Konto-E-Mail, ohne Zugangsdaten anzufordern.
- Notieren Sie erwarteten Workspace, Rolle und gegebenenfalls vorgesehene Ordnerbeschränkung.
- Zum Ansehen von Team sind **Team aufrufen** und **Teammitglieder ansehen** nötig.

## Schritte

1. Öffnen Sie **Team** im eingeladenen Workspace. Notieren Sie die Zähler **Mitglieder** und **Offene Einladungen**.
2. Der Empfänger meldet sich mit exakt der eingeladenen E-Mail-Adresse an, öffnet die Einladung und wählt die Annahmeaktion.
3. Laden Sie Team neu. Die Adresse muss aus **Ausstehende Einladungen** verschwinden.
4. Suchen Sie die Person unter **Mitglieder**. Prüfen Sie Name, E-Mail, Rolle und **Gesamter Workspace** oder Ordnerbezeichnung.
5. Öffnen Sie das Mitgliedsprofil. Prüfen Sie **Seit** und **Zuletzt aktiv**. Vor der ersten erfassten Aktion ist **Noch keine Aktivitäten** zulässig.
6. Laden Sie den Client in der Empfängersitzung neu. Testen Sie dort eine vorgesehene und eine ausgeschlossene Aktion.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referenz zur Prüfung neuer Mitglieder: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Prüfung neuer Mitglieder: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was sich durch Annahme ändert

Bei erfolgreicher Annahme erstellt der Server eine Mitgliedschaft, markiert die Einladung als angenommen, erfasst `member_joined` und leitet zu `/dashboard` weiter. Inhaber und Admins erhalten eine Beitrittsmeldung mit Person, Workspace, Rolle und Berechtigungsübersicht.

Domainregeln oder die Workspace-Mitgliedergrenze können den Beitritt ablehnen, ohne die Einladung zu verbrauchen. Ist die Person bereits Mitglied, markiert dosya die Einladung als angenommen und leitet den Empfänger weiter. Es entsteht keine doppelte Mitgliedschaft.

## Erwartetes Ergebnis

Team zeigt ein aktives Mitglied mit erwarteter Rolle und passendem Umfang. Die offene Zeile fehlt. Erlaubte und abgelehnte Tests des Empfängers entsprechen der wirksamen Konfiguration.

## Fehlerbehebung

**This invite was sent to … You’re logged in as ….** Melden Sie sich ab und mit dem adressierten Konto an. Die Einladung lässt sich nicht neu zuordnen.

**This invite has expired, been revoked, or already been accepted.** Die einladende Person muss Team vor einer neuen Einladung prüfen.

**Zeile vorhanden, Zugriff veraltet.** Warten Sie etwa 60 Sekunden, laden Sie neu und testen Sie erneut, bevor Sie die Rolle ändern.

## Weitere Anleitungen

- [Teammitglied einladen](/workspaces/invite-team)
- [Mitglied entfernen](/workspaces/member-removal)
