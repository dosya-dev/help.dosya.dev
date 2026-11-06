---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "de",
  "revision": 1,
  "title": "Eine veraltete WebDAV-Ordnerliste erneuern",
  "summary": "Erneuern Sie WebDAV-Ordnerlisten nach Änderungen anderer Clients. Beachten Sie 60 Sekunden Servercache und erkennen Sie gekürzte große Listen.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/pages/webdav/[...path].ts quellengeprüft. Keinen Produktionsordnercache gemessen.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "Veraltete WebDAV-Ordnerliste erneuern",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
dosya verwirft WebDAV-Ordnercaches nach unterstützten Änderungen. Falls das ausbleibt, begrenzt eine serverseitige Frist von 60 Sekunden veraltete Listen direkter Kinder. Desktop-Clients können länger selbst zwischenspeichern. Aktualisieren Sie daher den genauen Ordner und vergleichen Sie ihn vor erneutem Mounten mit dosyas Dateiansicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Vier Schritte: Element in dosyas Dateiansicht prüfen, passenden Ordner unter All öffnen, 60 Sekunden warten und PROPFIND-Kürzung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Element in dosyas Dateiansicht prüfen, passenden Ordner unter All öffnen, 60 Sekunden warten und PROPFIND-Kürzung prüfen. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein Cache-Treffer kann einen alten Kindeintrag bis zum Gültigkeitsende behalten. Fehlende Elemente bedeuten aber nicht immer Berechtigungsfehler. Verborgener Inhalt bleibt ohne Zugriff bewusst unsichtbar. Flache virtuelle Ansichten können sich unabhängig vom echten Dateispeicherort unter **All** ändern.

## Schritte

1. Prüfen Sie unter dosya **Dateien** den aktuellen Workspace, den echten Ordner, den genauen Namen und ob das Element erstellt, umbenannt, verschoben, ersetzt, gelöscht oder wiederhergestellt wurde. Nutzen Sie diese Browseransicht als maßgebliche Referenz.
2. Öffnen Sie im WebDAV-Client den passenden Ordner unter **All** oder im gebundenen Stamm. Vergleichen Sie keinen echten Ordner mit **Documents**, **Images**, **Shared** oder einer anderen flachen Ansicht.
3. Aktualisieren oder laden Sie diesen Ordner im Client neu. Verlassen Sie ihn und öffnen Sie ihn erneut. Ein erfolgreiches WebDAV-Schreiben verwirft Quell- und Ziellisten normalerweise sofort.
4. Bleibt die alte Liste bestehen, warten Sie mindestens 60 Sekunden und aktualisieren Sie erneut. dosyas serverseitiger Lesecache nutzt diese feste Gültigkeitsdauer bei höchstens 1.000 direkten Kindern. Größere Ordner werden frisch gelesen.
5. Trennen und mounten Sie erst nach dem zweiten Neuladen und ohne aktive Schreibzugriffe neu. Öffnen Sie denselben Pfad und vergleichen Sie Namen und Größe mit dem Browser.
6. Fehlen weiterhin Einträge, testen Sie einen bekannten Pfad direkt und erfassen Sie die PROPFIND-Antwort. Depth:1 begrenzt auf 25.000 sichtbare Elemente und meldet `X-Dosya-Truncated: returned/total`. Ein Neuladen zeigt keine Einträge jenseits dieser Grenze.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Seite mit benannter Verbindungs-URL und dem hier aktualisierten Schritt Browse." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Seite mit benannter Verbindungs-URL und dem hier aktualisierten Schritt Browse. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Resource not found** kann einen fehlenden oder verborgenen Pfad meinen. Ein ordnergebundener API-Schlüssel zeigt nur seinen Teilbaum. Wird der Anker gelöscht, verweigert der Mount Zugriff. Wechseln Sie nicht zum Sichtbarmachen auf breitere Zugangsdaten, sofern Rolle und Aufgabe diesen Umfang nicht wirklich brauchen.

Aktualisieren und erneutes Mounten sind Leseaktionen, solange keine Datei geöffnet ist. Sie nehmen kein Umbenennen zurück, stellen nichts Gelöschtes wieder her und erzeugen keinen fehlenden Upload neu.

## Erwartetes Ergebnis

Nach dem Aktualisieren, dem Verstreichen der 60-Sekunden-Frist oder einem sauberen Neu-Mount entspricht der gemountete Ordner der geprüften dosya-Dateiansicht. Andernfalls belegen die Daten einen verborgenen oder gebundenen Pfad, den falschen Workspace, eine fehlende Ressource oder eine Kürzung auf 25.000 Elemente statt einer unbegrenzten Cache-Annahme.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [WebDAV-Sperr- und Berechtigungsfehler beheben](/integrations/webdav-lock-permission-errors)
