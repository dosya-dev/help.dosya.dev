---
{
  "articleId": "hc-webhook-signature",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Webhook-Signaturen prüfen",
  "summary": "Prüfen Sie Zeitstempel und HMAC aus X-Dosya-Signature anhand der unveränderten Anfragebytes. Lehnen Sie Wiederholungsangriffe ab und erneuern Sie offengelegte Signaturschlüssel.",
  "category": "developers",
  "articleSlug": "webhook-signatures",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Headerformat, HMAC-Eingabe, SHA-256-Ausgabe, einmalige Schlüsselanzeige, Originalbytes und Schlüsselerneuerung geprüft: apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/sign.unit.test.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/web/src/pages/integrations/webhooks.tsx; src/pages/developer/api.astro. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-rotate-secret"
  ],
  "keywords": [
    "X-Dosya-Signature prüfen",
    "Webhook-Signatur prüfen",
    "Webhook-HMAC SHA-256",
    "Webhook-Signaturschlüssel",
    "Webhook-Wiederholungsangriff verhindern"
  ],
  "sourceRevision": 6,
  "sourceHash": "73f675fbfa64921b430d255d21d6048cfc37a6923c05ceed3a66800914b93c46"
}
---
Prüfen Sie jeden Webhook vor JSON-Parsen oder Verarbeitung. dosya signiert die genauen Anfragebytes mit dem `whsec_`-Signaturschlüssel des Endpunkts und sendet das Ergebnis in `X-Dosya-Signature`. Eine gültige Signatur belegt Kenntnis dieses Geheimnisses. Nötige Berechtigungsprüfungen des Folgejobs ersetzt sie nicht.

## Signaturformat

Der Header hat genau diese Form:

```text
t=UNIX_SECONDS,v1=64_LOWERCASE_HEX_CHARACTERS
```

Berechnen Sie `HMAC-SHA256(secret, timestamp + "." + raw_body)`. Vergleichen Sie den 32-Byte-Hash in konstanter Zeit mit `v1`. `raw_body` meint unveränderte HTTP-Inhaltsbytes. JSON-Parsen und erneutes Serialisieren, andere Leerzeichen, Unicode-Normalisierung oder geänderte Zeilenenden ergeben einen anderen Hash.

Nutzen Sie `t` gegen Wiederholungsangriffe. dosyas API-Referenz empfiehlt Ablehnung bei mehr als **300 Sekunden** Abweichung von der Empfängerzeit. Synchronisieren Sie die Uhren und prüfen Sie vor dem Einreihen den Zeitstempel. Diese Fünf-Minuten-Prüfung führt Ihr Empfänger aus. dosya weiß nicht, ob Ihre App sie erzwingt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" alt="dosya-Webhook prüfen: Originalbytes behalten, Zeitstempel prüfen, HMAC-SHA256 berechnen und erst danach das Ereignis parsen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erfassen Sie zuerst Bytes, lehnen Sie alte Zeitstempel ab und vergleichen Sie Hashes fester Länge. Parsen Sie JSON erst nach erfolgreicher Authentifizierung. <a class="workflow-map-full" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Richten Sie die Route so ein, dass ein `Buffer` mit Originalbytes verfügbar ist. JSON-Middleware des Frameworks verbraucht oder verändert diese oft. Nutzen Sie daher hier Originalbyte-Verarbeitung vor einem globalen JSON-Parser.

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyDosya(rawBody, signatureHeader, secret, nowSeconds) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? '');
  if (!match) return { ok: false, reason: 'malformed signature' };

  const timestamp = Number(match[1]);
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) {
    return { ok: false, reason: 'stale timestamp' };
  }

  const expected = createHmac('sha256', secret)
    .update(match[1] + '.')
    .update(rawBody)
    .digest();
  const received = Buffer.from(match[2], 'hex');
  const valid = received.length === expected.length && timingSafeEqual(received, expected);
  return valid ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}
```

Übergeben Sie als `rawBody` einen `Buffer`, kein geparstes Objekt. Nach `ok: true` parsen Sie JSON, verlangen außen `id`, `type`, `created`, `workspace_id` und `data` und speichern die Ereignis-ID eindeutig zur Deduplizierung. Senden Sie erst nach zuverlässiger Speicherung 2xx. dosya wiederholt Nicht-2xx und Zeitüberschreitungen. Auch korrekt authentifizierende Empfänger können dasselbe Ereignis erneut erhalten.

## Gültige und ungültige Anfragen testen

1. Öffnen Sie [Integrationen → Webhooks](https://app.dosya.dev/integrations/webhooks) für einen kontrollierten Endpunkt und wählen Sie **Testereignis senden**.
2. Prüfen Sie die Annahme und Erfassung von `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, Ereignistyp und Zeitstempel. Protokollieren Sie weder Signatur noch Signaturschlüssel.
3. Ändern Sie lokal ein Byte der erfassten Anfrage bei gleichem Header. Die Prüfung muss vor JSON-Verarbeitung ablehnen.
4. Testen Sie anderen Signaturschlüssel, fehlenden Header, ungültiges Hex und einen Zeitstempel 301 Sekunden außerhalb des erlaubten Fensters. Nichts davon darf Arbeit einreihen.
5. Stellen Sie das gültige Ereignis erneut zu. Prüfen Sie, dass die eindeutige Ereignis-ID keine doppelte Folgeaktion erlaubt.

**Erfolgreich** in dosya bedeutet: Ihr Endpunkt hat 2xx geliefert. Es belegt keine Signaturprüfung beim Empfänger. Entscheidend sind dortige Tests für gültige und ungültige Anfragen.

## Signaturabweichungen prüfen

| Symptom | Korrektur |
| --- | --- |
| Jede Zustellung scheitert nach Bereitstellung | Route muss Bytes vor JSON-/Formular-Middleware erhalten und den Signaturschlüssel genau dieses Endpunkts nutzen. |
| Nur Nicht-ASCII oder formatierte Nutzdaten scheitern | Textdekodierung und erneutes Serialisieren aus der HMAC-Eingabe entfernen. Empfangene Bytes hashen. |
| Gültiger Verkehr gilt als veraltet | Empfängeruhr synchronisieren. Unix-Sekunden statt Millisekunden vergleichen. |
| Alte erfasste Anfragen gelten weiter | 300-Sekunden-Fenster ergänzen und Ereignis-IDs speichern. |
| Fehler direkt nach **Signaturschlüssel erneuern** | Neu angezeigten Signaturschlüssel übernehmen. Der alte prüft neue Zustellungen sofort nicht mehr. |

Der Wert erscheint unter **Signaturschlüssel** nur beim Erstellen oder Erneuern. Bei Verlust nutzen Sie **Signaturschlüssel erneuern**. Der alte Wert endet ohne Übergangszeit. Der Endpunkt erlaubt 10 Aufrufe pro Konto und Stunde und liefert den neuen Wert einmal. Gelangt er in Quellcodeverwaltung, Protokolle, Screenshots oder Chat, erneuern Sie ihn. Nur die sichtbare Kopie zu löschen genügt nicht.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Seite, getrennt vom Signaturschlüssel eines eigenen Webhook-Endpunkts." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Der eigene Endpunkt zeigt seinen Signaturschlüssel unter **Integrationen → Webhooks**. Ein Zapier-API-Schlüssel ist eine andere Zugangsdatenart und darf nicht zur HMAC-Prüfung dienen. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Aktuelle unveränderte Anfragen mit gespeichertem Endpunkt-Signaturschlüssel werden angenommen. Fehlende, ungültige, alte, geänderte oder falsch signierte Anfragen werden vor Zustandsänderungen abgelehnt. Ein wiederholtes gültiges Ereignis wird ohne erneute fachliche Auswirkung bestätigt.

## Weitere Anleitungen

- [Endpunkt erstellen und testen](/developers/webhook-create)
- [Zustellungsstatus und Wiederholungen prüfen](/developers/webhook-deliveries)
- [Signaturschlüssel erneuern](/developers/webhook-rotate-secret)
