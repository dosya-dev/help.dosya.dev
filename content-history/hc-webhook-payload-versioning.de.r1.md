---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "de",
  "revision": 1,
  "title": "Versionen von Webhook-Nutzdaten behandeln",
  "summary": "Prüfen Sie das äußere Webhook-Objekt ohne Schemaversion nach Ereignistyp. Unterscheiden Sie Dateiversion und Schemaversion und tolerieren Sie zusätzliche Felder sicher.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts; apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts; apps/api/src/pages/api/share/[token].ts; apps/api/src/pages/api/share/[token]/download.ts; apps/api/src/pages/api/share/[token]/download-all.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/pages/api/folders/[id]/index.ts; apps/api/src/lib/s3/operations/delete-object.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Nutzdatenversionen",
    "Entwicklerbetrieb",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
Das äußere dosya-Webhook-Objekt enthält derzeit keine Schemaversion. Seine feste Form ist `id`, `type`, `created`, `workspace_id` und `data`. `data.version` beim Upload ist die Dateiversion, keine Nutzdaten-Schemaversion.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Vier Schritte: äußeres Objekt ohne Schemaversion prüfen, nach Ereignistyp unterscheiden, Dateiversion von Schemaversion trennen und zusätzliche Felder annehmen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: äußeres Objekt ohne Schemaversion prüfen, nach Ereignistyp unterscheiden, Dateiversion von Schemaversion trennen und zusätzliche Felder annehmen. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die Signatur der Originalbytes und parsen Sie JSON. Verlangen Sie außen `id` als Zeichenfolge, unterstütztes `type`, numerisches `created`, `workspace_id` als Zeichenfolge und `data` als Objekt.
2. Akzeptieren Sie nur `file.uploaded`, `file.deleted` und `share.accessed`. Speichern Sie ungültige oder nicht unterstützte Eingaben zuverlässig getrennt, statt das Schema zu erraten. Ordnen Sie die Ereignis-ID nur bei gültiger äußerer `id` zu, andernfalls eine vom Empfänger erzeugte Trace-ID.
3. Prüfen Sie für `file.uploaded` die Felder `file_id`, `name`, Bytezahl `size`, `folder_id` (gegebenenfalls null), ganzzahliges `version` und boolesches `is_new_version`. Die Version ordnet nur Fassungen der benannten Datei.
4. Prüfen Sie für `file.deleted` die Felder `file_id`, `name` und boolesches `permanent`. Das Verschieben in den Papierkorb sendet `false`. Endgültiges Leeren einer Datei oder eines Ordners sendet `true` je gelöschter Datei.
5. Verlangen Sie für `share.accessed` die Felder `share_id`, vertrauliches `token`, `accessed_at` und `access_type` mit `view`, `download` oder `download_all`. Beim Bündel-`view` können `file_id` und `folder_id` beide `null` sein. Prüfen Sie die für diese Zugriffsart zulässigen Kennungen. Verlangen Sie nicht pauschal eine. Protokollieren Sie das Token nicht.
6. Ignorieren Sie unnötige Zusatzfelder. Testen Sie ein zusätzliches und ein fehlendes Pflichtfeld. Das zusätzliche Beispiel muss verarbeitet werden. Ungültige Eingabe muss sichtbar getrennt gespeichert werden, ohne teilweise Folgeaktion.

Derzeit gibt es keine Schemaversion zur Zuordnung. Wer `payload.version` verlangt, lehnt jedes gültige dosya-Ereignis ab. Unterscheiden Sie nach `type` und kapseln Sie die typbezogene Prüfung, um einen künftigen Vertrag bewusst ergänzen zu können.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu Webhook-Nutzdatenversionen: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Webhook-Nutzdatenversionen: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Aktuelle Nutzdaten bestehen die typbezogene Prüfung. Zusatzfelder stören nicht. `data.version` bleibt die Dateiversionsnummer. Ungültige Ereignisse werden sichtbar abgelehnt, ohne Freigabetoken offenzulegen oder Arbeit teilweise auszuführen.

**Alle Nutzdaten melden eine unbekannte Version.** Entfernen Sie die Vorgabe einer äußeren Schemaversion. Die aktuelle Implementierung sendet kein solches Feld.

**Ein neues Feld wird abgelehnt.** Ersetzen Sie strikte Objektgleichheit durch Pflichtfeldprüfung. Behalten Sie Typprüfungen für genutzte Felder bei.

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [Webhook-Zustellungen prüfen](/developers/webhook-deliveries)
