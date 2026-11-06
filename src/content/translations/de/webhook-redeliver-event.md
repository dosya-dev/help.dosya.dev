---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "de",
  "revision": 1,
  "title": "Ein gescheitertes Webhook-Ereignis erneut zustellen",
  "summary": "Merken Sie eine neue Zustellung für ein gespeichertes Ereignis vor. Unterscheiden Sie neue Zustellungs-ID und alte Ereignis-ID und prüfen Sie das Empfängerergebnis.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Ereignis erneut zustellen",
    "Webhook-Endpunkte verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
Bei manueller Neuzustellung entsteht ein neuer Datensatz für das gespeicherte Ereignis. Nutzdaten und Ereignis-ID bleiben gleich, die Zustellungs-ID ist neu. Danach beginnt der reguläre Wiederholungszyklus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Vier Schritte: Fehlerzustellung wählen, Erneut zustellen vormerken, alte Ereignis-ID von neuer Zustellungs-ID unterscheiden und neue Zeile prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Fehlerzustellung wählen, Erneut zustellen vormerken, alte Ereignis-ID von neuer Zustellungs-ID unterscheiden und neue Zeile prüfen. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Reparieren Sie den Empfänger und prüfen Sie Idempotenz nach Ereignis-ID vor erneutem Senden. Deduplizierung nur nach Zustellungs-ID kann Folgeaktionen wiederholen.
2. Öffnen Sie **Integrationen → Webhooks**, wählen Sie den Endpunkt und klappen Sie **Zustellungen** auf. Bestimmen Sie die **Fehler**-Zeile nach Typ, Erstellungszeit, Antwort oder Fehler und Versuchszahl.
3. Prüfen Sie, ob trotz fehlender Bestätigung schon ein Folgezustand geändert wurde. Behalten Sie ihn und lassen Sie den Idempotenzeintrag die Wiederholung abfangen.
4. Wählen Sie **Erneut zustellen**. Die Aktion ist bei jedem Status verfügbar. Senden Sie **Erfolgreich** nur erneut, wenn eine bewusste zweite Zustellung sicher ist.
5. **Erneute Zustellung vorgemerkt — Ein neuer Zustellungsversuch ist vorgemerkt.** bestätigt die Planung. Es entsteht eine neue `whd_…`-Zustellung mit null Versuchen. Alte `evt_…`-ID und Inhalt bleiben.
6. Laden Sie Seite 1 von **Letzte Zustellungen** neu. Prüfen Sie bis **Erfolgreich** oder zu einer geplanten Wiederholung. Ordnen Sie die neue Zustellungs-ID beim Empfänger zu. Die Ereignis-ID darf keine doppelte Wirkung auslösen.

Jede manuelle Neuzustellung kann sechs Versuche mit normalen Wartezeiten erhalten. dosya erlaubt 20 Anfragen pro Konto in fünf Minuten, damit der Endpunkt nicht für ausgehende Anfragefluten genutzt wird.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur erneuten Webhook-Zustellung: dosya-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur erneuten Webhook-Zustellung: dosya-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein neuer Zustellungsdatensatz trägt das ursprüngliche Ereignis zum reparierten Empfänger. Die Zustellungs-ID ändert sich zur Nachverfolgung. Die Ereignis-ID bleibt für Idempotenz gleich. Das Folgeergebnis existiert einmal.

**Die erneute Zustellung war nicht möglich.** bedeutet: keine verlässliche Vormerkbestätigung. Laden Sie die Liste vor erneutem Klicken neu, damit eine verzögerte Anfrage keine unnötige zweite Zustellung vormerkt.

**Die neue Zeile zeigt weiter „Ausstehend“.** Lesen Sie **Nächster Versuch**. Nicht-2xx oder zehn Sekunden Zeitüberschreitung folgen dem normalen Zeitplan, statt sofort Erfolg zu melden.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Zustellungen prüfen](/developers/webhook-deliveries)
