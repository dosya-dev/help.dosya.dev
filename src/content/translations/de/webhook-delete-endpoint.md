---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "de",
  "revision": 1,
  "title": "Einen ungenutzten Webhook-Endpunkt löschen",
  "summary": "Exportieren Sie nötige Zustellungsbelege und löschen Sie den gewählten Endpunkt. Sein Verlauf und ausstehende Wiederholungen werden endgültig entfernt.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/index.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/api/src/pages/api/internal/webhooks/retry.ts; apps/api/src/lib/webhooks/guard.ts; apps/api/src/lib/notifications/integrations.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Endpunkt löschen",
    "Webhook-Endpunkte verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Nach dem Löschen werden keine neuen Ereignisse mehr zugestellt. Zustellungsverlauf und ausstehende Wiederholungen werden entfernt. Exportieren Sie benötigte Belege vorher. dosya bietet keine Wiederherstellung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Vier Schritte: genauen Endpunkt öffnen, Zustellungsbelege exportieren, endgültige Warnung Webhook löschen prüfen und Löschung bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: genauen Endpunkt öffnen, Zustellungsbelege exportieren, endgültige Warnung Webhook löschen prüfen und Löschung bestätigen. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich interaktiv an, wählen Sie den Workspace und öffnen Sie **Integrationen → Webhooks**. Ihre Rolle braucht `manage_settings`. API-Anfragen mit beschränkten Zugangsdaten brauchen **Vollzugriff**.
2. Prüfen Sie vollständige HTTPS-URL, Beschreibung, Ereignismarkierungen und **Aktiv** oder **Deaktiviert**. Verlassen Sie sich nicht auf die Position. Neueste Endpunkte stehen zuerst.
3. Öffnen Sie **Zustellungen**. Sichern Sie benötigte Ereignis-IDs, Antwortstatus, Versuchszahlen und Fehlerbelege. Löschen entfernt alle Zeilen dieses Endpunkts.
4. Wählen Sie **Löschen**. Prüfen Sie unter **Webhook löschen** die URL und lesen Sie **Dies lässt sich nicht rückgängig machen. Der Zustellungsverlauf geht verloren.**
5. Bestätigen Sie mit **Löschen**. Die API entfernt Zustellungszeilen und Endpunkt zusammen. Künftige Ereignisanlage und Wiederholungsauswahl enden. Ein schon gewählter oder gestarteter Worker-Versuch lässt sich nicht abbrechen. Eine letzte laufende Anfrage kann den Empfänger noch erreichen.
6. Prüfen Sie **Webhook gelöscht**, laden Sie neu und lösen Sie nur sicher ein kontrolliertes abonniertes Ereignis aus. Es sollte keine neue Zeile für den gelöschten Endpunkt erscheinen. Rechnen Sie mit der letzten laufenden Anfrage. Dieselbe URL kann über andere aktive Endpunkte weiter Anfragen erhalten.

Löschen kann Platz in den Limits schaffen: 16 Endpunkte pro Workspace und insgesamt drei für ein Free-Konto über alle Workspaces. Andere Workspace-Admins erhalten eine In-App-Mitteilung.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zum Webhook-Löschen: dosya-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Webhook-Löschen: dosya-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Endpunktkarte und gespeicherter Verlauf verschwinden. dosya erstellt keine künftigen Zustellungszeilen und wählt keine Wiederholungen dafür mehr aus. Ein schon laufender Versuch kann den Empfänger noch einmal erreichen.

**Löschen nicht möglich.** heißt: Der Endpunkt kann noch bestehen. Laden Sie vor Wiederholung neu. Eine verzögerte Antwort darf nicht zur Aktion in der falschen Zeile führen.

**Die Aktion ist nicht verfügbar.** Prüfen Sie den Workspace und bitten Sie um eine Rolle mit `manage_settings`. Auch eigene Rollen können dies erlauben. Die Namen Inhaber oder Admin sind nicht allein entscheidend.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Zustellungen prüfen](/developers/webhook-deliveries)
