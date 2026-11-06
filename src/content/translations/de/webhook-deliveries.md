---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "de",
  "revision": 1,
  "title": "Webhook-Zustellungen prüfen und erneut senden",
  "summary": "Lesen Sie Webhook-Zustellungsstatus, Antwortdetails, Wiederholungszeiten und Kennungen. Korrigieren Sie den Empfängerdienst und stellen Sie danach sicher erneut zu.",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Zustellungsfelder, UI-Labels, Seiten, Wiederholungszeiten, Zeitgrenze, Antworterfassung, Neuzustellung, Anfragelimits und automatische Deaktivierung geprüft: apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/retry.unit.test.ts; apps/api/src/pages/api/internal/webhooks/retry.ts. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "Webhook-Zustellungsprotokoll",
    "Webhook wiederholen",
    "Webhook erneut zustellen",
    "Webhook-Fehlerstatus",
    "Webhook-Zeitüberschreitung"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
Das Zustellungsprotokoll nennt Versuche, nächste Wiederholung und Empfängerantwort. Trennen Sie damit Fehler bei Ereigniserzeugung, Netzwerk, Signatur und Anwendung. Korrigieren Sie den Empfänger vor einer manuellen Neuzustellung.

## Schritte

Öffnen Sie [Integrationen → Webhooks](https://app.dosya.dev/integrations/webhooks), wählen Sie den gewünschten Workspace und Endpunkt, dann **Zustellungen**. **Letzte Zustellungen** zeigt zehn Zeilen pro Seite mit diesen Spalten:

- **Ereignis** nennt den abonnierten `event_type`, etwa `file.uploaded`.
- **Erstellt** nennt die Anlagezeit des Zustellungsdatensatzes.
- **Status** ist **Ausstehend**, **Erfolgreich** oder **Fehler**.
- **Antwort** zeigt HTTP-Status, **Fehler** bei erfasstem Transportfehler oder `-` ohne gespeichertes Ergebnis.
- **Versuche** zählt abgeschlossene Anfragen einschließlich der ersten.
- **Nächster Versuch** ist nur bei noch ausstehender fehlgeschlagener Zustellung gefüllt.

Bewegen Sie den Zeiger auf **Antwort**, um Fehler oder Antwortausschnitt zu lesen. dosya behält höchstens die ersten 500 Zeichen. Senden Sie daher kurze neutrale Inhalte wie `ok`. Bestätigungen dürfen keine Token, privaten Daten, Stacktraces oder Anfrage-Nutzdaten wiedergeben.

Jede ausgehende Anfrage trägt `X-Dosya-Event-Id` und `X-Dosya-Delivery-Id`. Automatische Versuche behalten beide Kennungen. **Erneut zustellen** erzeugt eine neue Zustellungs-ID für die ursprüngliche Ereignis-ID und JSON-Nutzdaten. Deduplizieren Sie fachliche Arbeit nach Ereignis-ID, damit beide Wege sicher bleiben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="Webhook-Fehlerbehebung von der Zustellungszeile über Empfängerkorrektur und Neuzustellung bis zur Prüfung ohne doppelte Wirkung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beginnen Sie mit Ereignis- und Zustellungs-IDs. Beheben Sie den erfassten Fehler. Prüfen Sie dann, dass dasselbe Ereignis keine zweite fachliche Aktion auslöst. <a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Automatische Wiederholungen verstehen

HTTP 200 bis 299 gilt als Erfolg. Nicht-2xx, Netzwerkfehler, abgelehnte URL oder nicht binnen **10 Sekunden** fertiger Empfänger zählen als Fehlversuch. dosya folgt einer zulässigen HTTPS-Weiterleitung. Eine weitere bleibt ein Nicht-2xx-Fehler.

Es gibt **insgesamt sechs Versuche**. Nach dem sofortigen ersten Fehlversuch werden weitere nach **30 Sekunden, 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden** geplant. Warteschlange und Netz können länger brauchen. Nach dem sechsten Fehler wird die Zustellung **Fehler** und hat keine nächste Wiederholung.

Nach 15 aufeinanderfolgenden Fehlversuchen über Ereignisse hinweg wird der Endpunkt **Deaktiviert**. Jeder Erfolg setzt die Fehlerfolge zurück. Wenn **Nach wiederholten Fehlern automatisch deaktiviert.** angezeigt wird, reparieren Sie zuerst den Empfänger und wählen Sie danach **Aktivieren**. Dadurch wird der Zähler geleert, verpasste Produktaktionen werden jedoch nicht nachgeliefert.

## Fehlversuch prüfen

1. Sichern Sie Ereignis-ID, Zustellungs-ID, Typ, HTTP-Antwort und Zeit im Vorfallsbericht. Lassen Sie Signatur und Signaturschlüssel weg.
2. Ordnen Sie die Zustellungs-ID dem Empfänger-Zugriffsprotokoll zu. Keine Anfrage deutet meist auf DNS, TLS, öffentliche Adressprüfung, Firewall oder Zeitüberschreitung.
3. Prüfen Sie bei 4xx Signaturauswertung, Route oder Anmelde-Middleware. Beheben Sie bei 5xx den Anwendungsfehler vor Wiederholung.
4. Der Handler muss Originalbytes lesen und vor JSON-Parsen `X-Dosya-Signature` prüfen.
5. Spielen Sie erfasste Nutzdaten nur in kontrollierter Testumgebung ab. Nutzen Sie bewusst ungültige Signatur als Negativtest. Umgehen Sie die Produktionsprüfung nie für eine grüne Zeile.
6. Der Empfänger muss Eintrag zur Deduplizierung und eingereihten Job vor 2xx speichern.

Lässt sich **Zustellungen** nicht öffnen, prüfen Sie Workspace-Mitgliedschaft und die Berechtigung `manage_settings` zur Webhook-Verwaltung. Die REST API braucht zusätzlich Zugangsdaten mit Vollzugriff, sonst kommt `API key scope 'full' required`.

## Nach Korrektur erneut zustellen

Wählen Sie **Erneut zustellen** in der betroffenen Zeile. **Erneute Zustellung vorgemerkt** bestätigt einen neuen Datensatz, keine Annahme beim Empfänger. Kehren Sie zu Seite 1 zurück und laden Sie **Letzte Zustellungen** neu. Die neue Zeile sollte bei Erfolg 2xx und einen Versuch zeigen.

Die REST-Reihenfolge lautet:

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Die Liste akzeptiert `page` und begrenzt `per_page` auf **10–100**, Standard 25. Fehlende Endpunkte melden `Webhook not found`. Falsche Endpunktzuordnung einer Zustellung meldet `Delivery not found`. Manuelle Neuzustellung erlaubt **20 Aufrufe pro Konto in 300 Sekunden**. Darüber kann 429 mit `Retry-After` kommen.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Seite ohne Zustellungsverlauf eigener Webhook-Endpunkte." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Der Zustellungsstatus eigener Webhooks steht unter **Integrationen → Webhooks**. Die Zapier-Einrichtung ist eine getrennte Seite. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die neue Zustellung erreicht **Erfolgreich**. Empfängerprotokoll, Ereignis- und Zustellungs-IDs passen zusammen. Der Folgezustand ändert sich einmal. Behalten Sie die alte Fehlerzeile als Vorfallsbeleg. Webhook-Löschen entfernt Endpunkt und ganzen Verlauf endgültig.

## Weitere Anleitungen

- [Abonnierte Ereignistypen wählen](/developers/webhook-events)
- [Signaturen vor der Verarbeitung prüfen](/developers/webhook-signatures)
- [Webhook-Zustellungsfehler beheben](/troubleshooting/webhooks)
