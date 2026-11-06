---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "de",
  "revision": 1,
  "title": "Zugriffsentzug eines früheren Mitglieds prüfen",
  "summary": "Prüfen Sie den Workspace-Zugriffsentzug und verbleibende aktive Links. Verstehen Sie endgültige Mitgliedschaftsänderung und gesonderte Bereinigung von Dateianfragen.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts und packages/test-harness/tests/team.int.test.ts geprüft. Kein Produktionsmitglied entfernt.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspace-Mitgliedsentfernung prüfen",
    "Workspace-Mitgliedschaftsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
Entfernen löscht die Mitgliedschaft und macht ihren Cache ungültig. Erstellte Freigabelinks bleiben aktiv. Favoriten, Gruppen und offene Dateianfragen werden danach gesondert nach bestem Bemühen bereinigt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Entfernung prüfen: Mitglied ohne Inhaberschaft, verbleibende Links/Anfragen, Bestätigung sowie gesperrte Sitzung und Bereinigung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen beendet die Mitgliedschaft sofort. Prüfen Sie die nachgelagerte Dateianfragenbereinigung und widerrufen Sie verbleibende Freigabe- oder Anfrage-URLs gesondert. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Für das Entfernen anderer Personen ist **Rollen verwalten** nötig. Mitglieder können sich selbst entfernen.
- Der aktuelle Inhaber kann erst nach Übertragung der Inhaberschaft entfernt werden.
- Erfassen Sie wichtige Freigabelinks und Dateianfragen vorher. Das Löschen der Mitgliedschaft lässt sich nicht rückgängig machen.

## Schritte

1. Öffnen Sie **Team**. Vergleichen Sie Name und E-Mail. Das Ziel darf nicht der Workspace-Inhaber sein.
2. Prüfen Sie aktive Freigabelinks und offene Dateianfragen des Mitglieds vor dem Entfernen.
3. Wählen Sie die destruktive Entfernungsaktion. Lesen Sie in **Mitglied entfernen** den Namen erneut.
4. Bestätigen Sie **Entfernen** und warten Sie auf **Mitglied entfernt — Die Person hat keinen Zugriff mehr auf diesen Workspace.**
5. Laden Sie Team neu. Die Person darf nicht mehr unter **Mitglieder** stehen. Zuständige Admins erhalten eine Aktivitäts- oder Entfernungsbenachrichtigung.
6. Der Workspace muss in der früheren Mitgliedssitzung gesperrt sein. Prüfen Sie danach widerrufene Dateianfragen des Erstellers. Schließen Sie verbliebene Anfrage- und Freigabe-URLs manuell.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referenz zum Zugriffsentzug: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Zugriffsentzug: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Endgültige und verbleibende Folgen

Die Mitgliedszeile wird sofort gelöscht und lässt sich nicht wiederherstellen. Rückkehr erfordert eine neue Einladung oder Annahme eines Einladungslinks. Favoriten, Ordnergruppen und eigene Dateianfragen werden danach bereinigt. Fehler dabei werden abgefangen, da der Zugriff bereits endgültig entzogen ist. Ein Admin muss offene Restanfragen prüfen.

Vorhandene Dateien bleiben im Workspace. Erstellte Freigabelinks bleiben aktiv. Die Adminmitteilung nennt ihre Anzahl. Mitgliederentfernung allein ist daher kein Linkwiderruf.

## Erwartetes Ergebnis

Die frühere Person fehlt auf Team und kann den Workspace nicht öffnen. Jede verbliebene Dateianfrage ist geprüft und widerrufen. Bewusst erhaltene Freigabelinks sind dokumentiert.

## Fehlerbehebung

**Cannot remove the workspace owner. Transfer ownership first.** Übertragen Sie vor einem neuen Versuch die Inhaberschaft.

**You don’t have permission to remove members.** Fragen Sie jemanden mit **Rollen verwalten**.

**Eine öffentliche URL bleibt offen.** Die Mitgliederentfernung lässt Freigabelinks bewusst aktiv. Widerrufen Sie den einzelnen Link unter **Freigabe**, wenn weiterer Zugriff unerwünscht ist.

**Eine frühere Dateianfrage nimmt weiter Uploads an.** Die nachgelagerte Bereinigung ist nicht garantiert. Öffnen Sie **Dateianfragen**. Suchen Sie Einträge dieses Kontos und widerrufen Sie jede verbliebene URL.

## Weitere Anleitungen

- [Teammitglied einladen](/workspaces/invite-team)
- [Mitglied entfernen](/workspaces/member-removal)
