---
{
  "articleId": "hc-api-key-protocols",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel auf bestimmte Protokolle begrenzen",
  "summary": "Begrenzen Sie einen API-Schlüssel auf REST, WebDAV, SFTP oder S3. Testen Sie erlaubte und gesperrte Zugänge und vermeiden Sie Kombinationen, die der Server nicht durchsetzen kann.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/sftp.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "API-Schlüssel Protokollbeschränkung",
    "WebDAV-API-Schlüssel",
    "S3-API-Schlüssel",
    "SFTP-API-Schlüssel",
    "REST-API-Schlüssel",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
Protokollregeln bestimmen, welche Netzwerkzugänge ein Geheimnis annehmen. Daneben gelten Berechtigung, Workspace-Bereich, Rollenprüfung, Herkunftsregeln und Nutzungslimits.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Vier Schritte: nötige Protokollzugänge wählen, separate S3-Zugangsdaten und Rollenrechte vorbereiten, einen erlaubten Zugang testen und die Ablehnung eines ausgeschlossenen über JSON, DAV, S3 oder Client prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: nötige Protokollzugänge wählen, separate S3-Zugangsdaten und Rollenrechte vorbereiten, einen erlaubten Zugang testen und die Ablehnung eines ausgeschlossenen über JSON, DAV, S3 oder Client prüfen. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verfügbare Protokolle

Wählen Sie unter **Einschränkungen und Gültigkeit** → **Worauf darf er zugreifen?** entweder **Alle Protokolle** oder **Nur ausgewählte**. Verfügbar sind **WebDAV**, **SFTP**, **S3-Gateway** und **REST API**.

Markieren Sie bei Einzelwahl mindestens ein Protokoll. Bei leerer Auswahl sendet das Erstellungsmodell keine Einschränkung. Der Server speichert dann uneingeschränkten Zugriff auf alle Protokolle.

## Schritte

1. Bestimmen Sie den tatsächlichen Clientzugang. Leiten Sie ihn nicht nur vom Produktnamen ab.
2. Öffnen Sie **API-Schlüssel erstellen**. Wählen Sie die engste passende Berechtigung und **Einschränkungen und Gültigkeit**.
3. Wählen Sie **Nur ausgewählte** und markieren Sie jedes nötige Protokoll. Lassen Sie fremde Zugänge aus.
4. Prüfen Sie den Workspace-Bereich. Kombinieren Sie keinen Ordneranker mit REST oder SFTP. Gebundene Zugangsdaten funktionieren nur über WebDAV und S3, auch bei anderen gesetzten Kästchen.
5. Erstellen und speichern Sie den API-Schlüssel. Für S3 wählen Sie separat unter **S3-Zugangsdaten** den Wert **Aktivieren**. Kopieren Sie die einmalige Zugriffsschlüssel-ID und das Geheimnis samt Endpunkt und Region.
6. Senden Sie eine harmlose Anfrage über einen gewählten Zugang. Testen Sie danach einen ausgeschlossenen und erwarten Sie dessen Ablehnung statt Erfolg.

## Kombinationsregeln

Die Protokollwahl erteilt weder Lesen noch Schreiben. **Nur lesbar** darf über ein erlaubtes Protokoll nichts ändern. **Nur Upload** erhält keine Listenrechte. Die Rolle braucht für die jeweiligen Zugänge `access_webdav`, `access_sftp` oder `access_s3`. REST-Routen prüfen eigene Rollenrechte.

Ordneranker gelten nur für WebDAV und S3. REST oder SFTP zusätzlich zu wählen macht die Kombination nicht nutzbar. S3 meldet sich nie mit `dos_…` an, sondern mit separat aktivierter Zugriffsschlüssel-ID und geheimem Zugriffsschlüssel. **Erlaubte IP-Bereiche** schließen SFTP aus, da dessen Server sich im Auftrag der Person verbindet. Die Ablehnung erklärt die nicht prüfbare Quelladresse und verweist auf ein anderes Protokoll oder Entfernen der IP-Regel.

Ablehnungen folgen dem Protokoll: REST liefert etwa JSON `This API key is not permitted to use the api surface`, WebDAV DAV-XML mit Meldung, S3 XML `AccessDenied`. SFTP zeigt Anmelde- oder Aktionsfehler im Client statt REST-JSON.

Geänderte Protokollrechte erfordern Ersatz, da gespeicherte Zugangsdaten unveränderlich sind. Prüfen Sie den neuen Zugang vor endgültigem Widerruf der alten Zeile.

## Erwartetes Ergebnis

Jedes vom Client benötigte gewählte Protokoll authentifiziert erfolgreich. Ein ausgeschlossener Zugang liefert seine 403-Antwort oder einen Clientfehler. Keine Auswahl erweitert die Aktionsberechtigung.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-API-Schlüsseleinschränkungen mit auswählbaren Protokollen und Zugriffsbereich." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Die Protokollauswahl begrenzt die Folgen versehentlicher Wiederverwendung. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [WebDAV verbinden](/integrations/webdav)
- [rclone nutzen](/integrations/rclone)
