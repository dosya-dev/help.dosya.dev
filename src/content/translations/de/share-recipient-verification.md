---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "de",
  "revision": 1,
  "title": "Empfänger mit einem Bestätigungscode bestätigen",
  "summary": "Nutzen Sie den sechsstelligen Code einer privaten Freigabe. Die E-Mail nennt 10 Minuten, der Server akzeptiert den Code derzeit 15 Minuten.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts geprüft. In Produktion wurde kein Code angefordert.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "Empfänger einer Freigabe bestätigen",
    "Zugangscode für Dateifreigabe",
    "Code für private Freigabe",
    "sichere Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Eine private dosya-Freigabe öffnet sich erst nach dem Nachweis des Zugriffs auf ein eingeladenes Postfach. Der sechsstellige Code gilt serverseitig 15 Minuten. Nach Erfolg erhält dieser Browser oder die App 30 Minuten Zugriff. Ein dosya-Konto ist nicht nötig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Privaten Link öffnen: eingeladene E-Mail eingeben, sechsstelligen Code bestätigen und freigegebene Datei öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie die eingeladene Adresse und den neuesten Code zeitnah. Die E-Mail nennt 10 Minuten, der Server erlaubt derzeit 15. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor der Codeeingabe

Diese Prüfung erscheint nur bei Links mit **Nur diese Personen können den Link öffnen**. Geben Sie die genau eingeladene Adresse ein; dosya normalisiert sie zu Kleinbuchstaben. Die Antwort lautet immer **If that address was invited, a code is on its way.** Ob die Adresse eingeladen ist, bleibt dabei offen. Die Empfängerliste wird nicht offengelegt.

Eine erneute Anforderung ersetzt den noch offenen Code. Jeder Code erlaubt fünf falsche Eingaben. Je Link und Besucher-IP sind fünf Codeanforderungen in 15 Minuten erlaubt, Codeprüfungen dagegen zehn im selben Zeitraum. Diese Endpunktgrenzen gelten getrennt von den fünf falschen Codeeingaben.

## Schritte

1. Öffnen Sie die private Freigabe-URL. Mobil erscheint **Dieser Link ist nur für Sie.**.
2. Geben Sie die Adresse ein, an die der Absender die Freigabe gesendet hat, und wählen Sie **Code an mich senden**.
3. Öffnen Sie die E-Mail mit dem Betreff **Your dosya.dev access code**. Sie nennt Absender oder Inhalt, sofern verfügbar. Die Nachricht nennt 10 Minuten, der Server speichert und akzeptiert den Code 15 Minuten.
4. Kehren Sie zur selben Freigabeseite zurück und geben Sie den aktuellen sechsstelligen Code ein.
5. Wählen Sie **Prüfen**. Nach erfolgreicher Prüfung setzt dosya die Empfängerfreigabe für genau diese URL und lädt die Freigabe neu.
6. Hat der Link auch ein Passwort, erfüllen Sie die separate Prüfung **Passwort erforderlich**.
7. Öffnen oder laden Sie die Datei im erlaubten Umfang herunter. Reine Ansichtsfreigaben bieten auch nach erfolgreicher Identitätsbestätigung keine Downloads.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Aktivität eines beschränkten Links: eingeladene Empfänger nach E-Mail-Codebestätigung als bestätigt oder noch nicht geöffnet markiert." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ein erfolgreicher Code markiert die eingeladene Adresse für den Inhaber als bestätigt. Einzelne Zugriffsprotokolleinträge bleiben anonym. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler bei der Bestätigung beheben

- **That code is not correct** verbraucht einen der fünf Versuche. Prüfen Sie die neueste Nachricht und geben Sie alle sechs Ziffern erneut ein.
- **That code has expired. Request a new one.** bedeutet: Mehr als 15 Minuten sind vergangen. Kehren Sie zur Adresseingabe zurück und fordern Sie einen neuen Code an.
- **Too many incorrect codes. Request a new one.** folgt nach der fünften falschen Eingabe. Fordern Sie einen neuen Code an.
- **Request a new code to continue** bedeutet: Für diesen Empfänger ist kein aktiver Code gespeichert.
- **Could not send the code. Try again shortly.** meldet eine gescheiterte E-Mail-Zustellung. Warten Sie vor der nächsten Anforderung.
- Warten Sie bei einer Begrenzungsmeldung die genannte Frist ab. Weitere Klicks verlängern den alten Code nicht.

Erfolg speichert die Adresse als bestätigt und sendet dem Ersteller eine App-Benachrichtigung mit der bestätigten eingeladenen E-Mail. Die Zugriffsfreigabe endet nach 30 Minuten. Ein späterer Besuch kann erneut einen Code verlangen, obwohl die Einladungsliste weiter **Verifiziert** zeigt.

Die 10 Minuten im E-Mail-Text und 15 Minuten serverseitige Gültigkeit stimmen derzeit nicht überein. In Minute 11–15 kann der neueste Code noch funktionieren, sofern Versuche übrig sind und der Link verfügbar ist. Ein neuer Code ersetzt ihn sofort. Nach 15 Minuten gilt der Fehler für abgelaufene Codes.

## Erwartetes Ergebnis

Der Inhalt lädt erst nach Erfolg des aktuellen Codes eines eingeladenen Postfachs. Nicht eingeladene Adressen erhalten keinen Zugriff. Aufgebrauchte oder abgelaufene Codes scheitern. Eine weitergeleitete URL allein reicht nicht.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Linkaktivität prüfen](/sharing/link-activity)
