---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Rolle vor einer Einladung wählen",
  "summary": "Wählen Sie vor dem Einladen eine integrierte oder benutzerdefinierte Rolle innerhalb Ihrer Vergabegrenze. Testen Sie den kleinsten für die Aufgabe nötigen Zugriff.",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/invite/[token].ts und apps/api/src/lib/role-rank.ts geprüft. Keine Produktionseinladung erstellt.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspace-Mitgliedsrolle wählen",
    "Workspace-Mitgliedschaftsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
Die in der Einladung gespeicherte Rolle bestimmt bei Annahme die Berechtigungen des neuen Mitglieds. Wählen Sie nach konkreten Fähigkeiten. Der Name einer benutzerdefinierten Rolle hat allein keine Sicherheitsbedeutung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="Rolle wählen: Aufgabe festlegen, Berechtigungen und Grenzen prüfen, genaue E-Mail-Adresse einladen und offene Einladung sowie Teamrolle kontrollieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie benutzerdefinierte Rollen unter Ausstehende Einladungen und Team. Die öffentliche Annahmeseite kann Member zeigen, obwohl sie die gespeicherte benutzerdefinierte Rolle anwendet. <a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Ihr Konto braucht **Mitglieder einladen**. Es darf nur Rollen mit eigenen aktivierten Berechtigungen anbieten.
- **Inhaber** lässt sich nicht per Einladung vergeben. Inhaberschaft wird übertragen.
- Eine direkte E-Mail-Einladung gilt sieben Tage und ist an die Empfängeradresse gebunden.

## Schritte

1. Listen Sie nötige Seiten, Dateiaktionen, Teamaufgaben und Protokollzugriffe auf.
2. Öffnen Sie für jede infrage kommende Rolle **Rollenberechtigungen**. Prüfen Sie alle 36 Schalter sowie IP-, Zugriffszeit- und Nutzungsgrenzen.
3. Wählen Sie die engste Rolle für die nötige Arbeit. Seitenzugriff und Aktionen sind getrennte Berechtigungen.
4. Öffnen Sie **Team → Zum Workspace einladen → E-Mail-Einladung** und tragen Sie die genaue Empfängeradresse ein.
5. Wählen Sie unter **Rolle** die geprüfte Rolle und dann **Einladung senden**.
6. Warten Sie auf **Einladungen gesendet**. Prüfen Sie die genaue Rolle der neuen Zeile unter **Ausstehende Einladungen**. Prüfen Sie nach Annahme die Mitgliedsrolle unter **Team**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referenz zur Rollenwahl vor Einladen: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Rollenwahl vor Einladen: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Rollengrenzen

Die integrierte Rolle **Betrachter** dient vor allem zum Lesen, **Mitglied** für normale Dateiarbeit und **Admin** zur Mitglieder- und Workspace-Inhaltsverwaltung. Prüfen Sie tatsächliche Berechtigungen statt nur dieser Kurzformen. Benutzerdefinierte Rollen können beliebige Registereinträge innerhalb der Vergabegrenze des Erstellers verbinden.

Der Empfänger kann die Rolle bei Annahme nicht ändern. Das öffentliche Einladungs-GET nennt jede benutzerdefinierte Rolle **Member**. Das Annahme-POST wendet dennoch die gespeicherte Rollen-ID an. Maßgeblich sind vorher **Ausstehende Einladungen** und danach die Mitgliedszeile in **Team**. Widerrufen Sie eine falsche offene Zeile und erstellen Sie eine neue. Erneutes Senden behält die Rolle bei.

## Erwartetes Ergebnis

In **Team** zeigen Einladungszeile und aufgenommenes Mitglied die gewünschte Rolle. Die Rolle bleibt innerhalb der Vergabegrenze des Einladenden. Das Mitglied erhält keinen sachfremden Verwaltungszugriff.

## Fehlerbehebung

**You don’t have permission to invite this role.** Wählen Sie eine vollständig von Ihren Berechtigungen abgedeckte Rolle oder fragen Sie einen umfassender berechtigten Admin.

**Invalid role.** Laden Sie Team neu. Die benutzerdefinierte Rolle könnte gelöscht sein oder einem anderen Workspace gehören.

**An invite is already pending for this email.** Prüfen Sie die Zeile. Senden Sie erneut oder widerrufen Sie, statt ein Duplikat zu erstellen.

**Die Annahmeseite zeigt Member für eine benutzerdefinierte Rolle.** Das ist eine Anzeigegrenze des öffentlichen Einladungs-GET. Nehmen Sie erst nach Prüfung von **Ausstehende Einladungen** an. Bestätigen Sie danach die gespeicherte Rolle unter **Team**.

## Weitere Anleitungen

- [Teammitglied einladen](/workspaces/invite-team)
- [Mitglied entfernen](/workspaces/member-removal)
