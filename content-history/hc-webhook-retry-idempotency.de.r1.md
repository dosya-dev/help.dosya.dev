---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "de",
  "revision": 1,
  "title": "Webhook-Zustellungen sicher wiederholen",
  "summary": "Sichern Sie dosyas sechs Zustellungsversuche durch transaktionale Idempotenz nach Ereignis-ID ab. Wiederholte Anfragen dürfen den Folgezustand nur einmal ändern.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/health.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Wiederholung und Idempotenz",
    "Entwicklerbetrieb",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
Wiederholungen gehören zur Zustellung. Der Empfänger muss daher dasselbe Ereignis mehrfach sicher ausführen können. Die Ereignis-ID ist dosyas stabile fachliche Kennung. Die Zustellungs-ID benennt einen Versuchsdatensatz und kann sich bei manueller Neuzustellung ändern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ereignis-ID in einer Transaktion beanspruchen, eine Folgeaktion ausführen, nach Festschreiben bestätigen und dosyas sechs Versuche ohne Duplikat verarbeiten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Ereignis-ID in einer Transaktion beanspruchen, eine Folgeaktion ausführen, nach Festschreiben bestätigen und dosyas sechs Versuche ohne Duplikat verarbeiten. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie `X-Dosya-Signature` anhand der Originalbytes. Verlangen Sie gleiche `X-Dosya-Event-Id` und äußere `id`, bevor die fachliche Transaktion beginnt.
2. Tragen Sie die Ereignis-ID in eine Idempotenz-Tabelle mit Eindeutigkeitsbedingung ein, innerhalb derselben Transaktion wie die Folgeänderung. Speichern Sie Verarbeitungsstatus und unkritische Ergebnisreferenz zur Wiederherstellung.
3. Lesen Sie bei Eindeutigkeitskonflikt das festgeschriebene Ergebnis. Senden Sie ohne erneute Änderung 2xx. Nutzen Sie `X-Dosya-Delivery-Id` nicht allein als Kennung, da **Erneut zustellen** eine neue vergibt.
4. Schreiben Sie Arbeit vor Bestätigung zuverlässig fest. Ein Absturz davor erlaubt sichere Wiederholung. Getrenntes Speichern von Wirkung und Markierung schafft ein Fenster für doppelte Änderungen beim nächsten Versuch.
5. Testen Sie den Fehlerfall einmal. dosya sendet zuerst einen Versuch und plant bei weiteren Fehlern fünf nach 30 Sekunden, 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden. Die Prüfung kann später als fällig laufen.
6. Lassen Sie die Wiederholung gelingen. Prüfen Sie unter **Zustellungen** genau ein fachliches Ergebnis, gemeinsame Ereignis-ID, Versuchszahl und **Erfolgreich** ohne nächste Wiederholung.

Jedes 2xx beendet Wiederholungen. Nicht-2xx, Netzwerkfehler, unzulässige Weiterleitung oder zehn Sekunden Zeitüberschreitung erhöhen die Endpunktfehlerfolge. Nach 15 solchen Fehlversuchen wird er automatisch deaktiviert.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu sicheren Webhook-Wiederholungen: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu sicheren Webhook-Wiederholungen: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Wiederholte Anfragen erzeugen für dasselbe Ereignis genau das eine beabsichtigte Folgeergebnis oder liefern das festgeschriebene Ergebnis zurück. Zustellungsversuche bleiben sichtbar, lösen aber keine zusätzlichen fachlichen Aktionen aus.

**Die Wirkung trat zweimal ein.** Legen Sie Idempotenzbeanspruchung und Änderung in dieselbe atomare Verarbeitung. Bereinigen Sie bestehende Duplikate vor erneuter Zustellung.

**Ein nicht verarbeitbares Ereignis wird ständig wiederholt.** Speichern Sie seine geprüften Nutzdaten zuverlässig getrennt und wählen Sie bewusst eine Bestätigungsregel. Ablehnung verbraucht die sechs Versuche und trägt zur Abschaltung bei.

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [Webhook-Zustellungen prüfen](/developers/webhook-deliveries)
