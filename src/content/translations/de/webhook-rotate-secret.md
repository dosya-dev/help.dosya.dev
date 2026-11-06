---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "de",
  "revision": 1,
  "title": "Einen Webhook-Signaturschlüssel erneuern",
  "summary": "Erneuern Sie den Webhook-Signaturschlüssel. Kopieren Sie den einmal gezeigten Ersatz sofort, stellen Sie den Empfänger um und prüfen Sie neue Signaturen, nachdem der alte Wert ungültig ist.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/pages/api/internal/webhooks/retry.ts quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Signaturschlüssel erneuern",
    "Webhook-Endpunkte verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
Der Wechsel des Webhook-Signaturschlüssels gilt sofort. dosya bietet keine Übergangszeit: Sobald **Signaturschlüssel erneuern** gelingt, prüft der alte Wert nicht mehr. Der Ersatz erscheint einmal.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Vier Schritte: Warnung zum sofortigen Wechsel prüfen, Ersatz erzeugen und den nur einmal angezeigten Wert kopieren, Empfänger umstellen und einen neu signierten Test prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Warnung zum sofortigen Wechsel prüfen, Ersatz erzeugen und den nur einmal angezeigten Wert kopieren, Empfänger umstellen und einen neu signierten Test prüfen. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Bereiten Sie Zugriff auf Schlüsselspeicher und Bereitstellungsweg des Empfängers vor Änderungen in dosya vor. Pausieren Sie andere Empfängeränderungen. Wählen Sie wenig Verkehr, da der neue Wert vorher unbekannt ist.
2. Öffnen Sie **Integrationen → Webhooks**, prüfen Sie die Endpunkt-URL und wählen Sie **Signaturschlüssel erneuern**. Ihre Workspace-Rolle braucht `manage_settings`, API-Zugangsdaten brauchen **Vollzugriff**.
3. Lesen Sie unter **Signaturschlüssel erneuern** die Warnung **Der alte wird sofort ungültig. Passen Sie vor dem Wechsel Ihren Empfänger an.** Wählen Sie **Signaturschlüssel erneuern** nur bei sofort möglicher Umstellung.
4. Kopieren Sie unter **Signaturschlüssel** den neuen Wert `whsec_…` und speichern Sie ihn sicher. dosya meldet **Bewahren Sie ihn sicher auf. Er wird nicht erneut angezeigt.** Nach Schließen ist kein Abruf möglich.
5. Stellen Sie den Empfänger um und bereit. Entfernen Sie den alten Wert. Ausstehende Wiederholungen lesen beim nächsten Versuch den aktuellen Endpunkt-Signaturschlüssel und kommen daher ebenfalls neu signiert an.
6. Wählen Sie **Testereignis senden**, öffnen Sie **Zustellungen** und verlangen Sie **Erfolgreich** samt gültiger neuer Signatur beim Empfänger. Prüfen Sie Anfragen aus dem kurzen Wechselfenster vor Rückkehr zum Normalbetrieb.

Die Erneuerung erlaubt zehn Anfragen pro Konto und Stunde. Aktivitätsprotokoll und Integrationsbenachrichtigung benennen Endpunkt und handelnde Person. Sie speichern keinen der Signaturschlüssel.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur Erneuerung des Webhook-Signaturschlüssels: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Erneuerung des Webhook-Signaturschlüssels: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Empfänger akzeptiert mit dem einmaligen Ersatz signierte Zustellungen und lehnt den alten Signaturschlüssel ab. Neue Tests und spätere Wiederholungen nutzen den aktuellen Wert. Es wird keine unterstützte Übergangszeit mit zwei Werten angenommen.

**Der Signaturschlüssel ließ sich nicht erneuern.** bedeutet: kein bestätigter Ersatz. Behalten Sie die Empfängerkonfiguration, laden Sie den Endpunkt neu und prüfen Sie vor Wiederholung das Anfragelimit.

**Der Dialog wurde vor dem Kopieren geschlossen.** Der Wert lässt sich nicht abrufen. Erneuern Sie erneut, kopieren Sie den neuen Wert und stellen Sie den Empfänger zügig um. Der Zwischenwert ist schon ungültig.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Zustellungen prüfen](/developers/webhook-deliveries)
