---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "de",
  "revision": 1,
  "title": "Webhook nach wiederholten Fehlern aktivieren",
  "summary": "Reparieren und testen Sie den automatisch deaktivierten Empfänger. Aktivieren Sie erst danach und senden Sie nur noch benötigte Fehlerereignisse erneut.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/web/src/pages/integrations/webhooks.tsx quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Endpunkt erneut aktivieren",
    "Webhook-Endpunkte verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosya deaktiviert einen Webhook nach 15 aufeinanderfolgenden Fehlversuchen. Prüfen Sie zuerst den Empfänger. Die Testroute erreicht deaktivierte Endpunkte, ohne normalen Ereignisverkehr zu öffnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Vier Schritte: deaktivierten Empfänger reparieren, deaktiviert testen, Erfolgreich prüfen und mit Aktivieren künftige Ereignisse zulassen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: deaktivierten Empfänger reparieren, deaktiviert testen, Erfolgreich prüfen und mit Aktivieren künftige Ereignisse zulassen. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Integrationen → Webhooks** im betroffenen Workspace. Finden Sie die Karte **Deaktiviert** mit **Nach wiederholten Fehlern automatisch deaktiviert.** Notieren Sie Fehlerzahl und Deaktivierungszeit.
2. Reparieren Sie DNS, TLS, Routing, Signaturprüfung, persistente Warteschlange und Antwortweg. Die URL muss öffentliches HTTPS bleiben. Der Empfänger muss binnen zehn Sekunden 2xx liefern.
3. Wählen Sie noch deaktiviert **Testereignis senden**. dosya erzeugt ein signiertes `file.uploaded`-Beispiel und meldet **Testereignis gesendet — Prüfen Sie das Ergebnis unten im Zustellungsprotokoll.**
4. Öffnen Sie **Zustellungen** und warten Sie auf **Erfolgreich**. Die Meldung belegt nur Erstellung. **Ausstehend**, **Fehler**, **Fehler** oder Nicht-2xx bedeuten: noch nicht bereit.
5. Wählen Sie **Aktivieren**. Der Server aktiviert, leert `consecutive_failures`, entfernt `disabled_at` und meldet **Webhook erneut aktiviert**.
6. Lösen Sie ein kontrolliertes abonniertes Ereignis aus und prüfen Sie erneut **Erfolgreich**. Alte **Fehler**-Zeilen prüfen Sie getrennt. Aktivieren belebt sie nicht und sendet sie nicht erneut.

Für die Schwelle zählen Fehlversuche über den gesamten Endpunkt hinweg. Mehrere fehlerhafte Ereignisse können zusammen 15 Versuche erreichen, bevor eines davon seine sechs Versuche ausgeschöpft hat. Ein erfolgreicher Test setzt den aktuellen Fehlerzähler zurück, aktiviert den deaktivierten Endpunkt aber nicht.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur erneuten Webhook-Aktivierung: dosya-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur erneuten Webhook-Aktivierung: dosya-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Empfänger belegt eine erfolgreiche signierte Anfrage vor neuem Normalverkehr. Der Endpunkt wird **Aktiv** mit geleertem Fehlerzustand. Alte Ereignisse laufen nur nach ausdrücklicher Neuzustellung erneut.

**Die erneute Aktivierung war nicht möglich.** lässt den Endpunkt deaktiviert. Laden Sie die Karte neu, prüfen Sie `manage_settings` in der Rolle und versuchen Sie erneut, ohne ständig Tests zu senden.

**Der Endpunkt deaktiviert sich erneut.** Prüfen Sie neuesten Antwortstatus oder Transportfehler. Aktivieren Sie erst wieder, wenn die Ursache beim Empfänger behoben ist.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Zustellungen prüfen](/developers/webhook-deliveries)
