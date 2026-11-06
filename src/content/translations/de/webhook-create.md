---
{
  "articleId": "hc-webhook-create",
  "locale": "de",
  "revision": 1,
  "title": "Einen Webhook-Endpunkt erstellen",
  "summary": "Registrieren Sie einen Workspace-Webhook per App oder REST. Prüfen Sie signierte Ereignisse, Testzustellung, Wiederholungen, Endpunktlimits, Schlüsselerneuerung und Löschen.",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Belege: apps/web/src/pages/integrations/webhooks.tsx; apps/web/src/router.tsx; apps/api/src/pages/api/webhooks/index.ts; apps/api/src/pages/api/webhooks/index.cap.unit.test.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/events.unit.test.ts; apps/api/src/lib/webhooks/guard.ts; apps/api/src/lib/webhooks/guard.unit.test.ts; apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/retry.unit.test.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/sign.unit.test.ts; apps/api/src/lib/ssrf-guard.ts; apps/api/src/lib/upload/finalize-session.ts; src/pages/developer/api.astro; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/webhooks/emit.unit.test.ts; apps/api/src/lib/webhooks/authz.ts; apps/api/src/lib/webhooks/authz.unit.test.ts. Repository-Verträge und Tests lokal geprüft. Keine Produktionsanfragen oder Zugangsdaten verwendet.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "Webhook erstellen",
    "Webhook-Endpunkt",
    "Webhook-Signaturschlüssel",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
Richten Sie einen Cloud-Speicher-Webhook ein, um signierte JSON-Nachrichten an Ihrem eigenen öffentlichen HTTPS-Empfänger zu erhalten. dosya unterstützt `file.uploaded`, `file.deleted` und `share.accessed`. Neue Endpunkte sind sofort aktiv. Stellen Sie daher Empfänger und privaten Schlüsselspeicher bereit, bevor Sie sich auf Produktionsereignisse verlassen.

## Zugriffs- und Empfängervoraussetzungen

Wählen Sie den Workspace, dessen Aktivität Ihren Server erreichen soll. Die Verwaltung erfordert eine Mitgliedschaft und **manage_settings**. Die Standardrollen Inhaber und Admin sowie eigene Rollen mit dieser Berechtigung dürfen Webhooks verwalten. REST-Zugangsdaten brauchen zusätzlich **Vollzugriff**, erlaubte REST API und eine zum Endpunkt passende Workspace-Bindung. API-Schlüssel mit reinem Lese- oder Upload-Zugriff dürfen keine Webhooks verwalten.

Die Empfänger-URL muss HTTPS nutzen und auf öffentlich erreichbare Adressen auflösen. Localhost, private Netze und unzulässige Adressen werden abgelehnt, auch nach späteren DNS-Änderungen. Ein öffentlicher HTTPS-Entwicklungstunnel ist bei gültigem Ziel möglich. `http://localhost` lässt sich nicht registrieren.

Die Obergrenze liegt bei **16 pro Workspace**. Auch inaktive Endpunkte zählen dazu. Im Free-Tarif sind **insgesamt 3 Endpunkte über alle Workspaces hinweg** möglich. Gezählt wird nach erstellendem Konto. Zuerst wird das Workspace-Limit geprüft, dann das Free-Limit. Entscheiden Sie vor dem Löschen, ob Sie den Zustellungsverlauf noch brauchen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="Webhook-Endpunkt erstellen: Endpunkt-URL und dokumentierte Ereignisse eintragen, ein harmloses Ereignis auslösen und dessen Zustellung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Webhook-Endpunkt erstellen: Endpunkt-URL und dokumentierte Ereignisse eintragen, ein harmloses Ereignis auslösen und dessen Zustellung prüfen. <a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: in der App erstellen

1. Öffnen Sie [Integrationen → Webhooks](https://app.dosya.dev/integrations/webhooks) im gewünschten aktiven Workspace.
2. Wählen Sie **Endpunkt anlegen**. Tragen Sie im Dialog **Neuer Webhook-Endpunkt** die **Endpunkt-URL** ein.
3. Wählen Sie unter **Ereignisse** mindestens **Datei hochgeladen**, **Datei gelöscht** oder **Freigabelink aufgerufen**. Ergänzen Sie bei Bedarf **Beschreibung** zum Wiedererkennen des Empfängers.
4. Wählen Sie **Endpunkt erstellen**. Nicht-HTTPS-Adressen melden **Geben Sie eine gültige HTTPS-Adresse ein.**, eine leere Ereignisauswahl **Wählen Sie mindestens einen Ereignistyp.**
5. Wählen Sie unter **Signaturschlüssel** die Aktion **Kopieren**. Speichern Sie den Wert `whsec_` vor dem Schließen privat in der Empfängerkonfiguration. Er wird nicht erneut gezeigt.
6. Die Karte sollte **Aktiv** und die abonnierten Ereignisnamen zeigen. Wählen Sie **Testereignis senden** und prüfen Sie **Zustellungen** sowie Empfängerprotokoll.

Der Test sendet künstliches `file.uploaded` mit `data.test: true`, `file_id: "test_file"`, `name: "test.txt"` und `size: 12`. Dabei entsteht keine echte Datei. Er wird auch bei ausschließlich anderem Ereignisabonnement gesendet. Der Empfänger sollte dieses Testereignis bewusst erkennen und entsprechend behandeln. **Testereignis gesendet** bestätigt den Auslöser. Prüfen Sie den erfolgreichen Zustellungsstatus und den Eintrag beim Empfänger, um den Empfang zu belegen.

## Per REST registrieren und testen

Setzen Sie `DOSYA_API_KEY` privat auf einen berechtigten API-Schlüssel mit Vollzugriff. Ersetzen Sie Workspace- und Empfängerbeispiele durch Ihre Werte:

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com` ist ein nicht funktionsfähiger Platzhalter. Antwort **201** enthält `ok: true` und `webhook` mit `id`, `workspace_id`, `url`, `events`, `description`, `active: 1`, `source`, `secret` und `created_at`. Kopieren Sie `webhook.secret` privat in die Empfängerkonfiguration, nie ins API-Schlüsselfeld. Der Signaturschlüssel prüft ausgehende Webhook-Ereignisse. Er ist kein REST-Anmeldetoken.

Lesen Sie `webhook.id` aus und senden Sie nach dem Speichern des Signaturschlüssels den Test:

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Die Testantwort liefert `delivery_id`. Die Zustellung kann noch laufen. Die Liste nennt Status, Versuche, Antwortcode und erfasste Fehler. Entfernen Sie `webhook-created.json`, nachdem Sie den nur einmal angezeigten Signaturschlüssel gespeichert haben. `GET /api/webhooks?workspace_id=…` listet Endpunkte ohne Geheimnisse.

## Jede empfangene Anfrage prüfen

Der Empfänger erhält HTTP-**POST** mit `Content-Type: application/json`, `User-Agent: dosya-webhooks/1` und diesen Headern:

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id`: stabile Ereignis-ID
- `X-Dosya-Event-Type`: Ereignisname
- `X-Dosya-Delivery-Id`: ID des Zustellungsdatensatzes

Das äußere JSON-Objekt enthält `id`, `type`, `created` in Unix-Sekunden, `workspace_id` und `data`. Ein Upload-Ereignis liefert `file_id`, `name`, `size` in Bytes, `folder_id`, `version` und `is_new_version`. Es benachrichtigt den Empfänger, enthält aber weder Dateibytes noch Download-Berechtigung.

Prüfen Sie HMAC-SHA256 mit dem Signaturschlüssel über `timestamp + "." + raw_body`. Behalten Sie vor dem JSON-Parsen die Originalbytes. Erneutes Serialisieren kann die Signatur ändern. Vergleichen Sie in konstanter Zeit und lehnen Sie mehr als **300 Sekunden** von Ihrer Uhr abweichende Zeitstempel ab. Diese Node.js-Funktion nutzt nur eingebaute Kryptografie:

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

Parsen und reihen Sie das Ereignis erst nach erfolgreicher Prüfung ein. Speichern Sie vor fachlichen Aktionen einen Eintrag zur Deduplizierung nach der äußeren `id`. Automatische Wiederholungen behalten Ereignis- und Zustellungs-ID. Manuelle Neuzustellung nutzt eine neue Zustellungs-ID für dasselbe Ereignis und dieselben Nutzdaten. 2xx vor zuverlässiger Speicherung kann später verlorene Arbeit bestätigen.

## Zustellungszeiten und Wiederherstellung

Jede **2xx**-Antwort gilt als Erfolg. Der Empfänger hat **10 Sekunden** Zeit. Bestätigen Sie den Empfang schnell und legen Sie längere Verarbeitung in eine persistente Warteschlange. Nicht-2xx, Zeitüberschreitungen und URL-Prüffehler zählen als Fehlversuche. Eine zulässige Weiterleitung ist möglich. Eine zweite gilt als Fehler. Eine direkte stabile URL lässt sich leichter prüfen als Weiterleitungsketten.

Es gibt **insgesamt 6 Versuche**. Der erste beginnt sofort. Nach Fehlern folgen **30 Sekunden, 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden** Abstand, gemessen ab dem vorigen Fehlversuch. Planung und Netz können verzögern. Das sind keine garantierten Zustellungsfristen.

Nach **15 aufeinanderfolgenden Fehlversuchen über Ereignisse hinweg** wird der Endpunkt automatisch deaktiviert. Erfolg setzt die Fehlerfolge zurück. Reparieren Sie den Empfänger, prüfen Sie **Zustellungen** und wählen Sie auf der deaktivierten Karte **Aktivieren**. Das leert den Fehlerzähler. Aktivieren Sie einen unverändert defekten Empfänger nicht erneut.

Nutzen Sie für gespeicherte Zustellungen **Erneut zustellen** im aufgeklappten Protokoll oder `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`. Es entsteht ein neuer Datensatz mit ursprünglicher Ereignis-ID und Nutzdaten. Verhindern Sie Duplikate, damit Wiederholungen keine Jobs, Rechnungen oder externen Aktionen verdoppeln. Test und Neuzustellung erlauben je **20 Aufrufe pro Konto in 300 Sekunden**. Beachten Sie `Retry-After` bei **429**.

## Einrichtungsfehler und endgültige Änderungen

| Fehler | Behebung |
| --- | --- |
| **400**, `Endpoint URL not allowed: …` | HTTPS, DNS oder genannten Adressprüffehler korrigieren. URL wird bei Registrierung und Zustellung geprüft. |
| **400**, `events must be a non-empty array` | Mindestens einen unterstützten Ereignisnamen senden. |
| **400**, `unknown event type: …` | Genau `file.uploaded`, `file.deleted` oder `share.accessed` nutzen. |
| **403**, `API key scope 'full' required` | Berechtigte Zugangsdaten mit Vollzugriff nutzen. Rollenänderung allein erweitert keinen beschränkten API-Schlüssel. |
| **403**, `You don't have permission to manage webhooks` | Workspace-Admin um **manage_settings** bitten. |
| **400**, `Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | Workspace-Endpunkte prüfen, auch deaktivierte. |
| **403**, `The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | Selbst erstellte Endpunkte aller Workspaces prüfen. |
| **404**, `Webhook not found` oder `Delivery not found` | IDs und Endpunktzuordnung vor Wiederholung prüfen. |

**Signaturschlüssel erneuern** erzeugt einen neuen Wert und macht den alten sofort ohne Übergangsfrist ungültig. Bereiten Sie den Empfänger für den schnellen Wechsel vor. Speichern Sie den neuen Wert und entfernen Sie den alten. Per REST führt `POST /api/webhooks/{id}/roll-secret` die Erneuerung aus. Die Antwort enthält `secret` nur einmal. Erlaubt sind **10 Erneuerungen pro Konto und Stunde**. Falls Sie den angezeigten Wert nicht sichern, erneuern Sie den Signaturschlüssel erneut.

**Bearbeiten** ändert URL, Ereignisse, Beschreibung und Aktiv-Status. **Löschen** verlangt Bestätigung und entfernt Endpunkt **und Zustellungsverlauf** endgültig. Das ist nicht rückgängig zu machen. Künftige Zustellungen stoppen. Bereits bei anderen Servern empfangene Ereignisse oder Daten lassen sich nicht zurückholen.

Das Protokoll behält bis zu **500 Zeichen** der Empfängerantwort. Senden Sie eine kurze neutrale Bestätigung ohne Zugangsdaten oder vertrauliche Inhalte. Protokollieren Sie Ereignis- und Zustellungs-IDs sowie bereinigte Fehler, keine Geheimnisse, Signaturen oder vollen vertraulichen Nutzdaten. Lösen Sie nach dem künstlichen Test ein harmloses abonniertes Ereignis aus. Prüfen Sie dessen einmalige Annahme vor produktiven Folgeaktionen.

## Erwartetes Ergebnis

Der Endpunkt ist **Aktiv** im gewählten Workspace. Der Empfänger prüft die Signatur und speichert ein Ereignis. **Zustellungen** zeigt Erfolg für künstlichen Test und harmloses abonniertes Ereignis. Der Empfänger hält den Signaturschlüssel privat. Endpunktlisten zeigen ihn nicht.

## Weitere Anleitungen

- [REST-Anmeldung einrichten](/developers/rest-api-quickstart)
- [Integrations-API-Schlüssel erstellen oder widerrufen](/developers/api-key)
