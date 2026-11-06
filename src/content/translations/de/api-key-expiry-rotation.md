---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel vor Ende seiner Gültigkeit ersetzen",
  "summary": "Ersetzen Sie einen bald ungültigen API-Schlüssel ohne Unterbrechung. Übernehmen Sie Einstellungen, setzen Sie fehlende Limits und Gültigkeit erneut und testen Sie den Ersatz vor dem Widerruf.",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-limits.unit.test.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API-Schlüssel Gültigkeit Rotation",
    "Entwicklerbetrieb",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
Rotation braucht eine Überschneidung: Erstellen und prüfen Sie den Ersatz, solange der alte API-Schlüssel noch funktioniert. Widerrufen Sie ihn erst nach Umstellung aller Clients.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="Vier Schritte: verfügbare API-Schlüsseleinstellungen duplizieren, Limits und Gültigkeit erneut setzen, Ersatzgeheimnis einrichten und nach bis zu fünf Minuten die Ablehnung des alten API-Schlüssels prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: verfügbare API-Schlüsseleinstellungen duplizieren, Limits und Gültigkeit erneut setzen, Ersatzgeheimnis einrichten und nach bis zu fünf Minuten die Ablehnung des alten API-Schlüssels prüfen. <a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor der Rotation

Öffnen Sie **Profil → API-Schlüssel** unter `/profile/api` und klappen Sie die bald ungültige Zeile auf. Zukünftige Daten erscheinen als **Gültigkeit: _date_**. Die Oberfläche hebt API-Schlüssel hervor, die binnen 30 Tagen ablaufen. Ungültige Einträge zählen weiter zur Free-Grenze 3 und zur Gesamtgrenze 20.

API-Schlüssel sind nicht bearbeitbar. **Einstellungen duplizieren** öffnet einen Ersatzentwurf. Er beginnt mit **Läuft nie ab** und leeren Nutzungslimits, da der Listenendpunkt sie nicht liefert. S3-Geheimnisse werden nicht kopiert.

## Schritte

1. Erfassen Sie jeden Client des alten API-Schlüssels: Protokoll, Workspace, Ordnerbereich, IP- oder Zeitregel und außerhalb von dosya notierte Nutzungslimits.
2. Wählen Sie **Einstellungen duplizieren** und einen Namen für den Ersatz. Prüfen Sie **Einschränkungen und Gültigkeit**, statt vollständige Übernahme anzunehmen.
3. Tragen Sie Anfragen pro Minute, Download pro Tag, maximale Dateigröße und Parallelität erneut ein. Wählen Sie bewusst **30 Tage gültig**, **90 Tage gültig** oder **Läuft nie ab**.
4. Wählen Sie **Schlüssel erstellen** und kopieren Sie `dos_…` aus dem einmaligen Dialog **Neuer Schlüssel:**. Erstellen Sie bei S3-Nutzung eigene neue S3-Zugangsdaten.
5. Stellen Sie die Clients einzeln um. Belegen Sie mit einer echten erlaubten Anfrage den erwarteten Zugriffsbereich, bevor Sie das alte Geheimnis entfernen.
6. Wählen Sie an der alten Zeile **Widerrufen**. Lesen und bestätigen Sie den endgültigen Entzug. Prüfen Sie, dass der alte Wert abgelehnt wird und der Ersatz funktioniert.

## Zeitpunkt und Wiederherstellung

Beim Laden prüft die Authentifizierung die Gültigkeit. Ihr Cache gilt 300 Sekunden. Behandeln Sie das angezeigte Datum als Ende und ersetzen Sie frühzeitig; verlassen Sie sich nicht auf verlängerten Zugriff aus dem Cache. Widerruf löscht die Zeile endgültig und plant die Leerung des REST-/S3-Caches. Stoppen Sie den alten Client, rechnen Sie mit bis zu fünf Minuten Cachegültigkeit und prüfen Sie die Ablehnung, bevor das Geheimnis überall als unbrauchbar gilt.

Bei 3 Free-API-Schlüsseln schaffen Löschen ungenutzter Einträge oder ein Upgrade Platz. Jeder Tarif hat aber die Obergrenze 20. Dort müssen nachweislich ungenutzte Zugangsdaten gelöscht werden; ein Upgrade erhöht diese Grenze nicht. Widerrufen Sie aktive Zugangsdaten nicht nur für Platz, bevor ein sicherer Ersatzweg besteht.

## Erwartetes Ergebnis

Die Integration nutzt das neue Geheimnis mit wieder gesetzten Einschränkungen. Der alte API-Schlüssel wird nicht mehr aktiv genutzt und nach endgültigem Widerruf mit einem Authentifizierungsfehler abgelehnt.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu der Rotation eines API-Schlüssels: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu der Rotation eines API-Schlüssels: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [Webhook-Zustellungen prüfen](/developers/webhook-deliveries)
