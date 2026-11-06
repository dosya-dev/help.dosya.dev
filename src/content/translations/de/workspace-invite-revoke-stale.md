---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "de",
  "revision": 1,
  "title": "Nicht mehr benötigte Workspace-Einladung widerrufen",
  "summary": "Widerrufen Sie eine offene E-Mail-Einladung und prüfen Sie die Widerrufsmeldung der Zugangs-URL. Erfahren Sie, welche Benachrichtigungen und Mitgliedschaften unverändert bleiben.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts und packages/test-harness/tests/team.int.test.ts geprüft. Keine Produktionseinladung widerrufen.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "alte Workspace-Einladung widerrufen",
    "Sicherheit von Workspace-Einladungen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
Ein Widerruf macht eine offene E-Mail-Einladung sofort unbrauchbar. Bereits aufgenommene Mitglieder bleiben Mitglied. Nutzen Sie die Anleitung zur Mitgliederentfernung, wenn die Person schon beigetreten ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Einladung widerrufen: Zeile bestimmen, Dialog bestätigen, Erfolgsmeldung prüfen und Widerruf über die alte URL verifizieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Widerrufen Sie genau die betroffene offene Einladung. Prüfen Sie, ob die alte URL This invite has been revoked meldet. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die handelnde Rolle braucht im Workspace der Einladung **Mitglieder einladen**.
- Bewahren Sie die alte URL nur auf, wenn Sie nach dem Widerruf einen gezielten Test durchführen müssen. Behandeln Sie sie bis zum Erfolg als Zugangsdaten.
- Prüfen Sie, ob die Person noch nicht angenommen hat.

## Schritte

1. Öffnen Sie **Team** im auf der Einladung genannten Workspace.
2. Vergleichen Sie unter **Ausstehende Einladungen** E-Mail-Adresse, Rolle, einladende Person und **verbleibende Gültigkeit:**.
3. Wählen Sie in dieser Zeile **Widerrufen**. Lesen Sie die Adresse unter **Einladung widerrufen?** erneut.
4. Bestätigen Sie **Widerrufen** und warten Sie auf **Einladung widerrufen — Die Einladung ist nicht mehr gültig.**
5. Die Zeile muss nach Neuladen der Teamdaten aus **Ausstehende Einladungen** verschwinden.
6. Öffnen Sie die gesicherte URL in einer privaten Sitzung. Sie muss **This invite has been revoked** statt einer Beitrittsseite zeigen.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referenz zum Widerruf einer alten Workspace-Einladung: offene dosya-Einladungen mit Empfänger, Rolle und Einladungsaktionen." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Widerruf einer alten Workspace-Einladung: offene dosya-Einladungen mit Empfänger, Rolle und Einladungsaktionen. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wirkung und Umkehrbarkeit

Die API speichert den Widerrufszeitpunkt. Spätere Einladungsabfragen liefern HTTP 410. Ein dosya-Konto zur eingeladenen E-Mail-Adresse erhält eine Widerrufsbenachrichtigung in der App. Ohne Konto folgt keine zusätzliche E-Mail.

Nach Widerruf lässt sich dieselbe Einladung nicht wiederherstellen. Eine spätere Einladung an die Adresse erhält neue Kennung, neues Token, Rolle und sieben Tage Gültigkeit. Angenommene Mitgliedschaften bleiben bestehen.

## Erwartetes Ergebnis

Die alte Zeile fehlt. Ihre URL wird als widerrufen zurückgewiesen. Kein bereits aufgenommenes Mitglied verliert dadurch Workspace-Zugriff.

## Fehlerbehebung

**Already revoked.** Laden Sie Team neu. Ein anderer Admin hat den Widerruf ausgeführt.

**Invite not found.** Der Eintrag wurde ersetzt, entfernt oder gehört zu einem anderen Workspace.

**Die Person steht noch unter Mitglieder.** Sie hat die Einladung schon angenommen. Prüfen Sie ihre aktiven Freigaben und Dateianfragen und nutzen Sie dann die Mitgliederentfernung.

## Weitere Anleitungen

- [Offene Einladungen prüfen](/workspaces/workspace-pending-invites)
- [Einladungslinks nutzen](/workspaces/invite-links)
