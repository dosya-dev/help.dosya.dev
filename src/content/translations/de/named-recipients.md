---
{
  "articleId": "hc-named-recipients",
  "locale": "de",
  "revision": 1,
  "title": "Für benannte E-Mail-Empfänger freigeben",
  "summary": "Senden Sie einen privaten Link an bestimmte Adressen. Testen Sie die Einmalcode-Prüfung und verstehen Sie, was bei Weiterleitung der URL passiert.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-12 aktuellen englischen E-Mail-Dialog, öffentliche Codeprüfung, Freigabe- und Analyseansichten, Web-/API-Code und gezielte Empfängertests geprüft. Aufnahmen mit isolierten lokalen Testdaten und erfundenen Adressen. Bestätigt: ein beschränkter Link für höchstens 50 eindeutige kleingeschriebene Adressen, neutrale Codeantworten, 15-Minuten-Codegültigkeit, fünf falsche Versuche je Code, zehn Anfrageversuche je IP-Zeitfenster, Empfängerfreigabe-Cookies, unabhängige optionale Passwortprüfung und Verhalten bei Weiterleitung. Keine Produktions-E-Mail versandt.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "privater Freigabelink",
    "benannte Empfänger",
    "per E-Mail freigeben",
    "Einmalcode",
    "E-Mail bestätigen",
    "weitergeleiteter Link",
    "Empfängerbeschränkung"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
Nutzen Sie **Teilen → Per E-Mail** und lassen Sie **Nur diese Personen können den Link öffnen.** aktiviert. dosya erstellt einen beschränkten Freigabelink für diese Adressen. Jeder Empfänger muss eine eingeladene Adresse eingeben und einen sechsstelligen Code bestätigen, bevor die Datei ausgeliefert wird.

Ein gewöhnlicher öffentlicher Freigabelink wird durch E-Mail-Versand nicht beschränkt. Erst das Kontrollkästchen stellt von öffentlichem Zugriff auf benannte Empfänger um.

## Vor dem Start

- Schließen Sie den Upload ab und prüfen Sie, dass Sie Freigabelinks erstellen dürfen.
- Sammeln Sie die genauen Adressen. Ein beschränkter Link erlaubt bis zu 50 unterschiedliche Empfängeradressen.
- Nutzen Sie zum Test erfundene oder Wegwerfadressen. Veröffentlichen Sie weder endgültige URL noch Empfängerliste.
- Entscheiden Sie über ein Passwort als zweite unabhängige Prüfung. Empfängerbeschränkung und Passwort verlangen beide Prüfungen.

## Schritte: privaten Freigabelink senden

1. Öffnen Sie bei der Datei die Aktion **Teilen**.
2. Wählen Sie **Per E-Mail**.
3. Geben Sie eine Adresse ein und drücken Sie **Enter**, Komma oder Leertaste. Mehrere Adressen können Sie mit Kommas, Semikolons, Leerzeichen oder Zeilenumbrüchen einfügen.
4. Prüfen Sie jeden Adresseintrag. Duplikate werden nach Normalisierung zu Kleinbuchstaben ignoriert.
5. Lassen Sie **Nur diese Personen können den Link öffnen.** aktiviert. Der Erklärungstext bestätigt Einmalcodes und dass Weiterleitung allein niemandem weiteren Zugriff gibt.
6. Wählen Sie **Gültig für** und bei Bedarf **Weitere Einstellungen**. Ergänzen Sie bei nötigem Kontext eine Nachricht.
7. Wählen Sie **Senden**. Lesen Sie die Bestätigung, besonders bei fehlgeschlagenen E-Mail-Zustellungen.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="dosya-Teilen-Dialog auf Per E-Mail mit zwei erfundenen Empfängeradressen und aktivierter Beschränkung auf diese Personen." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Adresseinträge bestimmen, wer bestätigen darf. Lassen Sie die Beschränkung aktiv, wenn Weiterleitung der URL keinen Zugriff geben darf. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Ohne Beschränkung erhalten die gelisteten Personen weiter die E-Mail, aber der Freigabelink ist öffentlich. Jede Person mit einer empfangenen oder weitergeleiteten URL kann ihn im Rahmen der übrigen Regeln öffnen.

## Empfängerbestätigung

1. Öffnen Sie die E-Mail-URL. Die Seite zeigt **This file was shared privately**, ohne die Datei offenzulegen.
2. Geben Sie dieselbe eingeladene Adresse ein und wählen Sie **Send code**.
3. Die Antwort ist immer neutral; anhand der URL lässt sich nicht erkennen, welche Adressen eingeladen sind.
4. Prüfen Sie dieses Postfach, kehren Sie mit dem sechsstelligen Code zur selben Seite zurück und geben Sie ihn binnen 15 Minuten ein.
5. Wählen Sie **Verify**. Ein gültiger Code aktiviert die Empfängerfreigabe für diesen Browser und lädt die Freigabe neu.
6. Hat der Freigabelink zusätzlich ein Passwort, folgt die Passwortprüfung nach der E-Mail-Bestätigung.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="Private dosya-Freigabe bei Check your email: E-Mail-Code mit sechs Ziffern und Verify-Schaltfläche." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Bestätigung sagt absichtlich „falls“ die Adresse eingeladen wurde. Geben Sie den Code im selben Browser binnen seiner 15 Minuten Gültigkeit ein. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Empfängergrenzen und Weiterleitung

Eine weitergeleitete URL öffnet dieselbe private Prüfung. Ungelistete Personen können einen Code anfordern. Die Seite verrät keine Listenmitgliedschaft und liefert keinen nutzbaren Code an ein nicht eingeladenes Postfach. Die URL allein reicht nicht.

Nach berechtigtem Zugriff können eingeladene Empfänger Inhalte weitergeben: bei erlaubten Downloads als Datei oder als Bildschirmaufnahme. Die Empfängerbeschränkung regelt den Zutritt zum dosya-Link. Sie ist keine digitale Rechteverwaltung.

## Erwartetes Ergebnis

Eine eingeladene Adresse kann die Prüfung bestehen und den Inhalt öffnen. Ungelistete Adressen und Personen mit nur weitergeleiteter URL bestehen sie nicht. **Freigabe** kennzeichnet den beschränkten Freigabelink. Die Analyse zeigt eingeladene und bestätigte Adressen, ordnet einzelne Zugriffsereignisse aber keinem benannten Empfänger zu.

## Fehlerbehebung

**Der Empfänger erhält keinen Code.** Prüfen Sie die genau eingeladene Adresse, Spam und E-Mail-Filter. Warten Sie kurz vor Wiederholung. Die neutrale Antwort ist bei eingeladenen und ungelisteten Adressen gleich. Prüfen Sie daher die Absenderliste; die Meldung ist kein Zustellnachweis.

**Der Code ist abgelaufen.** Fordern Sie einen neuen an. Jeder Code gilt 15 Minuten und ersetzt den vorherigen noch offenen Code dieses Empfängers.

**Der Code wird wiederholt abgelehnt.** Prüfen Sie alle sechs Ziffern und die neueste Nachricht. Fünf falsche Versuche verbrauchen den Code. Fordern Sie dann einen neuen an. Anfrage- und Prüfendpunkt begrenzen zusätzlich je IP.

**Ein weitergeleiteter Freigabelink öffnet sich für eine andere Person.** Prüfen Sie, ob **Nur diese Personen können den Link öffnen.** beim Versand deaktiviert war oder der Browser bereits eine Freigabe für eine eingeladene Adresse hat. Testen Sie den Erstbesuch in einem neuen privaten Fenster.

**Nach E-Mail-Bestätigung folgt ein Passwort.** Der Absender hat Empfängerbeschränkung und Passwortsperre aktiviert. Der Empfänger braucht auch das getrennt übermittelte Passwort.

## Häufige Fragen

### Was passiert bei Weiterleitung eines privaten Links?

Die neue Person muss weiter Zugriff auf ein eingeladenes Postfach bestätigen. Die URL allein gewährt keinen Zugriff.

### Warum erhält ein Empfänger keinen Bestätigungscode?

Die Adresse kann von der Liste abweichen, die Nachricht gefiltert oder nicht zugestellt worden sein. Prüfen Sie die Liste in den Linkdetails des Absenders und das Postfach. Fordern Sie dann einen neuen Code an.

### Macht E-Mail-Versand einen Link immer privat?

Nein. Aktivieren Sie **Nur diese Personen können den Link öffnen.**. Andernfalls erhalten die Adressen einen öffentlichen Freigabelink.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Freigabelink-Passwort hinzufügen](/sharing/password-link)
- [Gültigkeit setzen und gespeicherten Zeitpunkt prüfen](/sharing/link-expiry)
- [Linkaufrufe und Downloads prüfen](/sharing/link-activity)
