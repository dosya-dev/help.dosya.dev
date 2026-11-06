---
{
  "articleId": "hc-api-key-full-access",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel mit Vollzugriff sicher erstellen",
  "summary": "Erstellen Sie einen API-Schlüssel mit Vollzugriff. Begrenzen Sie Bereich, Protokolle, Herkunft, Nutzung und Gültigkeit. Testen Sie die Änderung und die Wirksamkeit einer gesetzten Grenze.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/middleware.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Schlüssel Vollzugriff",
    "API-Schlüsselaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Vollzugriff** erlaubt jede Aktionsklasse, die die Zugangsdaten sonst erreichen dürfen. Die aktuelle Mitgliedsrolle und alle gesetzten Schutzregeln gelten weiterhin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Vier Schritte: Vollzugriff wählen, für SFTP keine IP-Regel setzen und separate S3-Zugangsdaten aktivieren, benötigte Aktionen testen und eine gesetzte Grenze belegen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Vollzugriff wählen, für SFTP keine IP-Regel setzen und separate S3-Zugangsdaten aktivieren, benötigte Aktionen testen und eine gesetzte Grenze belegen. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Prüfen, ob Vollzugriff nötig ist

Die Oberfläche beschreibt dies als **Alles, was Ihr Konto kann: lesen, hochladen, verschieben und löschen.** Wählen Sie es für nötige Verwaltungsänderungen wie Umbenennen, Verschieben, Freigeben oder Löschen. Ein Lese-/Berichtsclient oder reiner Annahmejob sollte engere Berechtigungen nutzen.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel** und **API-Schlüssel erstellen**. Geben Sie unter **Verwendungszweck** einen passenden Namen ein.
2. Wählen Sie unter **Mögliche Aktionen** den Wert **Vollzugriff**. Lesen Sie **weitreichendste Berechtigungen**, bevor Sie fortfahren.
3. Öffnen Sie **Einschränkungen und Gültigkeit**. Erlauben Sie nur benötigte Protokolle. Binden Sie einen Workspace, falls kontoweiter Zugriff unnötig ist.
4. Setzen Sie passende IP-Bereiche, aktive Zeiten, Nutzungslimits und 30 oder 90 Tage Gültigkeit. Setzen Sie für SFTP keinen IP-Bereich.
5. Wählen Sie **Schlüssel erstellen** und speichern Sie den einmaligen Wert `dos_…`. Für S3 wählen Sie in der aufgeklappten Zeile unter **S3-Zugangsdaten** den Wert **Aktivieren**. Sichern Sie separate Zugriffsschlüssel-ID, einmaliges Geheimnis, Endpunkt und Region vor dem Test.
6. Überschreiten Sie eine harmlose gesetzte Grenze, etwa ein ausgeschlossenes Protokoll oder einen anderen Workspace. Verlangen Sie Ablehnung, bevor Sie Produktionsdaten zulassen.

## Wirksame Berechtigung

Vollzugriff setzt keine dieser Grenzen außer Kraft: Mitgliedsrolle und Workspace-Richtlinie, Workspace- oder Ordnerbindung, verborgene und gesperrte Daten, Protokollwahl, IP-/Zeitregeln, Nutzungslimits, Tarifobergrenzen und Sicherungssperren. Jede anwendbare Regel schränkt die Anfrage weiter ein.

Ordneranker gelten nur für WebDAV und S3. Nutzen Sie für REST-Verwaltung eine Workspace-Bindung ohne Ordneranker. Mit IP-Regel funktioniert SFTP nicht: Der Proxy kann die Quelladresse der Person nicht prüfen. API-Schlüssel sind nach Erstellung unveränderlich. **Einstellungen duplizieren** erzeugt ein neues Geheimnis für geänderte Einschränkungen.

`dos_…` erscheint nur im Dialog **Neuer Schlüssel:**. Ein S3-Geheimnis erscheint nur beim Aktivieren. Widerruf löscht die Zeile endgültig und plant die Leerung der REST-/S3-Caches. Gespeicherte Authentifizierung kann bis zu fünf Minuten bleiben. Stoppen Sie den Client und prüfen Sie die Ablehnung aller alten Zugangsdaten, bevor Sie den Entzug als abgeschlossen ansehen.

## Erwartetes Ergebnis

Die Zugangsdaten ermöglichen die benötigte Verwaltungsänderung und Leseaktion des Clients. Der bewusst ausgeschlossene Workspace, das Protokoll, die Herkunft oder das Zeitfenster bleiben unzugänglich.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu API-Schlüsseln mit Vollzugriff: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu API-Schlüsseln mit Vollzugriff: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
