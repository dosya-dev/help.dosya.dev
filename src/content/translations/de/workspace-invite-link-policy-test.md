---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "de",
  "revision": 1,
  "title": "Regeln eines Workspace-Einladungslinks testen",
  "summary": "Testen Sie einen Einladungslink in einer privaten Sitzung. Prüfen Sie Rolle, Gültigkeit und Nutzungsgrenze. Widerrufen Sie den nur zum Testen erstellten Link danach.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts und packages/test-harness/tests/team.int.test.ts geprüft. Keine Produktionseinladungslinks genutzt.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "Workspace-Einladungslink-Regeln testen",
    "Sicherheit von Workspace-Einladungen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
Ein Einladungslink gehört zu den Zugangsdaten. Ein berechtigtes Nichtmitglied außer dem Ersteller kann mit gespeicherter Rolle beitreten, bis Gültigkeit, Nutzungszahl, Widerruf oder Workspace-Mitgliedergrenze dies verhindern. Aktuelle Mitglieder erhalten `already_member`. Ersteller dürfen die eigene URL auch nach dem Verlassen nicht einlösen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Einladungslink testen: gespeicherte Rolle und Grenzen, aktive Zeile, berechtigtes Nichtmitglied, dann Testmitglied entfernen und Link widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testen Sie mit einem Nichtmitglied, das den Link nicht erstellt hat. Aktuelle Mitglieder und Ersteller können die Annahme nicht belegen. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die testende Person braucht **Mitglieder einladen** und darf nur für Rollen innerhalb ihrer eigenen Berechtigungsgrenze Links erstellen.
- Nutzen Sie ein entbehrliches Konto, das weder Workspace-Mitglied ist noch den Link erstellt hat.
- Im Web stehen Unbegrenzt, 1, 5, 10, 25 oder 100 Nutzungen sowie Nie, 1, 7, 30 oder 90 Tage zur Wahl.

## Schritte

1. Öffnen Sie **Team → Zum Workspace einladen → Einladungslink** im richtigen Workspace.
2. Wählen Sie **Rolle für neue Mitglieder**, **Max. Nutzungsanzahl** und **Gültig bis**, dann **Einladungslink erstellen**.
3. Prüfen Sie unter **Einladungslinks** Rolle, Nutzungszahl und Gültigkeit, bevor Sie die URL kopieren.
4. Öffnen Sie die URL in einer privaten Browsersitzung. Melden Sie sich mit dem Testkonto an. Prüfen Sie vor Beitritt angezeigten Workspace und Rolle.
5. Treten Sie einmal bei. Öffnen Sie wieder **Team** und prüfen Sie neue Mitgliedszeile und erhöhte Nutzungszahl.
6. Entfernen Sie gegebenenfalls das Testmitglied. Wählen Sie dann am getesteten Link **Widerrufen**. Dieselbe URL darf nicht weiterverwendet werden.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referenz zum Testen von Workspace-Einladungslink-Regeln: offene dosya-Einladungen mit Empfänger, Rolle und Einladungsaktionen." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Testen von Workspace-Einladungslink-Regeln: offene dosya-Einladungen mit Empfänger, Rolle und Einladungsaktionen. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Grenzen und Sicherheit

Die API erlaubt ganzzahlige `max_uses` von 1 bis 10.000 oder null für unbegrenzt sowie `expires_in_days` von 1 bis 3.650 oder null für unbegrenzte Gültigkeit. Die UI bietet bewusst weniger feste Werte. Die Rolle **Inhaber** ist ausgeschlossen. Die Rolle darf keine Berechtigung gewähren, die dem Ersteller fehlt.

Entfernen des Testmitglieds widerruft den Link nicht automatisch. Widerruf ist für diese URL endgültig und erzeugt ein Aktivitätsereignis. Bereits beigetretene Personen bleiben Mitglieder.

## Erwartetes Ergebnis

Die private Sitzung zeigt gewünschten Workspace und Rolle. Eine erfolgreiche Annahme erhöht die Nutzungszahl. Die widerrufene Test-URL nimmt kein weiteres Konto auf.

## Fehlerbehebung

**You don’t have invite permission.** Der aktuellen Rolle fehlt **Mitglieder einladen**.

**You don’t have permission to invite this role.** Wählen Sie eine Rolle, deren Berechtigungen vollständig in Ihren eigenen enthalten sind.

**Der Link lehnt die Annahme ab.** Er kann abgelaufen, widerrufen, ausgeschöpft oder durch die Workspace-Mitgliedergrenze gesperrt sein. Prüfen Sie die aktive Linkzeile vor Neuerstellung.

**Das angemeldete Konto eignet sich nicht zum Testen.** Ein aktuelles Mitglied erhält `already_member`, ein früherer Ersteller **You created this invite link. Ask another member to invite you.** Nutzen Sie ein separates Nichtmitgliedskonto.

## Weitere Anleitungen

- [Offene Einladungen prüfen](/workspaces/workspace-pending-invites)
- [Einladungslinks nutzen](/workspaces/invite-links)
