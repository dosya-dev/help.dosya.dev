---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "de",
  "revision": 1,
  "title": "Einen WebDAV-Workspace-Endpunkt korrigieren",
  "summary": "Ersetzen Sie eine falsche WebDAV-URL durch dosyas benannten Workspace-Endpunkt. Prüfen Sie seine ID und vermeiden Sie mehrdeutige Mounts mit Anzeigenamen.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts und apps/web/src/lib/integrations.test.ts quellengeprüft. Kein Produktions-Mount geändert. Gezielte Quellprüfung am 2026-10-23: interpretPath in apps/api/src/lib/webdav/views.ts und apps/api/src/lib/webdav/methods/propfind.ts geprüft. Ein gebundener Mount zeigt direkt den erlaubten Ordner, ohne virtuelle Sammlung All. Prüfung bekannter Elemente für beide Stammtypen präzisiert. Ursprüngliches Gesamtprüfdatum beibehalten. Kein Produktions-Mount.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV-Workspace-Endpunkt korrigieren",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
Die bevorzugte dosya-WebDAV-Adresse ist `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`. Die ID `ws_…` wählt den Workspace. Das letzte Label ist nur Anzeigetext für den Volume-Namen in Finder und Explorer. Eine Umbenennung des Workspaces oder eine Änderung dieses Labels leitet den Mount nicht zu einem anderen Workspace um.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="Vier Schritte: benannte WebDAV-URL kopieren, Workspace-ID prüfen, gespeicherten Endpunkt ersetzen und echten oder gebundenen Stamm prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: benannte WebDAV-URL kopieren, Workspace-ID prüfen, gespeicherten Endpunkt ersetzen und echten oder gebundenen Stamm prüfen. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ältere URLs können Workspace-ID, exakten Namen oder Slug als ersten Teil nutzen. Gleiche Namen zweier erreichbarer Workspaces sind mehrdeutig. dosya antwortet dann mit 409 und benannten ID-basierten Alternativen. Kopieren der URL im aktiven Workspace vermeidet diese Kollision.

## Schritte

1. Wechseln Sie in der Web-App zum gewünschten Workspace und öffnen Sie **Integrationen → WebDAV**. Kopieren Sie die ganze URL unter **Endpunkt und Zugangsdaten**: einschließlich `https://`, `/webdav/mount/`, ID `ws_…`, Label und abschließendem Schrägstrich.
2. Vergleichen Sie den Teil `ws_…` mit dem gewünschten Workspace. Das Label kann veraltet oder angepasst sein. Nutzen Sie es nicht als Zugriffsgrenze und ersetzen Sie die ID nicht durch einen Anzeigenamen.
3. Beenden Sie offene Schreibzugriffe und trennen Sie den alten Mount. Bearbeiten oder erneuern Sie sein Verbindungsprofil mit der kopierten URL. Halten Sie Inhaber-E-Mail und API-Schlüssel getrennt vom Endpunkt.
4. Prüfen Sie, dass der API-Schlüssel WebDAV einschließt und ungebunden oder an denselben Workspace gebunden ist. Eine abweichende Bindung ergibt **This API key is pinned to a different workspace**.
5. Verbinden Sie neu und prüfen Sie den Stamm. Ungebundene Mounts zeigen **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Ein ordnergebundener API-Schlüssel öffnet direkt diesen Ordner, ohne den Namensraum virtueller Ansichten.
6. Öffnen Sie bei einem ungebundenen Mount **All** und bei einem ordnergebundenen Mount den erlaubten Stamm direkt. Suchen Sie ein bekanntes Element und vergleichen Sie es mit dosya **Dateien** im selben Workspace. Entfernen Sie den alten Mount erst, nachdem Sie das richtige Volume erfolgreich geprüft haben.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht mit benanntem Verbindungsmuster `/webdav/mount/[workspace_id]/[name]/`." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht mit benanntem Verbindungsmuster `/webdav/mount/[workspace_id]/[name]/`. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Fehlertexte grenzen Endpunktfehler ein. **Workspace ID is required** bedeutet, dass die URL vor einem gültigen Mount-Teil endet. **A labelled mount needs a name segment** meldet ein fehlendes Label. **Unknown workspace** bedeutet eine nicht aufgelöste ID, einen Namen oder Slug. **Multiple of your workspaces are named…** liefert nutzbare ID-basierte URLs. 403 nach richtiger Auflösung betrifft Mitgliedschaft, API-Schlüsselbindung, Ordneranker, Rolle oder Bedingungen statt URL-Syntax.

Ein geänderter Endpunkt erstellt oder ändert nur den Client-Mount. Er verschiebt keine Dateien, benennt keinen Workspace um und ändert keine gespeicherten Daten.

## Erwartetes Ergebnis

Die gespeicherte Verbindung nutzt die benannte URL für die gewünschte ID `ws_…`. Sie öffnet passenden Workspace oder gebundenen Ordner und zeigt ein bekanntes Element daraus. Alte Mounts zum falschen Stamm sind ohne Cloud-Inhaltsänderung getrennt.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [WebDAV-Sperr- und Berechtigungsfehler beheben](/integrations/webdav-lock-permission-errors)
