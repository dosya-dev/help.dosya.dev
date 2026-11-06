---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "de",
  "revision": 1,
  "title": "Webhook-Diagnosen ohne Geheimnisse protokollieren",
  "summary": "Erfassen Sie Ereignis, Zustellung, Typ, Zeit und Status eines Webhooks. Lassen Sie Signaturmaterial, private Nutzdaten und Empfängergeheimnisse aus.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/sign.ts; apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/share/[token].ts; apps/api/src/pages/api/share/[token]/download.ts; apps/api/src/pages/api/share/[token]/download-all.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Diagnosen sicher protokollieren",
    "Webhook-Empfänger zuverlässig betreiben",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Webhook-Diagnosen sollen einen Versuch erklären, ohne Zugangsdaten oder private Daten zu kopieren. Das gilt besonders für `share.accessed`, dessen aktuelle Nutzdaten das gültige Freigabetoken enthalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Vier Schritte: unkritische Webhook-Kennungen wählen, Nutzdaten und Signaturen schwärzen, bereinigt antworten und die Zustellung in dosya verfolgen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: unkritische Webhook-Kennungen wählen, Nutzdaten und Signaturen schwärzen, bereinigt antworten und die Zustellung in dosya verfolgen. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Erstellen Sie nach der Signaturprüfung einen strukturierten Protokolleintrag mit `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, Empfängerzeit, Prüfergebnis und interner Zuordnungs- oder Warteschlangen-ID.
2. Lassen Sie Endpunkt-Signaturschlüssel, rohen `X-Dosya-Signature`, Anmeldedaten und ganze Anfrageinhalte weg. Upload- und Löschdaten enthalten Datei-IDs und Namen. Freigabezugriff enthält `share_id` und zugangsgewährendes `token`.
3. Werden Nutzdaten zur Diagnose gebraucht, erlauben Sie je Ereignistyp nur ausdrücklich freigegebene nicht geheime Felder. Schwärzen Sie Werte vor Protokollierung. Verlassen Sie sich nicht auf allgemeine JSON-Serialisierung, die künftige Felder automatisch protokollieren könnte.
4. Senden Sie nach zuverlässiger Annahme leeres oder bereinigtes 2xx. dosya speichert die ersten 500 Antwortzeichen. Antworten können daher unter **Letzte Zustellungen** Daten offenlegen, auch bei bereinigtem App-Protokoll.
5. Protokollieren Sie bei Fehlern die lokale Ausnahmeklasse und interne Trace-ID statt der Nutzdaten. dosya erfasst getrennt HTTP-Status, gekürzten Antwortausschnitt oder Transportfehler ohne Antwort.
6. Öffnen Sie **Integrationen → Webhooks → Zustellungen**. Ordnen Sie einen kontrollierten Test nach Typ, Anlagezeit, Status, Versuchen und nächster Wiederholung zu. Weder Empfängerprotokoll noch dosyas Antwort-Tooltip darf Geheimnisse zeigen.

Jede ausgehende Anfrage trägt auch `Content-Type: application/json` und `User-Agent: dosya-webhooks/1`. Diese Transportangaben sind hilfreich, authentifizieren aber keine Zustellung.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu sicheren Webhook-Protokollen: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu sicheren Webhook-Protokollen: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ereignis-, Zustellungs- und interne Jobkennungen machen Webhooks von dosya bis zum Empfänger zuordenbar. Protokolle und gespeicherte Antwortausschnitte enthalten keine Signaturschlüssel, Freigabetoken, Dateinutzdaten oder anderen vertraulichen Inhalte.

**Privater Text erscheint unter Antwort.** Entfernen Sie ihn aus der Empfängerantwort und stellen Sie die Änderung bereit. Kopieren Sie den bisherigen Ausschnitt nicht in Tickets oder Chat.

**Ein Fehler hat keinen HTTP-Status.** Ordnen Sie den gespeicherten Fehler DNS, TLS, Netz oder Zeitüberschreitung zu. Gleichen Sie ihn mit der Plattform-Trace-ID des Empfängers ab.

## Weitere Anleitungen

- [Webhook-Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
