---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "de",
  "revision": 1,
  "title": "Mobilen Workspace vor dem Durchsuchen wechseln",
  "summary": "Wechseln Sie vor dem Durchsuchen den mobilen Dateikontext. Erkennen Sie Sicherungsziele und Ordnerbeschränkungen und erfahren Sie, wie Abfragen den gewählten Workspace laden.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts und apps/mobile/src/files/hooks.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobilen Workspace vor Dateisuche wechseln",
    "mobile Navigation und Suche",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
Der Workspace-Name oben in Dosya bestimmt den Kontext von Dateien, Suche, Sicherung und Einstellungen. Wechseln Sie vor dem Durchsuchen, damit spätere Dateiaktionen und Suchen den gewünschten Workspace nutzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Mobiler Workspace-Wechsel: Your workspaces öffnen, Ziel wählen, Namen und Dateien in der obersten Ebene prüfen, vor einer Dateiaktion erneut die Kopfzeile lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobiler Workspace-Wechsel: Öffnen Sie Your workspaces, wählen Sie das Ziel, prüfen Sie Namen und Dateien der obersten Ebene und lesen Sie vor einer Dateiaktion erneut die Kopfzeile. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Das Auswahlfenster heißt **Ihre Workspaces**. Ein Häkchen markiert den aktiven Workspace, ein Schild ein eingerichtetes Sicherungsziel. Beim Ziel des laufenden Sicherungslaufs kann **Sicherung läuft** stehen. Workspaces mit aktiviertem Speicher zeigen freie Kapazität. Bei einer Ordnerbeschränkung nennt die Kopfzeile auch Rolle und Stammordner.

## Schritte

1. Tippen Sie auf den Workspace-Namen in der Kopfzeile, um **Ihre Workspaces** zu öffnen.
2. Vergleichen Sie Namen, aktives Häkchen, Rollen- oder Stammordnertext, Sicherungsschild und freien Speicher.
3. Tippen Sie auf den Workspace, dessen Dateien Sie durchsuchen möchten. Das Tippen auf die bereits aktive Zeile ändert nichts.
4. Warten Sie auf **Workspace wird gewechselt…**. Diese Anzeige bleibt genau zwei Sekunden, während die Ansichten Abfragen mit der neuen Workspace-ID wählen und laden.
5. Prüfen Sie den gewählten Namen in der Kopfzeile und die oberste Dateiliste.
6. Prüfen Sie die Kopfzeile vor dem Hochladen, Löschen, Teilen oder Suchen erneut. Diese Aktionen nutzen den aktiven Workspace.

Der Wechsel ändert `activeId` sofort und speichert die Auswahl im sicheren Gerätespeicher. Ansichten wählen Abfrageschlüssel mit der neuen Workspace-ID und laden bei Bedarf deren Daten. Frühere Cache-Einträge können bleiben, sind aber nicht mehr die aktive Liste. Bei einer ordnerbeschränkten Rolle kann die Ansicht im benannten Stammordner statt in der obersten Workspace-Ebene starten. Der Wechsel verschiebt keine Dateien, ändert keine Mitgliedschaft und keine mobilen Sicherungsziele.

## Erwartetes Ergebnis

Nach dem zweisekündigen Übergang gehören Kopfzeile und Dateiliste zum gewählten Workspace. Bestehende Dateien bleiben an ihrem Platz. Weiteres Durchsuchen und Suchen nutzt den neuen aktiven Workspace gemäß Rollen- und Stammordnergrenzen.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobiles Konto wechseln](/account/mobile-switch-account)
