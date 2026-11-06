---
{
  "articleId": "hc-webhook-send-test",
  "locale": "de",
  "revision": 1,
  "title": "Einen Test-Webhook senden",
  "summary": "Senden Sie dosyas signiertes file.uploaded-Beispiel. Prüfen Sie Empfänger und Letzte Zustellungen. Unterscheiden Sie einen vorgemerkten Test von erfolgreicher Antwort.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/api/webhooks/[id]/test.ts; apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Test senden",
    "Webhook-Endpunkte verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
Ein Test ist eine echte signierte Webhook-Zustellung. Die sofortige Meldung bestätigt ihre Erstellung, keinen Empfängererfolg. Nutzen Sie die neue Zeile und das Empfängerprotokoll als Zustellungsbeleg.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Vier Schritte: Testereignis senden wählen, festes signiertes Beispiel erzeugen, Vormerkung erkennen und Empfängerergebnis unter Letzte Zustellungen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Testereignis senden wählen, festes signiertes Beispiel erzeugen, Vormerkung erkennen und Empfängerergebnis unter Letzte Zustellungen prüfen. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Integrationen → Webhooks**, wählen Sie den Workspace und finden Sie den Endpunkt anhand der ganzen URL. Die Rolle braucht `manage_settings`. Der Test funktioniert auch bei deaktiviertem Endpunkt.
2. Bereiten Sie den Empfänger zur Erfassung unkritischer Kennungen und Prüfung des aktuellen Signaturschlüssels vor. Protokollieren Sie weder ganze Anfrage noch Signatur.
3. Wählen Sie **Testereignis senden**. dosya erzeugt `file.uploaded` mit `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false` und `test: true`.
4. Lesen Sie **Testereignis gesendet — Prüfen Sie das Ergebnis unten im Zustellungsprotokoll.** Eine Zeile `whd_…` wurde erstellt und der erste Versuch vorgemerkt. Das behauptet keine 2xx-Antwort.
5. Öffnen Sie **Letzte Zustellungen** und die neue `file.uploaded`-Zeile. Gleichen Sie `X-Dosya-Event-Id` und `X-Dosya-Delivery-Id` beim Empfänger ab. Verlangen Sie **Erfolgreich**, 2xx und erwartete Versuchszahl.
6. Prüfen Sie bei **Ausstehend** den **Nächster Versuch**, statt Tests zu wiederholen. Bei **Fehler** beheben Sie die erfasste Antwort oder den Transportfehler. Erstellen und prüfen Sie dann einen neuen kontrollierten Test vollständig.

Jeder Test kann den normalen sechs Versuchen mit Wiederholungen folgen und trägt zu Endpunktfehlern bei. dosya erlaubt 20 Testanfragen pro Konto in fünf Minuten.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zum Webhook-Test: dosya-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Webhook-Test: dosya-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein signiertes Beispiel erscheint beim Empfänger und erreicht **Erfolgreich** unter **Letzte Zustellungen**. Seine festen `test_file`-Nutzdaten unterscheiden sich klar von echten Uploads. Kein Signaturschlüssel gerät ins Protokoll.

**Der Test war nicht möglich.** bedeutet: dosya konnte die Testanfrage nicht erstellen. Lesen Sie den Fehler und prüfen Sie Berechtigung sowie Anfragelimit. Eine fehlende Zeile ist kein Empfängerfehler.

**Die Zeile zeigt „Fehler“.** Prüfen Sie DNS, TLS, öffentliches HTTPS, Weiterleitungen oder die Empfängerzeitgrenze. Ein Transportfehler hat keinen HTTP-Status.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Zustellungen prüfen](/developers/webhook-deliveries)
