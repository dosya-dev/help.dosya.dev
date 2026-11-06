---
{
  "articleId": "hc-workspace-change-role",
  "locale": "de",
  "revision": 1,
  "title": "Rolle eines Workspace-Mitglieds ändern",
  "summary": "Ändern Sie die Rolle eines anderen Workspace-Mitglieds innerhalb Ihrer Berechtigungsgrenze. Prüfen Sie, wann Zugriff und Rollenänderungsmitteilungen wirksam werden.",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von Team-Rollenauswahl, Rollenvergabe-Helfer, Mitgliederänderungs-API, Benachrichtigungskatalog sowie Tests zu Berechtigungsgrenze und Mitteilungen geprüft. Kein Produktionsmitglied oder Workspace geändert.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "Workspace-Mitgliedsrolle ändern",
    "Team-Berechtigungen ändern",
    "Mitgliedszugriffsrolle",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
Eine Rollenänderung ersetzt die Workspace-Berechtigungen des Mitglieds. Höhere Berechtigungen können mehr Dateien oder Verwaltungsaktionen freigeben. Weniger Berechtigungen können Upload-, Freigabe-, Download-, Seiten- oder Protokollzugriff sofort entziehen. Prüfen Sie tatsächliche Berechtigungen benutzerdefinierter Rollen statt nur deren Namen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="Mitgliedsrolle ändern: Person auswählen, vergebbare Rollen prüfen, Zugriff speichern und Empfänger benachrichtigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine rollenverwaltende Person wählt für ein anderes Mitglied eine zulässige Rolle und prüft die geänderten Berechtigungen in dessen Sitzung. <a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wer eine Rolle ändern darf

Das handelnde Konto braucht im Ziel-Workspace **Rollen verwalten**. Die Seite **Team** erfordert zudem **Team aufrufen** und **Teammitglieder ansehen**. Die Auswahl erscheint nur bei anderen Mitgliedern ohne Inhaberschaft. Bei Ihrer eigenen Zeile und beim aktuellen Inhaber wird keine Auswahl angezeigt.

dosya begrenzt die Vergabe: Jede aktivierte Berechtigung der Zielrolle muss auch die zuweisende Person haben. Das gilt für integrierte und benutzerdefinierte Rollen. **Inhaber** steht nie zur Wahl. Inhaberschaft wird gesondert übertragen.

Prüfen Sie vor einer Herabstufung, ob eine zweite vertrauenswürdige Person **Rollen verwalten** behält. Eigene Rollenänderungen sind verboten. Wer Verwaltungszugriff verliert, kann ihn daher nicht mit demselben Konto wiederherstellen.

## Schritte

1. Wechseln Sie zum richtigen Workspace und öffnen Sie **Team**.
2. Suchen Sie unter **Mitglieder** nach Name und E-Mail. Nutzen Sie nicht die Zeile **Sie**.
3. Öffnen Sie in der Spalte **Rolle** die Auswahl **Rolle für _Mitgliedsname_**.
4. Wählen Sie die gewünschte integrierte oder benutzerdefinierte Rolle. Weitergehende Berechtigungen als Ihre eigenen fehlen oder sind deaktiviert.
5. Warten Sie auf **Rolle aktualisiert** mit Mitgliedsname und neuer Rolle.
6. Das Mitglied lädt alle offenen dosya-Tabs neu und testet eine weiterhin erlaubte und eine nun vorenthaltene Aktion.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Workspace-Teamtabelle mit Rollenauswahl neben einem Mitglied ohne Inhaberschaft und darunter Zugriff auf den gesamten Workspace." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Rollenauswahl ändert Berechtigungen, ohne die Mitgliedschaft zu entfernen oder eine bestehende Ordnerbeschränkung aufzuheben. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was sich für das Mitglied ändert

Die neue Rolle wird sofort gespeichert. Das Mitglied erhält eine wichtige App-Benachrichtigung, E-Mail und bei Aktivierung eine Push-Benachrichtigung. Sie nennen alte und neue Rolle, handelnde Person, nun verfügbaren Zugriff und verlorene Berechtigungen. Workspace-Admins erhalten einen gesonderten App-Eintrag.

Eine reine Änderung von `role_id` erhält **Ordnerbeschränkung**. Rollenberechtigungen und Ordnerbeschränkung gelten gemeinsam. Eine umfassendere Rolle erweitert den Zugriff nicht über den zugewiesenen Ordner hinaus.

Offene Clients können kurz alte Berechtigungen behalten. Die Mitgliedsmitteilung verlangt ausdrücklich Neuladen. Verteilte Berechtigungs-Caches brauchen etwa 60 Sekunden. Verhält sich eine richtige Rolle weiter wie zuvor, warten Sie eine Minute, laden Sie neu und wiederholen Sie eine repräsentative Aktion.

## Abgelehnte Änderung klären

- **You don't have permission to manage this member** bedeutet, dass der handelnden Person **Rollen verwalten** fehlt.
- **You don't have permission to assign this role** bedeutet, dass die Zielrolle mindestens eine Berechtigung enthält, die der handelnden Person fehlt. Bitten Sie den Inhaber um Änderung oder wählen Sie eine engere Rolle.
- **You cannot change your own role** schützt vor eigener Rechteausweitung und Aussperrung. Nutzen Sie ein anderes befugtes Konto.
- **Ownership is transferred, not assigned. Use the transfer control.** Nutzen Sie die Inhaberschaftsübertragung statt der Rollenliste.
- **Cannot change the workspace owner's role. Transfer ownership first.** Übertragen Sie zuerst. Ändern Sie danach bei Bedarf die Rolle des früheren Inhabers.
- **Invalid role** kann eine gelöschte oder eine benutzerdefinierte Rolle eines anderen Workspace bedeuten. Laden Sie **Team** neu und wählen Sie aus der aktuellen Liste.

Ein anderes Mitglied mit **Rollen verwalten** und passenden eigenen Berechtigungen kann die Rollenänderung rückgängig machen. Zwischenzeitlich entzogener Zugriff bleibt gesperrt, bis wieder eine zulässige Rolle zugewiesen ist.

## Erwartetes Ergebnis

Die Mitgliedszeile zeigt die gewählte Rolle. Erlaubte Bedienelemente entsprechen deren aktuellen Berechtigungen. Die Ordnergrenze bleibt wie eingerichtet. Das Mitglied erhält eine Mitteilung zur Zugriffsänderung.

## Weitere Anleitungen

- [Workspace-Rollen](/workspaces/roles)
- [Teammitglieder einladen](/workspaces/invite-team)
