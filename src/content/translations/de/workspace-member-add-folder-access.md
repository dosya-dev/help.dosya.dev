---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "de",
  "revision": 1,
  "title": "Ordnerzugriff eines Workspace-Mitglieds begrenzen",
  "summary": "Begrenzen Sie ein anderes Mitglied auf einen aktiven Ordner. Prüfen Sie den Umfang auf allen Oberflächen nach dem Abgleich verteilter Caches.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts und packages/test-harness/tests/roles-enforcement.int.test.ts geprüft. Keine Produktionsmitgliedschaft geändert.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "Workspace-Mitgliedsordnerzugriff begrenzen",
    "Workspace-Mitgliedschaftsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Ordnerbeschränkung** begrenzt ein Mitglied in Web-App, Desktop-Synchronisierung, WebDAV und S3 auf den Ordner samt Unterelementen. Die Rollenberechtigungen bestimmen weiterhin mögliche Aktionen darin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Ordnerzugriff: zulässiges Mitglied, aktiven Stammordner und Bestätigung prüfen, dann innerhalb und außerhalb des Unterbaums testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Begrenzen Sie das Mitglied ohne Inhaberschaft auf einen aktiven Ordner. Warten Sie den Cache-Abgleich ab und testen Sie innen und außen auf allen genutzten Oberflächen. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die verwaltende Person braucht **Team aufrufen**, **Teammitglieder ansehen** und **Rollen verwalten**.
- Weder Workspace-Inhaber noch handelndes Konto sind als Ziel erlaubt.
- Wählen Sie einen aktiven Ordner im selben Workspace. Späteres Verschieben oder Löschen kann erreichbare Inhalte verändern.

## Schritte

1. Öffnen Sie **Team**. Suchen Sie das Mitglied anhand der E-Mail-Adresse. Prüfen Sie Rolle und Status **Gesamter Workspace**.
2. Wählen Sie in dessen Zeile die Ordnerschaltfläche mit Tooltip **Ordnerzugriff festlegen**.
3. Wählen Sie in **Ordnerzugriff** die Aktion **Ordner auswählen…**. Suchen Sie im aktiven Workspace den gewünschten aktiven Ordner.
4. Lesen Sie **Auswirkungen für dieses Mitglied**. Wählen Sie **Speichern** und warten Sie auf **Ordnerzugriff aktualisiert**.
5. Das Mitglied lädt neu. Verteilte Mitgliedschafts-Caches können den alten Stamm noch etwa 60 Sekunden liefern.
6. Öffnen Sie in dessen Sitzung ein Element innen und versuchen Sie ein bekanntes Element außen. Testen Sie jede genutzte Oberfläche.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Referenz zum Ordnerzugriff: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Ordnerzugriff: dosya-Workspace-Teamansicht mit Mitgliedern, Rollen und Einladungsstatus. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Umfang und Wiederherstellung

Fehlende oder fremde Ordner lehnt der Server mit **Folder not found in this workspace** ab. Ebenso gelten **The workspace owner cannot be confined to a folder** und **You cannot limit your own folder access**.

Übersicht, Suche, Freigaben, Dateien, WebDAV, S3 und Desktop-Synchronisierung zeigen nur den erlaubten Umfang. Workspace-Einstellungen, Team und volles Aktivitätsprotokoll sind gesperrt. **Zurücksetzen** und Speichern stellen den Workspace-weiten Umfang wieder her. Das Mitglied kann die eigene Beschränkung nicht von innen aufheben.

## Erwartetes Ergebnis

Die Teamzeile nennt den Ordner. Innen gelten die Rollenberechtigungen. Bekannte Ressourcen außerhalb fehlen oder werden auf jeder genutzten Oberfläche abgelehnt.

## Fehlerbehebung

**Update nicht möglich.** Laden Sie Team neu. Der Ordner muss noch bestehen und außerhalb des Papierkorbs liegen.

**Ein äußeres Element bleibt sichtbar.** Warten Sie etwa eine Minute, laden Sie neu oder verbinden Sie diesen Client erneut und wiederholen Sie den genauen Test.

**Das Mitglied verliert mehr Zugriff als erwartet.** Prüfen Sie Stammordner und Rolle. Die Ordnerbeschränkung gewährt keine fehlenden Datei-, Seiten- oder Protokollberechtigungen.

## Weitere Anleitungen

- [Teammitglied einladen](/workspaces/invite-team)
- [Mitglied entfernen](/workspaces/member-removal)
