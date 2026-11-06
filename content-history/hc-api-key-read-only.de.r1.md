---
{
  "articleId": "hc-api-key-read-only",
  "locale": "de",
  "revision": 1,
  "title": "Einen nur lesenden dosya-API-Schlüssel erstellen",
  "summary": "Erstellen Sie einen nur lesenden API-Schlüssel für Listen und Downloads. Begrenzen Sie den Zugriff und prüfen Sie, dass die Berechtigung das Erstellen eines Ordners verweigert.",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Schlüssel nur lesen",
    "API-Schlüsselaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
Die Berechtigung **Nur lesbar** erlaubt das Auflisten und Herunterladen, aber keine Uploads oder Änderungen an gespeicherten Daten. Verwenden Sie sie für Berichte, lesende Sicherungen oder Bestandsabfragen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="Vier Schritte: Nur lesbar wählen, den REST-API-Schlüssel auf einen Workspace begrenzen, GET files erfolgreich ausführen und bei POST folders die Berechtigungsablehnung 403 erhalten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Nur lesbar wählen, den REST-API-Schlüssel auf einen Workspace begrenzen, GET files erfolgreich ausführen und bei POST folders die Berechtigungsablehnung 403 erhalten. <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Passenden Zugriffsbereich einrichten

Die Berechtigungskarte sagt **Auflisten und herunterladen. Hochladen, Verschieben und Löschen sind nicht möglich.** Wählen Sie für REST **REST API** und binden Sie bei Bedarf einen Workspace. Setzen Sie keinen Ordneranker: Solche Zugangsdaten funktionieren nur über WebDAV oder S3.

Die aktuelle Rolle braucht weiterhin `access_files`. Verborgene oder gesperrte Ressourcen unterliegen ihren normalen Zugriffsschranken.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel** und **API-Schlüssel erstellen**. Benennen Sie den Berichts- oder Downloadclient eindeutig.
2. Wählen Sie unter **Mögliche Aktionen** den Wert **Nur lesbar**, dann **Einschränkungen und Gültigkeit**.
3. Erlauben Sie **REST API**. Binden Sie möglichst den gewünschten Workspace und setzen Sie passende Herkunfts-, Nutzungs- oder Gültigkeitsregeln.
4. Wählen Sie **Schlüssel erstellen**. Kopieren Sie das Geheimnis einmal und speichern Sie es im Zugangsdatenmechanismus des Clients.
5. Prüfen Sie die erlaubte Seite mit `GET /api/files?workspace_id=wks_…`. Die Antwort muss die erwartete Liste enthalten.
6. Prüfen Sie die verbotene Seite mit einem entbehrlichen `POST /api/folders`. Verlangen Sie eine Berechtigungsablehnung 403 und prüfen Sie, dass kein Ordner entstand.

## Berechtigungsgrenze

REST stuft GET, HEAD und OPTIONS als Lesen ein. Dokumentierte POST-Routen für Sammeldownloads zählen als Lesen, weil sie bestehende Bytes liefern. Uploadendpunkte und `POST /api/folders` erfordern Schreiben. Umbenennen, Verschieben, Freigeben und Löschen brauchen im Allgemeinen Vollzugriff.

Die verweigerte Ordneranfrage meldet `This credential's scope is 'read' and cannot perform POST /api/folders`. Andere 403 können vom Protokoll, einer Bindung, Rolle oder Sperre kommen. Prüfen Sie diese getrennt.

Widerrufen löscht die Zeile endgültig und plant die Cache-Invalidierung für REST und S3. Gespeicherte Authentifizierung kann noch bis zu fünf Minuten gelten. Stoppen Sie den Client und prüfen Sie die Ablehnung des alten Geheimnisses, bevor Sie Zugriff als beendet ansehen. Behalten Sie Produktionszugangsdaten erst nach erfolgreichem Listen-/Downloadtest und verweigerter Änderung.

## Erwartetes Ergebnis

Die Zugangsdaten liefern erlaubte Metadaten oder Downloads. Der harmlose Erstellungstest wird vor Datenänderungen abgelehnt. Die Workspace-Grenze bleibt bestehen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu nur lesenden API-Schlüsseln: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu nur lesenden API-Schlüsseln: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
