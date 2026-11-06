---
{
  "articleId": "hc-workspace-folder-access",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Mitglied auf einen Ordner beschränken",
  "summary": "Begrenzen Sie ein Mitglied auf einen Ordner samt Inhalt in Web-App, Desktop-Synchronisierung, WebDAV und S3-Gateway.",
  "category": "workspaces",
  "articleSlug": "folder-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuellen Team-Ordnerdialog und serverseitige Stammordnerbeschränkung am 2026-10-12 anhand lokaler aktueller Web-App, API und Abdeckungstests geprüft. Screenshot-Daten sind isoliert. Kein Produktionsmitglied beschränkt.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-activity",
    "hc-organize-files"
  ],
  "keywords": [
    "Ordnerzugriff",
    "Mitglied beschränken",
    "Ordnergrenze",
    "Teamzugriff",
    "WebDAV-Ordner",
    "S3-Ordner"
  ],
  "sourceRevision": 1,
  "sourceHash": "4cbd2afa26302658b79c1bd03fa0c72f0feb90e1f4552e53783f43bb71f7d1a7"
}
---
Eine Ordnerbeschränkung begrenzt ein Mitglied auf einen gewählten Ordner und alle Unterelemente. Nutzen Sie sie für Kunden, Auftragnehmer oder Projektteams, die in einem Workspace-Zweig arbeiten sollen, ohne den restlichen Dateibaum zu sehen.

Diese Einstellung gilt neben der Mitgliedsrolle. Die Rolle regelt erlaubte Aktionen. Die Ordnerbeschränkung regelt den sichtbaren Umfang.

## Vor dem Start

- Wählen Sie den richtigen Workspace und öffnen Sie **Team**.
- Sie brauchen **Rollen verwalten**.
- Wählen Sie ein anderes Mitglied ohne Inhaberschaft. Sie können weder sich selbst noch den Inhaber beschränken.
- Erstellen und ordnen Sie den Zielordner vorher. Er muss zum selben Workspace gehören und darf nicht im Papierkorb liegen.
- Prüfen Sie vorher die Rolle. Die Ordnerbeschränkung fügt keine Upload-, Download-, Freigabe- oder Löschberechtigung hinzu.
- Informieren Sie das Mitglied vorher, da Seiten außerhalb des erlaubten Umfangs gesperrt werden.

## Mitglied auf einen Ordner begrenzen

1. Öffnen Sie **Team** und suchen Sie das Mitglied unter **Mitglieder**.
2. Wählen Sie rechts in seiner Zeile die Ordnerschaltfläche mit Tooltip **Ordnerzugriff festlegen**.
3. Wählen Sie unter **Ordnerzugriff** die Aktion **Ordner auswählen…**.
4. Durchsuchen Sie den Workspace-Baum. Wählen und bestätigen Sie den Stamm des für das Mitglied sichtbaren Bereichs.
5. Lesen Sie **Auswirkungen für dieses Mitglied**. Der gewählte Umfang muss zum geplanten Projekt passen.
6. Wählen Sie **Speichern**.
7. Unter der Rolle muss statt **Gesamter Workspace** der gewählte Ordnername stehen.
8. Das Mitglied lädt neu oder verbindet den Client erneut und prüft den Zugriff auf die vorgesehenen Dateien.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-folder-access-dialog-2026-10-12.webp" alt="dosya-Ordnerzugriff für Maya Chen mit Ordnerauswahl und Erklärung des Umfangs in Web-App, WebDAV und S3-Gateway." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie **Ordner auswählen…** und dann den Stamm des erlaubten Baums. Prüfen Sie die Umfangserklärung und speichern Sie. <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Was sich für das Mitglied ändert

Nach Speichern sieht das Mitglied den gewählten Ordner samt Unterelementen in Web-App, Desktop-Synchronisierung, WebDAV und S3-Gateway. Übersicht, Suche und Freigabelinkansichten sind auf diesen Baum begrenzt.

Workspace-Einstellungen, Team und das volle Aktivitätsprotokoll bleiben gesperrt. Damit erhält das Mitglied über Verwaltungs- oder Protokolldaten außerhalb des Ordners keinen zusätzlichen Einblick in den Workspace.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya-Teamtabelle: unter zwei Rollen Gesamter Workspace, unter einer ordnerbeschränkten benutzerdefinierten Rolle Client review." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Unter jeder Mitgliedsrolle steht Gesamter Workspace oder der Ordner, der den Zugriff begrenzt. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Beschränkung ändern oder aufheben

1. Öffnen Sie wieder **Team** und **Ordnerzugriff** für dasselbe Mitglied.
2. Entfernen Sie für eine neue Grenze den gewählten Ordner, wählen Sie einen anderen und speichern Sie.
3. Für Workspace-weite Sicht wählen Sie **Zurücksetzen**, lassen den Ordner leer und wählen **Speichern**.
4. Die Zeile muss nun den neuen Ordner oder **Gesamter Workspace** zeigen.
5. Das Mitglied lädt neu oder verbindet sich erneut, bevor es den neuen Umfang testet.

## Erwartetes Ergebnis

Das Mitglied öffnet den gewählten Ordner und Unterelemente im Rahmen seiner Rolle. Elemente anderer Workspace-Bereiche fehlen in unterstützten Web-, Desktop- und Protokollansichten.

Die Teamzeile hält die Grenze fest. Das Aktivitätsprotokoll erfasst die Ordnerzugriffsänderung für spätere Prüfungen.

## Grenzen und Verhalten

- Pro Mitglied ist ein Stammordner möglich. Die Auswahl umfasst alle Unterelemente.
- Der Workspace-Inhaber lässt sich nicht beschränken.
- Selbstbeschränkung ist gesperrt, da sie den Zugriff zum Rückgängigmachen entziehen könnte.
- Der Ordner muss aktiv sein und zum selben Workspace gehören.
- Die Beschränkung kopiert oder verschiebt keine Dateien.
- Sie fügt keine fehlenden Rollenaktionen hinzu.
- Verschieben, Löschen oder Umordnen des gewählten Ordners kann den erreichbaren Inhalt ändern. Prüfen Sie das Mitglied nach Strukturänderungen.
- API-Schlüssel und Integrationen haben eigene Zugangsdaten und Bedingungen. Prüfen Sie Identität und Umfang. Eine Mitgliedseinstellung ändert externe Zugangsberechtigungen nicht automatisch.

## Fehlerbehebung

**Die Ordnerschaltfläche fehlt.** Ihnen fehlt **Rollen verwalten**, es ist Ihre eigene Zeile oder das Ziel ist der Inhaber.

**Der Ordner ist nicht wählbar.** Er muss zum aktiven Workspace gehören und außerhalb des Papierkorbs liegen. Stellen Sie ihn vor Auswahl wieder her oder erstellen Sie ihn neu.

**Das Mitglied sieht einen leeren Bereich.** Die Teamzeile muss den richtigen Ordner nennen. Er muss aktive Inhalte enthalten. Die Rolle braucht nötige Seiten- und Dateiberechtigungen.

**Das Mitglied sieht alte Ergebnisse.** Lassen Sie die Web-App neu laden und Desktop- oder Protokollclients neu verbinden. Berechtigungs- und Mitgliedschafts-Caches können zwischen aktiven Verbindungen kurz verzögert sein.

**Team, Einstellungen oder Aktivität bleiben gesperrt.** Das ist bei Ordnerbeschränkung vorgesehen. Ein Workspace-weit befugter Admin muss diese Aufgaben ausführen.

## Häufige Fragen

### Kann ich mehrere getrennte Ordner wählen?

Nein. Wählen Sie einen gemeinsamen übergeordneten Ordner oder ordnen Sie den Workspace so, dass nötige Ordner unter einem kontrollierten Stamm liegen.

### Kann das beschränkte Mitglied Unterordner erstellen?

Nur mit passenden Ordner- und Upload-Berechtigungen der Rolle. Erstellte Elemente bleiben innerhalb des beschränkten Baums.

### Ändert das Aufheben der Beschränkung die Rolle?

Nein. Es stellt Workspace-weiten Umfang her. Die zugewiesene Rolle bleibt gleich.

## Weitere Anleitungen

- [Integrierte und benutzerdefinierte Workspace-Rollen wählen](/workspaces/roles)
- [Workspace-Aktivität und Protokolldetails lesen](/workspaces/activity)
- [Dateien mit Ordnern und Gruppen ordnen](/files/organize-files)
