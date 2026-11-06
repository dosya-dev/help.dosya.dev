---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "de",
  "revision": 1,
  "title": "Doppelte Webhook-Verarbeitung verhindern",
  "summary": "Nutzen Sie dosyas Ereignis-ID als Idempotenzschlüssel in einer Transaktion. Automatische und manuelle Neuzustellung dürfen keine Folgeaktion doppelt auslösen.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webhooks/deliver.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/emit.ts; apps/web/src/pages/integrations/webhooks.tsx quellengeprüft. Das Produktionsverhalten dieser Anleitung wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook-Zustellungen deduplizieren",
    "Webhook-Empfänger zuverlässig betreiben",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
Nutzen Sie die Ereignis-ID für fachliche Idempotenz. Automatische Wiederholungen behalten beide IDs. Manuelle Neuzustellung vergibt bewusst eine neue Zustellungs-ID für dieselbe Ereignis-ID und exakt dieselben Nutzdaten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ereignis- und Zustellungs-IDs lesen, Ereignis-ID in einer Transaktion beanspruchen, Wiederholung auslassen und Versuche getrennt verfolgen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Ereignis- und Zustellungs-IDs lesen, Ereignis-ID in einer Transaktion beanspruchen, Wiederholung auslassen und Versuche getrennt verfolgen. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie `X-Dosya-Signature` anhand der Originalbytes. Lesen Sie danach `X-Dosya-Event-Id` und vergleichen Sie den Wert mit der äußeren `id`. Fehlende oder widersprüchliche Werte gelten als ungültige Eingabe.
2. Starten Sie eine Datenbanktransaktion. Tragen Sie die Ereignis-ID in eine Tabelle mit Eindeutigkeitsbedingung ein. Speichern Sie Typ, erste Zustellungs-ID, Empfangszeit und Verarbeitungsstatus. Gewöhnliche Protokolle dürfen keine Nutzdaten enthalten.
3. Bei einem Konflikt beim Einfügen prüfen Sie, ob der bestehende Eintrag festgeschrieben ist. Senden Sie dann 2xx. Wiederholen Sie die Folgeänderung nicht nur wegen einer anderen `X-Dosya-Delivery-Id`.
4. Bei erfolgreichem Einfügen führen Sie die Zustandsänderung aus und schreiben den Idempotenzeintrag in derselben Transaktion oder atomaren Verarbeitung fest. So schließen Sie das Duplikatfenster bei Absturz zwischen Wirkung und Markierung.
5. Behalten Sie jede Zustellungs-ID zur Diagnose im Versuchsprotokoll. Automatische Wiederholungen behalten sie. **Erneut zustellen** vergibt eine neue `whd_…`-ID, kopiert aber die ursprüngliche Ereignis-ID `evt_…`.
6. Erzwingen Sie einen Empfängerfehler, lassen Sie einen Wiederholungsversuch zu und wählen Sie dann **Erneut zustellen** in dieser Zeile. Alle Anfragen müssen zuordenbar bleiben. Die fachliche Tabelle darf sich für diese Ereignis-ID genau einmal ändern.

dosya erzeugt pro ausgelöstem Ereignis genau eine Ereignis-ID. Ein Ereignis kann mehrere abonnierte Endpunkte erreichen. Die Deduplizierung nach Ereignis-ID schützt daher auch dann, wenn ein Empfänger versehentlich mehrfach registriert wurde.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur Webhook-Deduplizierung: dosya-REST-API-Übersicht mit Get API Key und View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Webhook-Deduplizierung: dosya-REST-API-Übersicht mit Get API Key und View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Für das erste geprüfte Ereignis wird genau eine Folgeaktion festgeschrieben. Automatische und manuell vorgemerkte Zustellungen erhalten 2xx, ohne die Aktion zu wiederholen. Die Zustellungs-IDs bleiben zur betrieblichen Nachverfolgung erhalten.

**Duplikate entstehen weiter.** Ereignis-ID-Beanspruchung und fachliche Änderung müssen dieselbe Transaktion nutzen. Ein getrenntes späteres Setzen von „verarbeitet“ kann nach der Änderung scheitern.

**Manuelle Neuzustellung wurde unerwartet ignoriert.** Bei einem schon abgeschlossenen Ereignis ist das richtig. Erstellen Sie einen neuen fachlichen Auftrag, wenn tatsächlich eine zweite Wirkung gewollt ist.

## Weitere Anleitungen

- [Webhook-Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
