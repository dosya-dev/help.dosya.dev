---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Eine Benachrichtigung im richtigen Workspace öffnen",
  "summary": "Öffnen Sie Benachrichtigungen bei mehreren Workspaces sicher. Prüfen Sie den aktiven Workspace und klären Sie, ob sich Ihre Mitgliedschaft oder die Sichtbarkeit des Inhalts geändert hat.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal geprüft am 2026-10-14 anhand von apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts und Tests für Workspace-Wechsel. Es wurde kein Inhalt aus der Produktion geöffnet.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Benachrichtigung im richtigen Workspace öffnen",
    "Benachrichtigungszustellung prüfen",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
Der Benachrichtigungsverlauf gehört zum Konto. Dateien, Teams, Freigaben und Berechtigungen sind einzelnen Workspaces zugeordnet. Prüfen Sie bei gleichen Namen in mehreren Workspaces den Kontext, bevor Sie handeln.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Ziel einer Benachrichtigung prüfen: angemeldetes Konto, aktiver Workspace, aktuelle Mitgliedschaft und unterstützte mobile Route." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Auch bei kontoweiten Mitteilungen muss der richtige Workspace aktiv sein, um einen verknüpften Inhalt zu öffnen. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie vor dem Öffnen die E-Mail-Adresse des angemeldeten Kontos in den Einstellungen oder im Profil.
2. Suchen Sie in Titel und Text nach Workspace- oder Inhaltsnamen. Der Posteingang ist nicht auf den Workspace in der Kopfzeile beschränkt.
3. Tippen Sie auf den Workspace-Namen und wählen Sie unter **Ihre Workspaces** den erwarteten Eintrag. Das Telefon zeigt zwei Sekunden lang **Workspace wird gewechselt…**, während die Abfragen neu geladen werden.
4. Kehren Sie zur Mitteilung zurück und öffnen Sie eine unterstützte Aktion oder das Ziel des Eintrags.
5. Vergleichen Sie Datei-, Team- oder Freigabenamen mit dem gewählten Workspace, bevor Sie etwas bearbeiten, herunterladen oder eine inhaltsbezogene Warnung schließen.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="dosya-Profil zur Prüfung, welchem Konto eine Mitteilung gehört und in welchem Workspace das Konto Mitglied ist." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das angemeldete Konto und den aktiven Workspace, bevor Sie mit einem verknüpften Inhalt arbeiten. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Die mobile Routenzuordnung öffnet `/files/:id` im Dateibildschirm. Sie unterstützt Dateien, Freigaben, Teams, Workspaces, Profil, Benachrichtigungen und den Vault-Hauptbereich. Die Route selbst gewährt keinen Zugriff. Die Ziel-APIs prüfen aktuelle Mitgliedschaft, Ordnerbeschränkung, Sperren, Regeln für ausgeblendete Elemente und Rollenberechtigungen.

Die Auswahl desselben Workspaces ändert nichts und zeigt keine Übergangsanzeige. Ist kein aktiver Workspace gespeichert, zeigt und speichert die App den Workspace der zuerst gelieferten Mitgliedschaft. Bei einer Mitteilung aus einem anderen Workspace kann diese Auswahl falsch sein. Prüfen Sie daher den Namen.

## Erwartetes Ergebnis

Der Inhalt öffnet sich im gewünschten Konto und Workspace. Andernfalls wird der Zugriff verweigert, ohne Inhalte aus einem unzugänglichen Workspace offenzulegen.

## Fehlerbehebung

**Unerwartete Dateiliste nach dem Öffnen.** Prüfen Sie den Workspace in der Kopfzeile. Einträge im kontoweiten Posteingang können zu einem anderen Workspace gehören als dem aktiven.

**Der Workspace fehlt.** Die Mitgliedschaft könnte beendet sein oder Sie sind im falschen Konto angemeldet. Prüfen Sie **Meine Workspaces**, bevor Sie eine neue Einladung anfordern.

**Die Route öffnet sich, der Inhalt fehlt.** Seit der Mitteilung wurde er möglicherweise verschoben, in den Papierkorb gelegt, ausgeblendet, gesperrt oder endgültig gelöscht. Lassen Sie den aktuellen Workspace-Inhaber den Zustand prüfen.

## Weitere Anleitungen

- [Einstellungen für Mitteilungen aus mehreren Workspaces prüfen](/account/notification-preferences)
- [Falschen Workspace bei Benachrichtigungen klären](/troubleshooting/notifications)
