---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "de",
  "revision": 1,
  "title": "Benutzerdefinierte Workspace-Rolle erstellen",
  "summary": "Erstellen Sie eine benutzerdefinierte Workspace-Rolle mit genauen Berechtigungen, Zugriffsbedingungen und Nutzungsgrenzen. Prüfen Sie danach, ob sie zuweisbar ist.",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von Rollen-Editor, Berechtigungsregister, Rollen-APIs zum Erstellen und Ändern, Vergabegrenzen, Eingabeprüfungen und Rollen-Integrationstests geprüft. Keine Produktionsrolle erstellt.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "benutzerdefinierte Workspace-Rolle erstellen",
    "benutzerdefinierte Rollenberechtigungen",
    "Workspace-Zugriffsbedingungen",
    "Cloud-Speicher-Rollen"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
Eine benutzerdefinierte Rolle verbindet Workspace-Berechtigungen mit optionalen Netzwerk-, Zeit- und Nutzungsbeschränkungen. Erstellen Sie sie, wenn Inhaber, Admin, Mitglied oder Betrachter mehr oder weniger erlauben, als die Aufgabe verlangt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="Workspace-Rolle erstellen: Rollenname, Berechtigungen, Zugriffsbedingungen, Nutzungsgrenzen und Zuweisbarkeit prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Legen Sie die kleinste sinnvolle Berechtigungsmenge und nötige Arbeitsgrenzen fest. Speichern Sie die Rolle, bevor Sie sie einer Person zuweisen. <a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen und Grenzen

Die erstellende Person muss Workspace-Mitglied sein und **Rollen verwalten** haben. Sie darf nur eigene Berechtigungen aktivieren. Andere Schalter sind deaktiviert und zeigen **Sie haben diese Berechtigung nicht und können sie daher nicht vergeben.** Umgeht eine veraltete oder manipulierte Anfrage die UI, nennt der Server unzulässige Berechtigungsschlüssel.

Wählen Sie einen Rollennamen mit 1 bis 50 Zeichen. Anfangs sind alle Berechtigungen deaktiviert. Die neue benutzerdefinierte Rolle gilt nur in diesem Workspace. Mit dem Speichern wird sie keinem bestehenden oder eingeladenen Mitglied zugewiesen.

Der Editor gruppiert 36 Schalter unter **Dateien**, **Ordner**, **Freigabe**, **Team**, **Workspace-Identität**, **Workspace-Obergrenzen**, **Allgemeines zum Workspace**, **Dateiverwaltung**, **Seitenzugriff** und **Protokollzugriff**. Aktion und zugehörige Seite können getrennte Berechtigungen haben. So regeln **Freigabelinks erstellen** und **Freigaben aufrufen** verschiedene Teile des Vorgangs.

## Schritte

1. Öffnen Sie **Team** und wählen Sie in **Rolleninfo** die Aktion **Benutzerdefinierte Rolle erstellen**. Alternativ öffnen Sie **Workspace-Einstellungen** und den Rollenbereich.
2. Geben Sie unter **Rollenangaben** einen konkreten **Rollenname** ein, etwa `External reviewer`.
3. Aktivieren Sie unter **Berechtigungen** nur nötige Aktionen und Seiten. Prüfen Sie besonders destruktive Aktionen wie **Beliebige Datei löschen**, **Rollen verwalten**, **Dateien und Ordner sperren** und **Dateien und Ordner ausblenden**.
4. Tragen Sie bei nötigen Netzwerkgrenzen kommagetrennte CIDR-Werte unter **Erlaubte IP-Bereiche** ein. REST und Synchronisierung prüfen die Anfrageadresse. WebDAV und S3 setzen dieselbe Bedingung an ihren Gateways durch. SFTP verweigert Rollen mit IP-Freigabeliste den Zugriff, da sein Gateway die ursprüngliche Mitgliedsadresse nicht prüfen kann.
5. Aktivieren Sie bei Bedarf **Beschränkung der Zugriffszeiten**. Wählen Sie Zeitzone, Wochentage und Von-bis-Zeitraum.
6. Lassen Sie unter **Nutzungsobergrenzen** Felder für unbegrenzt leer oder setzen Sie positive Werte für **Anfragen pro Minute**, **Ausgehender Datenverkehr pro Tag (GB)**, **Max. Dateigröße (MB)** und **Max. gleichzeitige Übertragungen**.
7. Wählen Sie **Rolle erstellen** und warten Sie auf **Rolle erstellt — Ihre neue Rolle kann jetzt zugewiesen werden.**
8. Prüfen Sie unter **Vorhandene Rollen** die Markierung **eigene** und die Zahl aktivierter Berechtigungen.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Editor für benutzerdefinierte Rollen mit Rollenangaben, gruppierten Berechtigungsschaltern, optionalen Zugriffsbedingungen und Nutzungsgrenzen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Editor speichert Berechtigungen und Beschränkungen gemeinsam. Leere Nutzungsfelder bedeuten für diese Messgröße keine Rollengrenze. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wie Beschränkungen zusammenwirken

Rollenbedingungen gelten für jedes zugewiesene Mitglied. API-Schlüsselbeschränkungen und Rollenbeschränkungen gelten gleichzeitig. Keine Ebene erweitert die andere. Die vier Nutzungsgrenzen betreffen alle Protokolle. IP-Freigabelisten binden REST, Synchronisierung, WebDAV und S3. SFTP steht solchen Rollen nicht zur Verfügung, da es die ursprüngliche Clientadresse nicht prüfen kann.

Die neue Definition benachrichtigt niemanden, da noch niemand diese Rolle hat. Ändert ein Admin später die Berechtigungsschalter einer zugewiesenen benutzerdefinierten Rolle, erhalten alle Rolleninhaber eine App-Mitteilung zu gewonnenen und verlorenen Berechtigungen. Änderungen an Bedingungen oder Nutzungsgrenzen erzeugen diese Mitteilung derzeit nicht.

## Fehler beim Erstellen beheben

- **Role name is required** bedeutet, dass nach Entfernen äußerer Leerzeichen kein Name bleibt.
- **Role name too long (max 50)** verlangt einen kürzeren Namen.
- **You don't have permission to manage roles** bedeutet, dass Ihrer Rolle **Rollen verwalten** fehlt.
- **You can't grant permissions you don't hold yourself: ...** nennt Berechtigungen über Ihrer Grenze. Deaktivieren Sie diese Schalter oder bitten Sie den Inhaber um Erstellung.
- **Server nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.** Nichts wurde bestätigt. Verbinden Sie sich erneut und senden Sie einmal neu.

Löschen ist erst möglich, wenn alle Rolleninhaber anders zugewiesen und alle offenen Einladungen sowie aktiven Einladungslinks mit dieser Rolle widerrufen sind. Löschen entfernt die Definition endgültig. Weisen Sie daher vor der Bereinigung neu zu.

## Erwartetes Ergebnis

Die benutzerdefinierte Rolle erscheint unter **Vorhandene Rollen** mit geplanter Berechtigungszahl. Zugriffsbedingungen und Zahlenlimits bleiben gespeichert. Die Rolle steht in zulässigen Mitglieds- und Einladungs-Rollenauswahlen bereit.

## Weitere Anleitungen

- [Rollen verstehen](/workspaces/roles)
- [Mitgliedsrolle ändern](/workspaces/workspace-change-role)
