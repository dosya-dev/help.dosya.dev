---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "de",
  "revision": 1,
  "title": "Einem Workspace-Mitglied eine benutzerdefinierte Rolle zuweisen",
  "summary": "Weisen Sie einem anderen Workspace-Mitglied eine bestehende benutzerdefinierte Rolle zu. Beachten Sie Ihre Berechtigungsgrenze und prüfen Sie den Zugriff nach dem Cache-Abgleich.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts und packages/test-harness/tests/roles-enforcement.int.test.ts geprüft. Kein Produktionsmitglied geändert.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "benutzerdefinierte Workspace-Rolle zuweisen",
    "benutzerdefinierte Workspace-Rollen",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Eine benutzerdefinierte Rolle ersetzt die Berechtigungen des Mitglieds, erhält aber dessen bestehende Ordnerbeschränkung. Die handelnde Person braucht **Rollen verwalten** und jede Berechtigung der Zielrolle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Rolle zuweisen: zulässiges Mitglied bestimmen, Berechtigungen und Bedingungen prüfen, Bestätigung abwarten und erlaubte sowie gesperrte Aktion in der Sitzung des Mitglieds testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Weisen Sie nur Rollen innerhalb Ihrer Berechtigungsgrenze zu. Testen Sie dann eine erlaubte und eine vorenthaltene Aktion in der Mitgliedssitzung. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie **Team** im gewünschten Workspace. Bestimmen Sie das Mitglied anhand von Name und E-Mail.
- Prüfen Sie zuerst die benutzerdefinierte Rolle unter **Vorhandene Rollen**. Ihr Name allein beschreibt keine Berechtigungen.
- Eine zweite vertrauenswürdige Person muss **Rollen verwalten** behalten, wenn diese Zuweisung Verwaltungszugriff entzieht.

## Schritte

1. Suchen Sie die Person unter **Mitglieder**. Wählen Sie weder den aktuellen Inhaber noch Ihre mit **Sie** markierte eigene Zeile aus.
2. Prüfen Sie aktivierte Berechtigungen, Zugriffsbedingungen und Nutzungsgrenzen unter **Rollenberechtigungen**.
3. Öffnen Sie **Rolle für _Mitgliedsname_** und wählen Sie die benutzerdefinierte Rolle. Rollen mit weitergehenden Berechtigungen als Ihren eigenen fehlen.
4. Warten Sie auf **Rolle aktualisiert**. Die Meldung nennt Mitglied und zugewiesene Rolle.
5. Bitten Sie das Mitglied, dosya neu zu laden. Verteilte Mitgliedschafts- und Berechtigungs-Caches brauchen dafür etwa 60 Sekunden.
6. Testen Sie in dessen Sitzung eine erlaubte und eine bewusst vorenthaltene Aufgabe, ohne echte Kundendaten zu verwenden.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Referenz zur Rollenzuweisung an ein Mitglied: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Rollenzuweisung an ein Mitglied: dosya-Editor für benutzerdefinierte Rollen mit Workspace-Berechtigungen vor Zuweisung. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wirkung der Zuweisung

Die Rollenänderung kann weder **Inhaber** zuweisen noch Ihre eigene Zeile ändern oder den aktuellen Inhaber herabstufen. Inhaberschaft wird gesondert übertragen. Eine reine Rollenänderung erhält **Ordnerbeschränkung**. Rollenberechtigungen und Ordnerunterbaum gelten daher gemeinsam.

Das betroffene Mitglied erhält eine Rollenänderungsmitteilung mit alter und neuer Rolle sowie verlorenen Berechtigungen. Eine andere verwaltende Person kann die Änderung rückgängig machen, wenn sie dieselbe Berechtigungsgrenze einhält.

## Erwartetes Ergebnis

Die Teamzeile zeigt die benutzerdefinierte Rolle. Bisherige Ordnerbeschränkungen gelten weiter. Erlaubte Bedienelemente funktionieren. Die bewusst vorenthaltene Aktion fehlt oder wird abgelehnt.

## Fehlerbehebung

**You don’t have permission to manage this member.** Ihrer Rolle fehlt **Rollen verwalten**.

**You don’t have permission to assign this role.** Mindestens eine aktivierte Berechtigung fehlt Ihnen. Wählen Sie eine engere Rolle oder fragen Sie den Inhaber.

**Bisheriger Zugriff funktioniert noch.** Warten Sie etwa eine Minute. Laden Sie die Mitgliedssitzung neu und wiederholen Sie den gezielten Test.

## Weitere Anleitungen

- [Rollen verstehen](/workspaces/roles)
- [Mitgliedsrolle ändern](/workspaces/workspace-change-role)
