---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "de",
  "revision": 1,
  "title": "Verspätete Webhook-Ereignisse richtig verarbeiten",
  "summary": "Lehnen Sie veraltete Ereignisse anhand von Ereigniszeit und Dateiversion ab. Gleichen Sie den aktuellen Zustand ab, wenn kein Feld die Reihenfolge bestimmt.",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/pages/api/upload/[sessionId]/complete.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/pages/api/share/[token].ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Ereignisse außerhalb der Reihenfolge",
    "Webhook-Empfänger zuverlässig betreiben",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
Die Empfangsreihenfolge garantiert keine Zustandsreihenfolge. Wiederholungszeiten und manuelle Neuzustellung können alte Nutzdaten nach neuen Ereignissen liefern. Die Anlagezeit einer Zustellungszeile erfasst den Versuch, nicht die ursprüngliche fachliche Änderung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ereigniszeit vergleichen, ältere Dateiversion ablehnen, unversioniertes Löschen mit aktuellem Zustand abgleichen und neuesten akzeptierten Zustand speichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Ereigniszeit vergleichen, ältere Dateiversion ablehnen, unversioniertes Löschen mit aktuellem Zustand abgleichen und neuesten akzeptierten Zustand speichern. <a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die Signatur und deduplizieren Sie nach äußerer Ereignis-`id`. Parsen Sie `type`, `created`, `workspace_id` und `data`. Ereignis-IDs sind nicht interpretierbare Werte. Sortieren Sie nicht danach.
2. Speichern Sie die äußere `created` als Ereigniszeit in Unix-Sekunden, nicht als vollständige Reihenfolge. Mehrere Ereignisse können dieselbe Sekunde haben. Neuzustellung behält alte Nutzdaten und erhält eine neue Zustellungszeile.
3. Ordnen Sie bei `file.uploaded` den Zustand nach `data.file_id` zu. Vergleichen Sie ganzzahliges `data.version`. Übernehmen Sie höhere Versionen, werten Sie dieselbe Ereignis-ID als Duplikat und ignorieren Sie nachträglich eintreffende niedrigere Versionen.
4. Nutzen Sie bei `share.accessed` die Zugriffszeit `data.accessed_at` und behalten Sie jede eigene Ereignis-ID. Zwei Linkaufrufe sind getrennte Ereignisse, auch bei nahen Zeitstempeln.
5. `file.deleted` liefert derzeit `file_id`, `name` und `permanent`, keine Ressourcenversion. Lesen Sie dosyas aktuellen Zustand mit unabhängig berechtigter API-Anfrage, bevor Sie endgültiges Löschen im Folgesystem auslösen.
6. Verzögern Sie zum Test ein altes Upload-Ereignis. Verarbeiten Sie zuerst eine höhere Version, dann geben Sie die alte Anfrage frei. Die gespeicherte Version darf nicht zurückfallen. Bestätigen Sie beide Versuche bewusst.

Der Sender garantiert keine Reihenfolge über Ereignisse oder Endpunkte hinweg. Übernehmen Sie je Ressource nur einen neueren Zustand, wenn ein verlässliches Feld die Reihenfolge bestimmt. Andernfalls gleichen Sie den aktuellen Zustand ab.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur Webhook-Reihenfolge: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Webhook-Reihenfolge: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Empfänger erreicht die neueste bekannte Dateiversion und behält getrennte Freigabezugriffe. Er leitet keine Löschreihenfolge aus zufälligen IDs oder Zustellungszeiten ab. Späte Wiederholungen setzen den Folgezustand nicht zurück.

**Zwei Ereignisse haben denselben `created`-Wert.** Nutzen Sie ein ressourcenspezifisches Feld oder gleichen Sie den aktuellen Zustand ab. Der äußere Zeitstempel ist sekundengenau.

**Eine Löschung lässt sich nicht abgleichen.** Speichern Sie das Ereignis getrennt zur manuellen Prüfung. Antworten Sie gemäß der Wiederholungsregel Ihres Empfängers, statt einen endgültigen Zustandswechsel zu erraten.

## Weitere Anleitungen

- [Webhook-Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
