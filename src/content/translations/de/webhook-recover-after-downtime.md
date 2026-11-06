---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "de",
  "revision": 1,
  "title": "Webhook-Zustellung nach Empfängerausfall wiederherstellen",
  "summary": "Stellen Sie den Webhook-Empfänger wieder her und testen Sie kontrolliert. Aktivieren Sie den Endpunkt und stellen Sie nötige Fehlerereignisse ohne doppelte Wirkung erneut zu.",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/health.ts; apps/api/src/pages/api/internal/webhooks/retry.ts; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/web/src/pages/integrations/webhooks.tsx quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook nach Ausfall wiederherstellen",
    "Webhook-Empfänger zuverlässig betreiben",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
Nach einem Empfängerausfall sind zwei Aufgaben nötig: künftige Zustellungen zulassen und nötige Wiederholungen alter Fehlerereignisse bestimmen. Aktivieren arbeitet endgültig gescheiterte Rückstände nicht ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="Vier Schritte: Empfänger wiederherstellen, bei deaktiviertem Endpunkt testen, Zustellung aktivieren und nur nötige Fehlerereignisse erneut zustellen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Empfänger wiederherstellen, bei deaktiviertem Endpunkt testen, Zustellung aktivieren und nur nötige Fehlerereignisse erneut zustellen. <a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Stellen Sie den öffentlichen HTTPS-Empfänger wieder her. Er muss mit aktuellem Signaturschlüssel prüfen, ein Ereignis zuverlässig speichern und binnen dosyas zehn Sekunden 2xx senden können.
2. Finden Sie den Endpunkt unter **Integrationen → Webhooks**. Bei anhaltendem Vorfall erscheinen **Nach wiederholten Fehlern automatisch deaktiviert.**, Fehlversuchszahl, Deaktivierungszeit und **Aktivieren**.
3. Wählen Sie noch deaktiviert **Testereignis senden**. Die Testroute sendet auch bei falschem `active` eine echte signierte Anfrage. Öffnen Sie **Zustellungen**. Warten Sie auf **Erfolgreich** der neuen Zeile, statt der Vormerkmeldung zu vertrauen.
4. Wählen Sie erst danach **Aktivieren**. Das leert `consecutive_failures` und `disabled_at`, ändert aber keine bereits als **Fehler** markierten Zustellungen.
5. Prüfen Sie alte Zeilen von neu nach alt. Wählen Sie **Erneut zustellen** nur bei noch benötigten fachlichen Ereignissen. Neue Zustellungs-ID, alte Ereignis-ID und Nutzdaten erfordern aktive Deduplizierung nach Ereignis-ID.
6. Lösen Sie ein kontrolliertes abonniertes Ereignis aus. Prüfen Sie normales **Erfolgreich** und den wiederhergestellten fachlichen Zustand genau einmal. Dokumentieren Sie bewusst nicht erneut zugestellte Fehlerereignisse.

Eine Zustellung erhält höchstens sechs Versuche: zuerst sofort, dann fällig nach 30 Sekunden, 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden. Fünfzehn aufeinanderfolgende Fehlversuche deaktivieren den Endpunkt. Eine Gesundheitsprüfung im Zehn-Minuten-Takt setzt dessen ausstehende Zustellungszeilen auf Fehler und versieht sie mit `endpoint auto-disabled after sustained delivery failure`. Jeder Durchlauf prüft höchstens 50 gestörte Endpunkte. Bei einem großen Vorfall können mehrere Durchläufe nötig sein, bis alle Warteschlangen deaktivierter Endpunkte endgültig beendet sind.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur Webhook-Wiederherstellung nach Ausfall: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Webhook-Wiederherstellung nach Ausfall: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der reparierte Empfänger besteht einen kontrollierten Test vor neuem Normalverkehr. Aktivieren leert die Vorfallszähler. Manuell gewählte alte Ereignisse werden ohne doppelte Folgeänderung wiederhergestellt.

**Eine Fehlerzeile bleibt nach Aktivieren fehlerhaft.** Das ist erwartet. Prüfen Sie die fachliche Wirkung und wählen Sie **Erneut zustellen** für genau dieses Ereignis.

**Der Test gelingt, neue Ereignisse kommen nicht an.** Prüfen Sie **Aktiv**, die gewählten Ereignismarkierungen und ob die auslösende Aktion im selben Workspace stattfand.

## Weitere Anleitungen

- [Webhook-Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
