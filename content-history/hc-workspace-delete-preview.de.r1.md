---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "de",
  "revision": 1,
  "title": "Folgen einer Workspace-Löschung vorab prüfen",
  "summary": "Prüfen Sie genaue Löschzahlen und Sperrgründe, bevor Sie den 15 Minuten gültigen E-Mail-Code anfordern. Vermeiden Sie eine versehentliche endgültige Löschung.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts und Löschtests geprüft. Nichts in Produktion gelöscht.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "Workspace-Löschvorschau",
    "Workspace-Übersicht und Mitglieder",
    "Cloud-Speicher-Workspace löschen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
Die Löschvorschau ist der nicht destruktive erste von drei Bestätigungsschritten. Sie zählt gefährdete Daten und nennt Sperrgründe, bevor dosya einen Bestätigungscode sendet.

Nur der Workspace-Inhaber kann diese Schritte öffnen. Admins und eigene Rollen dürfen auch mit Einstellungsberechtigungen nicht löschen. Vorschau und Abbrechen ändern nichts.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Löschvorschau: betroffene Mengen, Sperrgründe, E-Mail-Code und Bestätigung mit exaktem Workspace-Namen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gleichen Sie im Prüfschritt Dateien, Speicher, Ordner und Personen ab. **Abbrechen** schließt ohne Codeanforderung oder Löschung. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die Vorschau zählt

- **Endgültig gelöschte Dateien** enthält aktive Dateien und solche im Papierkorb.
- **Freigegebener Speicher** ist ihre lesbar formatierte Bytesumme.
- Der Wert **Entfernte Ordner** umfasst den durch die Löschung entfernten Workspace-Ordnerbaum.
- **Teammitglieder mit Zugriffsverlust** zählt andere Mitglieder ohne den handelnden Inhaber.
- Zugehörige Freigabelinks, Dateianfragen, Kommentare und Versionsverlauf werden ebenfalls entfernt.

Andere Mitglieder oder der letzte Workspace des Inhabers blockieren die Löschung. **has_members** verlangt Entfernen der Mitglieder oder Übertragen der Inhaberschaft. **last_workspace** verlangt zuerst einen weiteren Workspace.

## Schritte

1. Wechseln Sie zum genau zu prüfenden Workspace und öffnen Sie **Einstellungen → Kritischer Bereich**.
2. Wählen Sie **Löschen** neben **Workspace löschen**. **Workspace verlassen** und **Inhaberschaft übertragen** haben andere Folgen und sind kein Ersatz.
3. Warten Sie auf das Ende von **Zu löschende Daten werden gezählt …** Bei Fehlern nutzen Sie die Meldung und laden die Vorschau neu, statt aus Erinnerung fortzufahren.
4. Gleichen Sie Name, Dateien, Bytes, Ordner und andere Mitglieder mit Ihrem Bestand ab. Der Papierkorb zählt mit.
5. Lesen Sie jeden roten Sperrgrund. **Fortfahren** bleibt bis zur geladenen Vorschau ohne Sperrgründe deaktiviert.
6. Wählen Sie bei reiner Folgenprüfung **Abbrechen**. Kein E-Mail-Code entsteht. Der Workspace bleibt verfügbar.
7. Exportieren oder kopieren Sie vor beabsichtigter Löschung alles Nötige. Prüfen Sie Zielbytes. Entfernen Sie andere Mitglieder. Erstellen Sie einen weiteren eigenen Workspace, wenn dies der letzte ist.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Workspace-Teamseite zum Ermitteln aller anderen Mitglieder, die eine Löschung durch den Inhaber blockieren." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Beheben Sie auf Team den Sperrgrund **andere Mitglieder** vor Rückkehr zum Kritischen Bereich. Nach Inhaberschaftsübertragung darf der frühere Inhaber den Workspace nicht mehr löschen. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn Sie nach der Vorschau fortfahren

1. **Fortfahren** fordert einen sechsstelligen Code an die E-Mail-Adresse im Konto des Inhabers an. Die Nachricht nennt Workspace sowie Datei-, Größen- und Mitgliederzahlen.
2. **Gültigkeit und erneutes Senden:** Der Code gilt 15 Minuten. Neue Anfragen haben 60 Sekunden Wartezeit und sind auf fünf pro Stunde begrenzt. Sie entwerten ältere unverbrauchte Codes.
3. Sechs Ziffern führen zur Namensprüfung. Der Server prüft den Code erst beim Senden von **Endgültig löschen**.
4. Tippen Sie den Workspace-Namen exakt ein. **The workspace name you typed does not match.** lehnt Abweichungen ohne verbrauchten Codeversuch ab.
5. **Versuchsgrenze:** Jede sechsstellige Einsendung verbraucht vor Vergleich einen Versuch. Der fünfte verbraucht das Token und wird auch bei richtigem Wert abgelehnt. Fordern Sie danach einen neuen Code an.
6. **Endgültig löschen** startet die logische Entfernung. Der Workspace ist sofort unzugänglich. Objektbereinigung kann weiterlaufen. Dann meldet die UI **Workspace-Löschung gestartet**.

Die Aktion ist endgültig. Inhaber und dosya.dev-Support können Dateien, Ordner, Papierkorb, Versionen, Freigaben, Dateianfragen, Kommentare und Mitgliedschaften nicht wiederherstellen. Protokollbelege bleiben aus forensischen Gründen gesondert erhalten.

## Sperrgründe und Fehler beheben

**Dieser Workspace hat noch andere Mitglieder.** Entfernen Sie jedes andere Mitglied oder übertragen Sie die Inhaberschaft. Der neue Inhaber entscheidet dann. Der Server prüft dies direkt vor der Löschung erneut.

**Dies ist Ihr einziger Workspace. Erstellen Sie zuerst einen weiteren.** Erstellen Sie dafür einen eigenen Workspace; eine Mitgliedschaft in einem fremden Workspace genügt nicht.

**A code was just sent. Check your inbox, or wait a minute to request another.** Nutzen Sie die neueste Nachricht oder warten Sie 60 Sekunden. Neue Codeanfragen entwerten alte Werte.

**Your confirmation code has expired. Request a new one.** Kehren Sie zum Bestätigungsschritt zurück und fordern Sie nach der Wartezeit einen neuen Code an.

**Workspace ownership or membership changed. Review the workspace and try again.** Die atomare Löschprüfung erkannte eine parallele Änderung. Schließen Sie den Dialog, laden Sie die Vorschau neu und gleichen Sie erneut ab.

**Failed to delete workspace. Please try again.** Der Löschstapel wurde nicht abgeschlossen. Laden Sie das Konto neu. Ein neuer Versuch liefert den vorhandenen offenen oder fertigen Beleg, statt erneut zu löschen.

## Erwartetes Ergebnis

Wenn Sie nur die Vorschau ansehen, bleiben beim Schließen der Workspace und alle gezählten Ressourcen bestehen. Durchläuft der Inhaber alle Schritte, endet der Zugriff und die Daten sind nicht wiederherstellbar. Die Bereinigung kann nach Annahme der Anfrage weiterlaufen.

## Weitere Anleitungen

- [Workspace-Rollen](/workspaces/roles)
- [Teammitglieder einladen](/workspaces/invite-team)
