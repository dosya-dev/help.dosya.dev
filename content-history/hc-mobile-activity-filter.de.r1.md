---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Aktivität auf dem Mobilgerät filtern",
  "summary": "Filtern Sie mobile Workspace-Aktivität nach Kategorie, Mitglied und Aktion. Beachten Sie die Grenze von 50 Mitgliedern und setzen Sie Filter ohne Treffer sicher zurück.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts und Aktivitätsberechtigungstests geprüft. Keine produktiven Aktivitätsdaten abgefragt und keine produktive Aktion ausgeführt.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobile Aktivität filtern",
    "Mobile Aktivität und Benachrichtigungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
Die mobile Ansicht **Aktivität** filtert das Aktivitätsprotokoll des aktiven Workspaces. Filter ändern nur die abgefragten Zeilen. Sie bearbeiten weder Dateien noch Mitglieder oder aufgezeichnete Ereignisse.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Mobile Aktivitätsfilter mit Kategorie-, Mitglieds- und Aktionsauswahl vor dem Anwenden auf die Liste." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Änderungen im Filterfenster bleiben ein Entwurf, bis Sie Show activity wählen. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein Mitglied benötigt die Workspace-Berechtigung `view_activity`. Auf einen Ordner beschränkte Mitgliedschaften werden abgewiesen, da das Protokoll den ganzen Workspace umfasst. Die Liste **Mitglied** erfordert zusätzlich `view_team_members`. Ohne diese Berechtigung können Aktivitäten geladen werden, während dort **Keine Mitglieder zum Filtern.** steht.

## Schritte

1. Wählen Sie in der mobilen App über den Namen oben den zu prüfenden Workspace. Beim Wechsel erscheint zwei Sekunden lang **Workspace wird gewechselt…**, während seine Abfragen erneut geladen werden.
2. Öffnen Sie **Einstellungen** und unter **Workspace** die Ansicht **Aktivität**.
3. Wählen Sie **Filtern**. Das Fenster heißt **Aktivitäten filtern** und enthält **Kategorie**, **Mitglied** und **Aktion**.
4. Wählen Sie einen oder mehrere Werte. Die angebotenen Aktionen richten sich nach den gewählten Kategorien. Entfernen Sie eine Kategorie, entfallen auch Aktionen, die dadurch nicht mehr sichtbar sind.
5. Wählen Sie **Aktivität ansehen**. Erst diese Schaltfläche übermittelt die Änderungen aus dem Entwurf. Tippen Sie auf den Hintergrund, schließt sich das Fenster und verwirft den Entwurf.
6. Lesen Sie die Zahl über der Liste. Ein gefiltertes Ergebnis heißt etwa **12 Aktivitäten (gefiltert)**. Die Filterschaltfläche zeigt zusätzlich die Anzahl aktiver Auswahlen.

Der Client sendet Kategorie- und Aktionslisten an die API und begrenzt die Mitgliedsauswahl auf **50 Benutzerkennungen**. Bei jeder Filteränderung beginnen die Ergebnisse wieder auf Seite 1. Die API liefert standardmäßig **30 Zeilen je Seite**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite zur Prüfung der unterstützten App vor dem Öffnen der Activity-Filter." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den aktuellen mobilen Build, damit seine Activity-Filter zum Serverkatalog passen. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Es erscheinen nur Ereignisse, die alle angewendeten Filter erfüllen. Ohne Treffer steht dort **Keine Treffer für diese Filter.** Wählen Sie dort **Filter leeren** oder öffnen Sie erneut das Filterfenster und wählen Sie **Alle löschen**, um die ungefilterte Liste wiederherzustellen.

## Fehlerbehebung

**Die Aktivitätsseite meldet fehlende Berechtigung.** Die Servermeldung lautet **You don't have permission to view the activity log**. Bitten Sie einen Workspace-Inhaber um `view_activity`. Ein lokaler Filter kann diese Prüfung nicht umgehen.

**Der Abschnitt Mitglied ist leer.** Aktivitätszugriff und Mitgliederliste sind getrennt. Eine Rolle mit `view_activity`, aber ohne `view_team_members`, erhält keine Mitgliedsauswahl. Kategorie- und Aktionsfilter funktionieren weiterhin.

**Ladefehler.** Die Zeilen bleiben sichtbar; es erscheint **Weitere Aktivitäten konnten nicht geladen werden. Versuchen Sie es erneut.** Wählen Sie nach dem Neuverbinden **Erneut versuchen**. **Ältere laden** erscheint bei weiteren Seiten.

## Weitere Anleitungen

- [Telefonberechtigungen für Aktivitätszugriff prüfen](/account/mobile-permissions)
- [Benachrichtigungen nach dem Aktivitätsfiltern untersuchen](/troubleshooting/notifications)
