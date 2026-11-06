---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "de",
  "revision": 1,
  "title": "Zugriff nach einer Rollenänderung prüfen",
  "summary": "Prüfen Sie den wirksamen Mitgliedszugriff nach einer Rollenänderung. Beachten Sie die Berechtigungs-Cache-Frist und testen Sie erhaltene und entzogene Fähigkeiten.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts und packages/test-harness/tests/roles-enforcement.int.test.ts geprüft. Produktionsrollen nicht geändert.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspace-Mitgliedsrolle und Zugriff prüfen",
    "Workspace-Mitgliedschaftsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Eine erfolgreiche Rollenänderung aktualisiert die Mitgliedschaft sofort und erhält den zugewiesenen Stammordner. Die betroffene Person erhält eine Mitteilung mit alter und neuer Rolle sowie verlorenen Berechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Rollenänderung prüfen: gespeicherte Rolle, erhaltene Ordnergrenze, eine Minute Cache-Aktualisierung und eine neu vorenthaltene Aktion." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie, ob die reine Rollenänderung den Ordnerumfang erhält. Warten Sie die Cache-Aktualisierung ab und notieren Sie die genaue Ablehnung einer entzogenen Berechtigung. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Halten Sie erwartete alte und neue Rolle sowie gewonnene oder verlorene Berechtigungen fest.
- Nutzen Sie eine gezielte Mitgliedssitzung. Sichtbare Navigation allein belegt keinen Zugriff.
- Rechnen Sie mit etwa 60 Sekunden für verteilte Berechtigungs- und Mitgliedschafts-Caches.

## Schritte

1. Öffnen Sie **Team**. Die Mitgliedszeile muss die gewünschte neue Rolle zeigen.
2. Prüfen Sie darunter **Gesamter Workspace** oder den bestehenden Ordnernamen. Eine reine Rollenänderung darf ihn nicht entfernen.
3. Das Mitglied öffnet die Rollenmitteilung. Vergleichen Sie alte und neue Rolle sowie verlorenen Zugriff mit der geplanten Änderung.
4. Warten Sie bis zu eine Minute. Laden Sie dann alle offenen dosya-Tabs neu oder verbinden Sie den getesteten Protokollclient erneut.
5. Testen Sie eine neu erlaubte oder bewusst erhaltene Aktion. Nutzen Sie bei Nebenwirkungen eine entbehrliche Datei oder einen Link.
6. Testen Sie eine nun vorenthaltene Berechtigung. Notieren Sie fehlendes Bedienelement oder genaue Ablehnung, statt destruktiv erneut zu versuchen.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referenz zur Zugriffsprüfung nach Rollenänderung: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Zugriffsprüfung nach Rollenänderung: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ergebnis einordnen

Rollennamen belegen keine Fähigkeit. Die API liest die tatsächlichen Berechtigungen. IP-Bereiche, Zugriffszeiten, Nutzungsgrenzen und Ordnerbeschränkung können zusätzlich begrenzen. Seitenberechtigungen regeln den Einstieg gesondert von Aktionsberechtigungen.

Eine andere befugte Person kann die Rolle später zurückändern. Unter der umfassenderen Rolle abgeschlossene Aktionen werden dadurch nicht automatisch rückgängig gemacht.

## Erwartetes Ergebnis

Teamzeile, Mitteilung und Mitgliedssitzung stimmen überein: Vorgesehene Arbeit gelingt, entzogene Aktionen sind nicht verfügbar und die bisherige Ordnergrenze gilt weiter.

## Fehlerbehebung

**Eine erlaubte Aktion wird noch abgelehnt.** Prüfen Sie Seitenzugriff, zugewiesenen Stammordner, Rollenbedingungen und Nutzungsgrenzen, bevor Sie Berechtigungen erneut ändern.

**Eine entzogene Aktion gelingt noch.** Warten Sie die Cache-Aktualisierung ab. Laden Sie neu oder verbinden Sie erneut. Prüfen Sie den gewünschten Workspace der Anfrage.

**Das Mitglied kann Zugriff nicht wiederherstellen.** Eigene Rollenänderungen sind verboten. Eine andere verwaltende Person muss eine zulässige Rolle zuweisen.

## Weitere Anleitungen

- [Teammitglied einladen](/workspaces/invite-team)
- [Mitglied entfernen](/workspaces/member-removal)
