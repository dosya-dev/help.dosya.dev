---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "de",
  "revision": 1,
  "title": "Eine Webhook-Zustellung zügig bestätigen",
  "summary": "Prüfen Sie die dosya-Webhook-Signatur anhand der Originalbytes. Speichern Sie das Ereignis zuverlässig und senden Sie vor der Zehn-Sekunden-Zeitgrenze 2xx.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/cron/src/index.ts; apps/help/src/content/articles/webhook-signature.md; apps/help/src/content/articles/webhook-create.md; apps/web/src/pages/integrations/webhooks.tsx quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook zügig bestätigen",
    "Webhook-Empfänger zuverlässig betreiben",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosya wertet jede HTTP-2xx-Antwort als Erfolg. Der Empfänger hat zehn Sekunden für Prüfung und Bestätigung. Speichern Sie daher beim Empfang zuverlässig und führen Sie langsame fachliche Arbeit danach aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Vier Schritte: 300-Sekunden-Fenster und Originalsignatur prüfen, Arbeit zuverlässig speichern, binnen zehn Sekunden 2xx senden und Erfolgreich prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: 300-Sekunden-Fenster und Originalsignatur prüfen, Arbeit zuverlässig speichern, binnen zehn Sekunden 2xx senden und Erfolgreich prüfen. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie die unveränderten Anfragebytes und `X-Dosya-Signature`, bevor Sie JSON parsen. Zerlegen Sie `t=<unix-seconds>,v1=<hex>` und berechnen Sie HMAC-SHA256 mit dem Endpunkt-Signaturschlüssel über `${t}.${rawBody}`.
2. Parsen Sie `t` als sicher darstellbare Ganzzahl. Lehnen Sie mehr als 300 Sekunden Abweichung von der Empfängeruhr ab. Vergleichen Sie dann den Hash in konstanter Zeit mit `v1`. Alte, ungültige oder abweichende Signaturen dürfen keine Nutzdaten einreihen.
3. Erfassen Sie `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` und `X-Dosya-Event-Type`. Speichern Sie das geprüfte Originalereignis und seinen Idempotenzdatensatz zuverlässig anhand der Ereignis-ID.
4. Senden Sie nach dem Festschreiben der Transaktion sofort eine leere oder bereinigte 2xx-Antwort. Danach übernimmt ein Worker nachgelagerte API-Aufrufe, Medienarbeit, Benachrichtigungen und andere langsame Aktionen.
5. Halten Sie die ganze Anfrage unter zehn Sekunden. Zeitüberschreitungen, Netzwerkfehler, 3xx nach dosyas einzigem zulässigen Weiterleitungsschritt oder jedes Nicht-2xx zählen als Fehlversuch.
6. Öffnen Sie unter **Integrationen → Webhooks** die **Zustellungen**. Prüfen Sie **Erfolgreich**, Antwortstatus und einen Versuch. dosya speichert bis zu 500 Antwortzeichen. Geben Sie in der Bestätigung nie Geheimnisse oder private Nutzdaten zurück.

Nach dem ersten Fehlversuch ist die nächste Wiederholung nach 30 Sekunden fällig. Weitere folgen nach 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden. Geprüft wird alle zehn Minuten. Daher kann ein Versuch später als zum frühesten Fälligkeitszeitpunkt starten.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur schnellen Webhook-Bestätigung: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur schnellen Webhook-Bestätigung: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine gültige Zustellung wird einmal zuverlässig angenommen und vor zehn Sekunden mit 2xx bestätigt. **Letzte Zustellungen** zeigt **Erfolgreich**. Langsame Verarbeitung läuft unabhängig weiter und löst keine Wiederholungen aus.

**Gültige Anfragen überschreiten die Zeitgrenze.** Verschieben Sie Arbeit hinter das zuverlässige Einreihen. Prüfen Sie Proxy- oder Plattformzeitgrenzen. Mehr Empfängerarbeit verlängert dosyas zehn Sekunden nicht.

**Die Signatur weicht ab.** Hashen Sie die genauen Empfangsbytes samt Leerzeichen, kein neu serialisiertes JSON. Prüfen Sie mit dem aktuellen Endpunkt-Signaturschlüssel.

## Weitere Anleitungen

- [Webhook-Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
