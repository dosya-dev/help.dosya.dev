---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "de",
  "revision": 1,
  "title": "Alle offenen Workspace-Einladungen prüfen",
  "summary": "Prüfen Sie alle offenen Workspace-Einladungen auf unerwarteten Zugriff. Widerrufen oder ersetzen Sie an E-Mail-Adressen gebundene Links, bevor Empfänger sie annehmen.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand der Teamübersicht, Einladungslisten und Annahmerouten, Widerrufsbenachrichtigungen, Berechtigungsprüfungen und Einladungstests geprüft. Keinen Produktions-Einladungslink geöffnet.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "offene Workspace-Einladungen prüfen",
    "Sicherheit von Workspace-Einladungen",
    "offene Einladungen kontrollieren",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Eine regelmäßige Prüfung von Einladungen deckt Zugriffsmöglichkeiten auf, aus denen noch keine Mitgliedschaft entstanden ist. Behandeln Sie jeden aktiven Link als ausstehende Zugangsdaten: Er kann die adressierte Person mit der gewählten Rolle hinzufügen, bis die Siebentagesfrist endet oder ein Admin ihn widerruft.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Sicherheitsprüfung: jede offene Workspace-Einladung mit genehmigter Person, Rolle, einladender Person und Gültigkeit abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie die vollständige aktive Einladungsliste ab. Widerrufen Sie Zeilen, die keiner genehmigten Zugriffsanfrage mehr entsprechen. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Prüfung vorbereiten

Öffnen Sie **Team** mit einem Konto, das **Team aufrufen** und **Teammitglieder ansehen** hat. Um selbst Zugriff zurückzunehmen oder neu zu erteilen, braucht dasselbe Konto **Mitglieder einladen**. Prüfen Sie vor der Dokumentation die Workspace-Markierung, besonders bei mehreren Mitgliedschaften.

Entnehmen Sie genehmigten Empfänger, vorgesehene Rolle, zuständige Person und nötigen Zugriffszeitraum Ihren Personal- oder Lieferantenunterlagen. dosya zeigt Absender und Restgültigkeit, entscheidet aber nicht, ob die geschäftliche Anfrage noch gilt.

Eine E-Mail-Einladung ist identitätsgebunden. Bei Annahme vergleicht dosya die angemeldete mit der eingeladenen Adresse. Bei Abweichung erscheint **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.**.

## Schritte

1. Notieren Sie die Zahl unter **Ausstehende Einladungen · N**, um Änderungen während der Prüfung zu erkennen.
2. Ordnen Sie jede E-Mail-Adresse unter **Ausstehende Einladungen** einer aktuell genehmigten Person zu.
3. Vergleichen Sie **Eingeladen von** mit der erwarteten anfragenden Person. Klären Sie **Unbekannt** oder unbekannte Absender, bevor Sie den Link aktiv lassen.
4. Prüfen Sie die Berechtigungen hinter der Rollenmarkierung. Öffnen Sie bei eigener Rolle die schreibgeschützte Berechtigungsansicht. Prüfen Sie Seiten-, Datei-, Freigabe-, Team- und Protokollzugriff.
5. Lesen Sie **verbleibende Gültigkeit:**. Lassen Sie bald ungültige Zeilen nur aktiv, wenn die Person noch beitreten muss.
6. Widerrufen Sie falsche Adressen, übermäßige Rollen, ehemalige Auftragnehmer, doppelte geschäftliche Anfragen und ungeklärte Einladungen.
7. Laden Sie **Team** neu. Gleichen Sie die neue Zahl mit Ihrer genehmigten Liste ab.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Offene Workspace-Einladungen mit Empfängeradressen, Rollen, Gültigkeit und Aktionen für eine Zugriffsprüfung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Prüfung endet, wenn jede sichtbare Einladung genau einer aktuellen, genehmigten Zugriffsanfrage mit richtiger Rolle entspricht. <a href="/screenshots/workspace-pending-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Einen Befund korrigieren

Ist der Wert eines Felds falsch und lässt sich nicht direkt bearbeiten, wählen Sie **Widerrufen** und bestätigen Sie. Der Widerruf wirkt sofort und ist endgültig. Die alte URL bleibt unbrauchbar. Erstellen Sie für die richtige Adresse oder Rolle eine neue E-Mail-Einladung, sobald die unerwünschte Zeile aus der aktiven Liste entfernt ist.

Nutzen Sie **Erneut senden** nur für gültige Anfragen, deren Empfänger die Nachricht verpasst hat. Das verlängert keine Frist und ist je Einladung nur alle fünf Minuten möglich. **Link kopieren** hilft bei gezielter manueller Zustellung, legt aber dieselbe aktive Zugangs-URL offen. Senden Sie sie nur an den genehmigten Empfänger.

Für dieselbe E-Mail-Adresse im selben Workspace ist kein aktives Duplikat möglich. dosya meldet **An invite is already pending for this email**. Ist die Person schon Mitglied, meldet der Erstellungsendpunkt **This person is already a member**. Prüfen Sie dann ihre Rolle, statt erneut einzuladen.

Nach Widerruf erhält ein bestehendes Konto zur eingeladenen Adresse eine Abbruchbenachrichtigung in der App. Ohne Konto folgt keine gesonderte Rücknahme-Nachricht. Dokumentieren Sie Genehmigung und Belege außerhalb dosya, wenn Ihre Zugriffsprüfungsrichtlinie dies verlangt. Team zeigt den aktuellen Produktzustand, keine Compliance-Bescheinigung.

## Erwartetes Ergebnis

Die neu geladene Zahl entspricht dem genehmigten Einladungsbestand. Jede aktive Zeile hat einen befugten Empfänger und nur die nötigen Rollenrechte. Alle widerrufenen URLs sind sofort unbrauchbar.

## Weitere Anleitungen

- [Offene Einladungen prüfen](/workspaces/workspace-pending-invites)
- [Einladungslinks nutzen](/workspaces/invite-links)
