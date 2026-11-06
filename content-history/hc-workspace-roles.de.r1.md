---
{
  "articleId": "hc-workspace-roles",
  "locale": "de",
  "revision": 1,
  "title": "Integrierte und benutzerdefinierte Workspace-Rollen wählen",
  "summary": "Vergleichen Sie Inhaber, Admin, Mitglied und Betrachter. Erstellen und vergeben Sie eine benutzerdefinierte Rolle, ohne mehr Zugriff als gewollt zu erteilen.",
  "category": "workspaces",
  "articleSlug": "roles",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Team-Rollenaktionen, Rolleninfo, Rollen-Editor und Vergabegrenze am 2026-10-12 anhand lokaler aktueller Web-App und API geprüft. Screenshot-Daten sind isoliert und repräsentativ. Keine Produktionsrolle geändert.",
  "related": [
    "hc-invite-team",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "Workspace-Rolle",
    "benutzerdefinierte Rolle",
    "Berechtigungen",
    "Inhaber",
    "Admin",
    "Mitglied",
    "Betrachter"
  ],
  "sourceRevision": 1,
  "sourceHash": "5b036554159ae6229d88797de5ce33bbc73c4514078043a9d594b6e1c9f6caae"
}
---
Eine Workspace-Rolle bestimmt nutzbare Seiten und Aktionen für ein Mitglied. Beginnen Sie mit der schwächsten passenden integrierten Rolle. Erstellen Sie eine benutzerdefinierte Rolle, wenn die Standardrollen unnötige Berechtigungen enthalten oder eine nötige fehlt.

Ordnerzugriff ist eine getrennte Grenze. Die Rolle bestimmt, was jemand darf. Die Ordnerbeschränkung bestimmt den sichtbaren Teil des Workspace.

## Vor dem Start

- Wählen Sie den richtigen Workspace und öffnen Sie **Team**.
- **Rollen verwalten** ist nötig, um benutzerdefinierte Rollen zu erstellen, andere Mitgliedsrollen zu ändern oder Ordnerzugriff festzulegen.
- Sie dürfen nur eigene Berechtigungen vergeben. Das gilt auch für benutzerdefinierte Rollen und Einladungslinks.
- Sie dürfen weder Ihre eigene Rolle ändern noch **Inhaber** in der Mitgliedsauswahl vergeben. Übertragen Sie die Inhaberschaft bei Bedarf in den Workspace-Einstellungen.
- Prüfen Sie den Bedarf bei Dateien, Ordnern, Freigaben, Team, Einstellungen und Protokollen.

## Integrierte Rollen

**Rolleninfo** auf Team fasst integrierte Rollen zusammen:

- **Inhaber** hat volle Kontrolle, Abrechnungsverantwortung und darf den Workspace löschen. Es gibt einen Inhaber pro Workspace.
- **Admin** kann Mitglieder und Workspace-Dateien verwalten. Die Rolle hat weitreichenden operativen Zugriff.
- **Mitglied** kann unter Workspace-Regeln hochladen, teilen und eigene Arbeit verwalten.
- **Betrachter** ist für Ansehen und Herunterladen ohne Schreibzugriff gedacht.

Maßgeblich ist die Berechtigungsmatrix unter **Einstellungen → Rollen und Berechtigungen** im aktuellen Workspace. Prüfen Sie sie, wenn eine Entscheidung von einer bestimmten Aktion abhängt.

## Mitgliedsrolle ändern

1. Öffnen Sie **Team** und suchen Sie die Person unter **Mitglieder**.
2. Öffnen Sie die Rollenauswahl ihrer Zeile.
3. Wählen Sie die neue integrierte oder benutzerdefinierte Rolle.
4. Warten Sie auf **Rolle aktualisiert**.
5. Die Mitgliedszeile muss die neue Rolle zeigen.
6. Bitten Sie das Mitglied, die betreffende Seite neu zu laden oder zu öffnen. Berechtigungs-Caches können sich zwischen aktiven Sitzungen kurz verzögern.

Rollen mit Berechtigungen, die über Ihre eigenen hinausgehen, bleiben gesperrt. Die Zeile des Inhabers ist gekennzeichnet, da die Inhaberschaft übertragen werden muss.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya-Teamseite mit integrierten und benutzerdefinierten Mitgliedsrollen und Rolleninfo für Inhaber, Admin, Mitglied und Betrachter." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nutzen Sie die Rollenauswahl eines anderen Mitglieds. Die Rolleninfo rechts fasst integrierte Rollen zusammen und verlinkt den Editor für benutzerdefinierte Rollen. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Benutzerdefinierte Rolle erstellen

1. Wählen Sie auf **Team** in Rolleninfo die Aktion **Benutzerdefinierte Rolle erstellen**. Alternativ öffnen Sie **Einstellungen → Rollen und Berechtigungen** und **Rolle hinzufügen**.
2. Wählen Sie einen klaren **Rollenname**, etwa „Externe Prüfung“ oder „Upload-Koordination“. Benennen Sie die Aufgabe statt einer Person.
3. Prüfen Sie jede Berechtigungsgruppe. Aktivieren Sie nur nötige Aktionen.
4. Ergänzen Sie nötigen **Seitenzugriff**. Dateiberechtigungen allein öffnen zum Beispiel nicht automatisch die Dateiseite.
5. Prüfen Sie WebDAV, S3 und SFTP. Lassen Sie jedes unnötige Protokoll aus.
6. Setzen Sie bei Bedarf Rollenbedingungen wie erlaubte IP-Adressen oder Zugriffszeiten.
7. Setzen Sie bei Bedarf Nutzungsgrenzen, etwa Anfragen pro Minute, tägliche ausgehende Daten, maximale Dateigröße oder parallele Übertragungen.
8. Wählen Sie **Rolle erstellen**.
9. Öffnen Sie wieder **Team**. Weisen Sie die Rolle einem Mitglied, einer E-Mail-Einladung oder einem Einladungslink zu.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">
    <img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="dosya-Editor für benutzerdefinierte Rollen mit Rollenname External reviewer und gruppierten Datei- und Ordnerberechtigungen." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Benennen Sie die Aufgabe und aktivieren Sie Berechtigungen gruppenweise. Prüfen Sie das ganze Formular, bevor Sie die Rolle erstellen. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Eine geänderte Mitgliedszeile zeigt die neue Rolle. Eine neue benutzerdefinierte Rolle erscheint in der Workspace-Rollenmatrix sowie zulässigen Zuweisungs- und Einladungsauswahlen.

Für das Mitglied gelten Rollenberechtigungen, Workspace-Regeln, Ordnerbeschränkung und Zugriffsbedingungen gemeinsam. Die Rolle setzt keine dieser zusätzlichen Grenzen außer Kraft.

## Grenzen und Berechtigungsregeln

- **Inhaber** wird übertragen, nicht per Rollenauswahl oder Einladung vergeben.
- Sie können auf Team nicht Ihre eigene Rolle ändern.
- Eine benutzerdefinierte Rolle gehört zum Workspace ihrer Erstellung.
- Sie dürfen keine Berechtigung vergeben, die Ihnen fehlt.
- Integrierte Rollen lassen sich prüfen, aber nicht wie benutzerdefinierte bearbeiten.
- Löschen einer benutzerdefinierten Rolle kann bei zugewiesenen Mitgliedern oder Einladungen abgelehnt werden. Ordnen Sie diese Bezüge vorher neu zu.
- Berechtigungsentzug kann Arbeit sofort unterbrechen. Prüfen Sie vor umfassenden Änderungen aktive Übertragungen und Integrationen.

## Fehlerbehebung

**Rollenverwaltung fehlt.** Der aktuellen Rolle fehlt **Rollen verwalten** oder die Seite ist beschränkt. Bitten Sie den Inhaber um Änderung.

**Ein Berechtigungsschalter ist deaktiviert.** Sie haben diese Berechtigung nicht und dürfen sie nicht vergeben. Ein Inhaber oder ausreichend berechtigter Admin muss die Rolle erstellen.

**Die Rolle ist gespeichert, eine Seite fehlt weiter.** Prüfen Sie **Seitenzugriff** neben der Aktionsberechtigung sowie Ordnerzugriff, Workspace-Regeln und Rollenbedingungen.

**Das Mitglied hat scheinbar noch alten Zugriff.** Die Zeile muss die neue Rolle zeigen. Lassen Sie die App neu laden oder den Client neu verbinden. Bleibt das Verhalten, erfassen Sie Seite, Aktion und genaue Ablehnung für privaten Support.

**Die Rolle lässt sich nicht löschen.** Ordnen Sie Mitglieder, offene Einladungen und aktive Einladungslinks mit dieser Rolle neu zu. Versuchen Sie es dann erneut.

## Häufige Fragen

### Darf eine benutzerdefinierte Rolle mehr Berechtigungen haben als ihr Ersteller?

Nein. Der Server prüft Berechtigungen der erstellenden oder zuweisenden Person und lehnt weitergehende Vergaben ab.

### Sieht ein Betrachter automatisch jede Datei?

Die Rolle allein bestimmt nicht den sichtbaren Baum. Ausgeblendete Elemente, Sperren, Workspace-Regeln und optionale Ordnerbeschränkung können zusätzlich begrenzen.

### Benutzerdefinierte Rollen in einem anderen Workspace nutzen?

Nein. Erstellen und prüfen Sie die Rolle in jedem Workspace gesondert.

## Weitere Anleitungen

- [Personen in einen Workspace einladen](/workspaces/invite-team)
- [Workspace-Einladungslinks sicher nutzen](/workspaces/invite-links)
- [Workspace-Mitglied auf einen Ordner beschränken](/workspaces/folder-access)
