---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "de",
  "revision": 1,
  "title": "dosya-API-Anfragelimits behandeln",
  "summary": "Lesen Sie die Anfragelimit-Header von dosya, beachten Sie Retry-After und ergänzen Sie eine begrenzte Zufallswartezeit. Wiederholen Sie sicher, statt bei 429 ständig neu anzufragen.",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/middleware.ts; apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts; apps/cli/src/client.ts geprüft. Kein Lasttest in Produktion.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API-Anfragelimits behandeln",
    "Entwicklerbetrieb",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
dosya setzt mehrere Limits durch. Allgemeiner angemeldeter Verkehr und Uploads erlauben 300 Anfragen pro Minute und Konto, Listen 600 pro Minute. Für angemeldeten IP-Verkehr gelten außerhalb der Desktop-Synchronisierungsausnahme 600 pro Minute. Ein API-Schlüssel kann zusätzlich ein eigenes Minutenkontingent haben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="Vier Schritte: Anfragelimit-Header prüfen, Retry-After lesen, nur sichere Aktionen wiederholen und drei Wartezeiten auf je 60 Sekunden begrenzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Anfragelimit-Header prüfen, Retry-After lesen, nur sichere Aktionen wiederholen und drei Wartezeiten auf je 60 Sekunden begrenzen. <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Lassen Sie den Client Antwortstatus und Header bewahren. Ein JSON-Parser allein verliert das Wiederholungssignal.
- Entscheiden Sie, ob die Anfrage sicher wiederholbar ist. Lesen ist meist sicher. Änderungen brauchen einen routenspezifischen Nachweis oder eine Idempotenzzusage.
- Halten Sie Parallelität unter der dokumentierten Grenze. Wiederholungen ersetzen keine Steuerung.

## Schritte

1. Prüfen Sie jede Antwort auf `X-RateLimit-Limit`, `X-RateLimit-Remaining` und `X-RateLimit-Reset`. Der allgemeine Begrenzer liefert diese Header auch bei Erfolg.
2. Lesen Sie bei 429 zuerst `Retry-After`, dann den Inhalt. Ein API-Schlüssel kann `This API key has exceeded its requests-per-minute limit` melden. Dabei ist nur `Retry-After` garantiert.
3. Warten Sie die Serverfrist und ergänzen Sie eine kleine Zufallswartezeit, damit parallele Worker nicht gemeinsam fortfahren. Begrenzen Sie fehlerhafte oder überlange Werte passend zur Jobfrist.
4. Wiederholen Sie danach Lesen oder einen idempotenten Upload. Prüfen Sie bei ungewissem Verschieben, Umbenennen, Papierkorbverschieben oder anderen Änderungen den entfernten Zustand, statt automatisch zu wiederholen.
5. Begrenzen Sie die Versuche. dosya CLI wiederholt höchstens dreimal. Ersatzwartezeiten sind 1, 3 und 8 Sekunden. Ein gültiges `Retry-After` wird auf 60 Sekunden begrenzt.
6. Notieren Sie Route, Status, Versuch und Wartezeit ohne Zugangsdaten. Senken Sie Parallelität, wenn 429 nach einem vollen Rücksetzfenster wiederkehrt.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen für Anfragelimits." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die in dieser Anleitung zu Anfragelimits genannten API- und SDK-Einstiege. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client wartet. Sobald wieder Kapazität verfügbar ist, ist die Anfrage erfolgreich. Ist sein Wiederholungsbudget erschöpft, stoppt er. Die Automatisierung unterscheidet API-Schlüsselkontingente von Konto- oder IP-Limits. Dabei setzt sie nicht voraus, dass die Header identisch sind.

## Fehlerbehebung

**`Retry-After` fehlt.** Nutzen Sie vorsichtige exponentielle Wartezeiten mit Zufallsanteil. Die CLI nutzt ersatzweise 1, 3 und 8 Sekunden.

**Eine Änderung überschreitet die Wartefrist vor der Statusantwort.** Lesen Sie die Ressource oder den Bestätigungsendpunkt. Wiederholen Sie nur bei dokumentierter Idempotenz der Aktion.

**429 bleibt nach dem Zurücksetzen.** Senken Sie Parallelität und prüfen Sie die Minutenbegrenzung des API-Schlüssels. Ein neuer API-Schlüssel hebt Konto- oder IP-Limits nicht auf.

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [Webhook-Zustellungen prüfen](/developers/webhook-deliveries)
