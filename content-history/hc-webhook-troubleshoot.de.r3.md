---
{
  "articleId": "hc-webhook-troubleshoot",
  "locale": "de",
  "revision": 3,
  "title": "Fehler bei dosya-Webhook-Zustellungen beheben",
  "summary": "Prüfen Sie Webhook-Erreichbarkeit, Signatur, Zeitgrenze, HTTP-Antworten, Wiederholungen, automatische Abschaltung, Duplikate, erneute Zustellung und Erneuerung des Signaturschlüssels.",
  "category": "troubleshooting",
  "articleSlug": "webhooks",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/ssrf-guard.ts quellengeprüft. Keinen externen Empfänger kontaktiert. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "dosya-Webhook gescheitert",
    "X-Dosya-Signature stimmt nicht",
    "Webhook-Zeitgrenze und Wiederholung",
    "Webhook automatisch deaktiviert"
  ],
  "sourceRevision": 6,
  "sourceHash": "fad08d86c73b7e17f1a37397fd342cc8263f782fba0f9fedc5f79b9224d17d3f"
}
---
Nutzen Sie **Zustellungen** und das Empfängerprotokoll für dieselbe Zustellung. Die Tabelle nennt Ereignis, Erstellungszeit, Status, Antwort, Versuche und nächste Wiederholung. Der Empfänger sollte nicht geheime Ereignis- und Zustellungs-IDs protokollieren. Deaktivieren Sie die Signaturprüfung nie zur Diagnose am Produktionsendpunkt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhooks-workflow-map-2026-10-14.webp" alt="Webhook-Fehlerbehebung: Zustellungszeile lesen, Empfängerprotokoll per Zustellungs-ID zuordnen, Original-HMAC prüfen, Antwort beheben und einmal neu zustellen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lassen Sie eine fehlgeschlagene Zustellung stehen, während Sie den Empfänger reparieren. Stellen Sie sie erst erneut zu, wenn der Empfänger die Anfrage authentifizieren und das Ereignis zuverlässig speichern kann. <a class="workflow-map-full" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Integrationen → Webhooks** im Workspace des Endpunkts.
2. Prüfen Sie **Aktiv** und das erwartete Ereignis: `file.uploaded`, `file.deleted` oder `share.accessed`.
3. Klappen Sie **Zustellungen** auf. Öffnen Sie die Fehlerzeile. Sichern Sie Ereignistyp, Zustellungs- und Ereigniskennungen, Antwortstatus, Versuche, nächste Wiederholung, Fehler und bereinigten Antwortausschnitt.
4. Vergleichen Sie den Zeitstempel des Versuchs mit den Empfänger- und Edge-/Proxy-Protokollen. Fehlt eine Anfrage, deutet das auf URL-/DNS-/SSRF-Prüfung, Verbindung oder vorgeschalteten Proxy hin. Eine abgelehnte Anfrage deutet auf die Prüfung oder Verarbeitung beim Empfänger.

Die Verwaltung erfordert eine Workspace-Mitgliedschaft und **manage_settings**. Inhaber und Admins haben diese Berechtigung standardmäßig. Wenn **Webhooks** fehlt oder 403 **You don't have permission to manage webhooks** erscheint, passen Sie die Workspace-Rolle an. Die Erneuerung des Signaturschlüssels erweitert die Berechtigungen eines Mitglieds nicht.

## Fehler auf dem Weg zum Empfänger eingrenzen

| Symptom | Behebung |
| --- | --- |
| Beim Erstellen oder Ändern der URL erscheint **Endpoint URL not allowed: …** | Öffentlichen HTTPS-Empfänger nutzen. Localhost, private Netze und unzulässige DNS-/Adressziele werden bei Registrierung und Zustellung abgelehnt. |
| Kein POST beim Empfänger | Gespeicherte URL, öffentliches DNS/TLS, Proxy, Firewall und Aktiv-Status prüfen. Nach URL-Prüffehler in der Zustellung suchen. |
| Antwort 3xx | Endgültige stabile HTTPS-URL einrichten. dosya folgt höchstens einer zulässigen Weiterleitung. Die zweite gilt als Fehler. |
| Zeitgrenze überschritten | Nach Authentifizierung und persistenter Speicherung in der Warteschlange bestätigen. Empfänger hat 10 Sekunden; längere Verarbeitung asynchron ausführen. |
| 4xx/5xx | Empfängerprotokoll nach `X-Dosya-Delivery-Id` prüfen. Route korrigieren, erst nach Annahme 2xx senden. Jede andere Antwort ist ein gescheiterter Versuch. |
| Signaturabweichung | Unveränderte Anfragebytes mit aktuellem `whsec_…`-Geheimnis prüfen. JSON vor HMAC weder parsen noch umformatieren. |
| **Nach wiederholten Fehlern automatisch deaktiviert.** | Empfänger reparieren und testen, dann **Aktivieren**. Dies setzt den Zähler aufeinanderfolgender Fehler zurück, repariert keine alten Zustellungen. |
| Ereignis doppelt verarbeitet | Nach Ereignis-`id` im äußeren JSON-Objekt deduplizieren. Wiederholungen behalten die Ereigniskennung. Manuelle Neuzustellung erzeugt eine neue Zustellungszeile für dasselbe Ereignis und dieselben Daten. |

dosya signiert `timestamp + "." + raw_body` mit HMAC-SHA256. Header: `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`. Vergleichen Sie den Hash in konstanter Zeit. Lehnen Sie Zeitstempel mit mehr als 300 Sekunden Abweichung von der Empfängeruhr ab. Protokollieren Sie auch `X-Dosya-Event-Id`, `X-Dosya-Event-Type` und `X-Dosya-Delivery-Id`. Keiner ersetzt die Signaturprüfung.

Nach **Signaturschlüssel erneuern** ist das alte Geheimnis sofort ungültig. Aktualisieren Sie den Empfänger mit dem neu angezeigten Wert. Es gibt keine Übergangszeit. Geht die Anzeige verloren, rotieren Sie erneut. Halten Sie Signaturen und Geheimnisse aus Anfrageprotokollen heraus.

## Wiederholungszeiten verstehen

Eine Zustellung hat insgesamt sechs Versuche. Der erste beginnt sofort. Nach Fehlern folgen 30 Sekunden, 2 Minuten, 10 Minuten, 1 Stunde und 6 Stunden Wartezeit. Zeitplanung und Netzwerk können die Zustellung verzögern. Nach dem sechsten Fehler bleibt die Zustellung gescheitert.

Fünfzehn aufeinanderfolgende Fehlversuche über Ereignisse hinweg deaktivieren den Endpunkt. Jeder erfolgreiche Versuch setzt den Fehlerzähler zurück. Aktivieren Sie erst nach erfolgreichem kontrolliertem Test wieder, sonst beginnen die Fehler erneut.

dosya behält höchstens 500 Zeichen der Empfängerantwort. Senden Sie eine kurze, neutrale Bestätigung. Nehmen Sie keine Zugangsdaten, Stacktraces oder privaten Inhalte in diese Antwort auf.

## Kontrollierten Test senden

Wählen Sie **Testereignis senden**. Das erzeugt ein synthetisches Ereignis `file.uploaded` mit `test: true`, Datei-ID `test_file`, Name `test.txt` und Größe 12. Es wird auch gesendet, wenn der Endpunkt nur ein anderes Ereignis abonniert. Der Empfänger sollte das Testflag erkennen statt Produktionsinhalte anzunehmen.

**Testereignis gesendet** bestätigt nur die Einreihung. Laden Sie **Zustellungen** neu. Warten Sie auf **Erfolgreich**. Prüfen Sie, ob beim Empfänger genau ein authentifiziertes Ereignis gespeichert wurde. Test und manuelle Neuzustellung erlauben je 20 Aufrufe pro Person in 300 Sekunden. Beachten Sie `Retry-After` bei 429.

Lösen Sie nach dem künstlichen Test ein harmloses vom Endpunkt tatsächlich abonniertes Ereignis aus. Prüfen Sie Workspace und Nutzdatenmetadaten. Bestätigen Sie, dass die nachgelagerte Verarbeitung genau einmal ausgeführt wurde.

## Sicher erneut zustellen

Prüfen Sie vor **Erneut zustellen**, ob die ursprüngliche Anfrage bereits einen Folgezustand geändert hat. Bei einer Zeitüberschreitung oder verlorenen Antwort kann der Empfänger erfolgreich gewesen sein, während dosya einen Fehler erfasst. Suchen Sie zuerst nach der Ereignis-ID. Machen Sie die Verarbeitung idempotent und stellen Sie erst dann einmal erneut zu. **Erneute Zustellung vorgemerkt — Ein neuer Zustellungsversuch ist vorgemerkt.** ist kein Endergebnis. Prüfen Sie die neue Zeile.

Wenn Sie den Endpunkt löschen, wird der Zustellungsverlauf endgültig entfernt. Bereits empfangene Nutzdaten werden nicht zurückgeholt. Sichern Sie vorher Belege, die keine geheimen Informationen enthalten. Auch beim Erneuern des Signaturschlüssels wird der alte Wert sofort und endgültig ungültig.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Einrichtung zum Vergleich: Zapier-Automation ist von eigenem Webhook-Endpunkt und dessen Zustellungsprotokoll getrennt." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie für Ihren eigenen HTTPS-Empfänger Integrationen → Webhooks mit Zustellungsverlauf. Die gezeigte Zapier-Einladung hat einen getrennten Verbindungs- und Aufgabenverlauf. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die neue Testzustellung erreicht den richtigen HTTPS-Endpunkt, besteht die Signaturprüfung des Originalinhalts einmal, erhält vor Ablauf der Zeitgrenze eine Erfolgsantwort und verursacht keinen doppelten Nebeneffekt.

## Zugeordnete Belege an Support senden

Nennen Sie Endpunkt-, Ereignis- und Zustellungs-IDs, Ereignistyp, UTC- und Ortszeit des Versuchs, Antwortstatus, Versuchszahl, bereinigten Ausschnitt und Fehler, Empfängerframework und ob Edge und App die Anfrage erhalten haben. Senden Sie keine Signaturschlüssel, vollständigen Signaturen, Autorisierungsheader, privaten Nutzdatenfelder oder Zugangsdaten.

## Weitere Anleitungen

- [Webhook erstellen](/developers/webhook-create)
- [Signaturen prüfen](/developers/webhook-signatures)
- [Zustellungen prüfen](/developers/webhook-deliveries)
