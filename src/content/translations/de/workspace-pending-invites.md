---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "de",
  "revision": 1,
  "title": "Offene Workspace-Einladungen prüfen",
  "summary": "Prüfen Sie Empfänger, einladende Person, Rolle und Gültigkeit aktiver Workspace-Einladungen. Senden, kopieren oder widerrufen Sie jede Einladung, ohne Duplikate zu erstellen.",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Quellen geprüft: Team-UI und Listenendpunkt, Erstellen, erneutes Senden, Widerrufen und Annehmen von Einladungen, Workspace-Mitgliedergrenze und Einladungstests. Keine Produktionseinladungen abgefragt.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "offene Workspace-Einladungen",
    "Team-Einladungen prüfen",
    "Workspace-Einladung widerrufen",
    "Mitglieder im Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
Die Liste **Ausstehende Einladungen** enthält offene E-Mail-Einladungen, die noch nicht angenommen oder widerrufen wurden und weiterhin gültig sind. Nutzen Sie sie, um einen verpassten Link zuzustellen, falschen Zugriff zu entziehen oder zu entscheiden, wann eine neue Einladung nötig ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="Offene Workspace-Einladungen prüfen: Empfänger, einladende Person, Rolle und Gültigkeit vergleichen, dann kopieren, erneut senden oder widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Jede aktive Zeile enthält die Angaben, um genau diese E-Mail-Einladung beizubehalten, zuzustellen, erneut zu senden oder zu widerrufen. <a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Inhalt der Liste

Öffnen Sie den richtigen Workspace und **Team**. Die Überschrift **Ausstehende Einladungen · N** zählt aktive E-Mail-Einladungen. Jede Zeile enthält:

- die normalisierte E-Mail-Adresse des Empfängers;
- **Eingeladen von** mit Absendername oder **Unbekannt**, wenn kein Name verfügbar ist;
- **verbleibende Gültigkeit:** mit Tagen, Stunden oder Minuten;
- die beim Erstellen zugewiesene integrierte oder eigene Rolle;
- **Link kopieren**, **Erneut senden** und **Widerrufen**.

Die Seite zeigt die verbleibende Gültigkeit statt des Versanddatums. E-Mail-Einladungen gelten zunächst sieben Tage. Sobald die Frist endet, führt die Team-API die Zeile nicht mehr auf. Nach Annahme erscheint der Empfänger stattdessen unter **Mitglieder**.

Diese Liste erfordert **Team aufrufen** und **Teammitglieder ansehen**. Senden, erneutes Senden und Widerrufen brauchen gesondert **Mitglieder einladen**. Eine sichtbare Schaltfläche umgeht keine serverseitige Berechtigungsprüfung.

## Schritte

1. Prüfen Sie die Workspace-Anzeige neben **Team**.
2. Ordnen Sie jede E-Mail-Adresse unter **Ausstehende Einladungen** der Person zu, die Zugriff erhalten soll.
3. Vergleichen Sie die Rollenmarkierung mit dem nötigen Zugriff. Die Rolle lässt sich in einer offenen Zeile nicht ändern.
4. Lesen Sie **Eingeladen von** und **verbleibende Gültigkeit:**. Prüfen Sie, ob die Zugriffsanfrage noch erwartet wird.
5. Lassen Sie richtige Einladungen offen, nutzen Sie **Link kopieren** oder nach fünf Minuten Wartezeit **Erneut senden**.
6. Wählen Sie bei falscher Adresse oder Rolle **Widerrufen**. Prüfen Sie **Einladung widerrufen?** und bestätigen Sie **Widerrufen**.
7. Nutzen Sie **Zum Workspace einladen** erst nach Widerruf oder Ende der Gültigkeit der alten Zeile.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Offene Einladungen auf Team mit aktiven Empfängern, Rollenmarkierungen, Restgültigkeit und drei Einladungsaktionen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Mit **Link kopieren** stellen Sie die Einladung manuell zu; **Erneut senden** verschickt eine weitere E-Mail. **Widerrufen** macht sie sofort ungültig. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Richtige Aktion wählen

**Link kopieren** kopiert dieselbe Zugangs-URL zur Annahme in die Zwischenablage. Jeder kann sie öffnen, aber nur die eingeladene E-Mail-Adresse darf annehmen. Bei anderer angemeldeter Adresse nennt eine Meldung beide Konten und verlangt die richtige Anmeldung.

**Erneut senden** sendet die vorhandene Einladung erneut. Token, E-Mail, Rolle und ursprüngliche Gültigkeit bleiben gleich. Dieselbe Einladung lässt sich höchstens einmal in fünf Minuten senden.

**Widerrufen** speichert den endgültigen Rücknahmezeitpunkt der Einladung. Der Link ist sofort unbrauchbar. Ein späterer Aufruf meldet **This invite has been revoked**. Besteht zur E-Mail-Adresse ein dosya-Konto, erhält es zudem eine Widerrufsbenachrichtigung in der App. Ohne Konto folgt keine zusätzliche Rücknahme-E-Mail.

Ein zweiter aktiver Eintrag für denselben Workspace und dieselbe E-Mail wird mit **An invite is already pending for this email** abgelehnt. Ist die Adresse schon unter **Mitglieder**, folgt **This person is already a member**. Abgelaufene, widerrufene oder früher angenommene Zeilen lassen sich durch ein neues Token ersetzen, sobald die Person kein Mitglied mehr ist.

Eine offene Zeile reserviert keinen Platz. Im Free-Tarif sind fünf zusätzliche Mitglieder ohne Inhaber erlaubt. Die Annahme prüft diese Grenze atomar. Prüfen Sie unnötige Einladungen. Erreicht ein genehmigter Empfänger **Free plan workspaces can have at most 5 members. Upgrade to add more.**, braucht es ein Upgrade oder die Entfernung eines Mitglieds.

## Erwartetes Ergebnis

Jede verbleibende offene Zeile hat einen gültigen Empfänger und passende Rolle. Ihre Frist ist bekannt. Unerwünschte Links sind vor Annahme widerrufen. Richtige Einladungen bestehen jeweils nur einmal.

## Weitere Anleitungen

- [Workspace-Rollen](/workspaces/roles)
- [Teammitglieder einladen](/workspaces/invite-team)
