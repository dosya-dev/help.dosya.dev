---
{
  "articleId": "hc-contact-support",
  "locale": "de",
  "revision": 1,
  "title": "Den Support mit hilfreichen Angaben kontaktieren",
  "summary": "Erstellen Sie ein vertrauliches Support-Ticket mit nachvollziehbaren Schritten, unbedenklichen Diagnosedaten und geschwärzten Screenshots, damit das Team ohne geheime Zugangsdaten nachforschen kann.",
  "category": "troubleshooting",
  "articleSlug": "contact-support",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Die aktuelle englische Seite Get help am 2026-10-12 lokal mit isoliertem Beispielkonto und Workspace geprüft. Die Aufnahme bestätigt New ticket, technische Kategorie, Betreff- und Beschreibungsfelder, Bildanhang und die Ticket-Tabs Open und Closed. Aktueller Web- und API-Quelltext bestätigt Längenprüfung für Betreff und Nachricht, bis zu drei PNG-, JPEG-, WebP- oder GIF-Bilder je Nachricht mit jeweils bis zu 5 MiB (5.242.880 Bytes) und die separate Diagnose über Report a bug. Bewusst kein Ticket abgesendet und keinen Support-Datensatz in der Produktivumgebung erstellt. Bild und wiederholte Texte anhand der bestehenden Aufgabenanweisungen und des Screenshot-Motivs geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert. Die genaue Anhangsgrenze ist MAX_BYTES = 5 * 1024 * 1024 (5.242.880 Bytes); die Fehlermeldung des Formulars lautet „under 5 MB“.",
  "related": [
    "hc-failed-upload",
    "hc-sessions",
    "hc-navigate-web-app",
    "hc-two-factor"
  ],
  "keywords": [
    "Support kontaktieren",
    "Support-Ticket",
    "Fehler melden",
    "Diagnoseinformationen",
    "Screenshot anhängen",
    "technische Störung",
    "unbedenkliche Support-Angaben"
  ],
  "sourceRevision": 3,
  "sourceHash": "e45b8cd978121b701aaadc84f0af2775828f54c1d7094eb8fb3a7ff20c9e6fb2"
}
---
Nutzen Sie nach der Anmeldung **Hilfe erhalten** in Dosya für vertrauliche Konto-, Abrechnungs- oder technische Fragen. Ein hilfreiches Ticket nennt Aufgabe, erwartetes Ergebnis, tatsächliches Verhalten und Zeitpunkt. Beschreiben Sie die Umstände so, dass sich der Fehler nachstellen lässt. Lassen Sie Passwörter, Bestätigungscodes, Zugriffsschlüssel und private Links weg.

Prüfen Sie zuerst [status.dosya.dev](https://status.dosya.dev/), wenn mehrere Seiten gleichzeitig ausfallen. Ein bekannter Vorfall kann das Verhalten bereits erklären und Ihnen die Wiederholung einer riskanten Aktion ersparen.

## Bevor Sie beginnen

- Melden Sie sich beim betroffenen Dosya-Konto an. Das Ticket wird diesem Konto zugeordnet und kann den aktiven Workspace-Kontext enthalten.
- Versuchen Sie die Aktion nur dann ein weiteres Mal, wenn das sicher ist. Notieren Sie den genauen Fehler, statt Zahlungen, Einladungen, Löschungen oder große Übertragungen mehrfach auszulösen.
- Notieren Sie das ungefähre Datum, die Uhrzeit und die Zeitzone. Notieren Sie bei zeitweiligen Fehlern auch, wann die Aktion zuletzt funktionierte.
- Schwärzen Sie Screenshots vor dem Anhängen. Verbergen Sie private Dateinamen, E-Mail-Adressen, Freigabe-Tokens, Notfallcodes, Zahlungsdaten und sachfremde Inhalte.
- Senden Sie nie Passwörter, sechsstellige Bestätigungs- oder Zwei-Faktor-Codes, Notfallcodes, Sitzungs-Cookies, API-Schlüssel, WebDAV/S3-Geheimnisse, private Freigabe-URLs oder vollständige Kartennummern.

## Schritte: Vertrauliches Support-Ticket erstellen

1. Öffnen Sie in der Web-App oben rechts das Profilmenü und wählen Sie **Hilfe erhalten**.
2. Wählen Sie **Neues Ticket**.
3. Nennen Sie im kurzen Betreff Aktion und Ergebnis, etwa „Upload stoppt nach Wiederverbindung“. Vermeiden Sie einen Betreff wie „Hilfe“, der den Fehler nicht benennt.
4. Wählen Sie die passendste Kategorie. Nutzen Sie **Technisches Problem** bei Fehlverhalten, sonst die passendere Kategorie für Konto, Abrechnung, Funktionswünsche oder Sonstiges.
5. Nennen Sie in der Beschreibung Aufgabe, genaue Schritte, erwartetes und tatsächliches Ergebnis, Uhrzeit und Zeitzone, App oder Browser und Betriebssystemversion sowie den sichtbaren Fehlertext.
6. Hängen Sie nur geschwärzte Bilder an, auf denen das Bedienelement oder der Fehler zu erkennen ist.
7. Prüfen Sie die Nachricht auf Geheimnisse und wählen Sie einmal **Ticket erstellen**.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Dosya-Dialog New support ticket mit kurzem Betreff und nachvollziehbaren Angaben zum technischen Fehler." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Ein hilfreicher Bericht nennt Aufgabe, erwartetes und tatsächliches Verhalten, Zeitpunkt, Umgebung und Fehler. Beispielkonto und Angaben sind fiktive lokale Testdaten. Das Ticket wurde nicht abgesendet. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vorlage für die Beschreibung

Kopieren Sie die passenden Überschriften und ersetzen Sie die Beispiele:

```text
Task: Upload a 2 GB sample file to Onboarding samples.
Steps: Open Uploads, choose the file, disconnect Wi-Fi, then reconnect.
Expected: The upload resumes.
Actual: The item remains paused.
Time: 12 Oct 2026, 14:20 AEST.
Environment: Chrome 140 on macOS 15.
Error: Upload paused.
Frequency: Reproduced twice with this sample file.
Already tried: Reloaded once and confirmed enough workspace storage.
```

Nutzen Sie möglichst einen unbedenklichen Beispieldateinamen. Löst nur eine vertrauliche Datei den Fehler aus, nennen Sie zunächst Typ und ungefähre Größe. Der Support kann Sie bitten, einen privaten Übertragungsweg zu nutzen. Hängen Sie die Originaldatei nicht über ein gewöhnliches Screenshot-Feld an.

## Hilfreiche Angaben nach Problemtyp

| Fehlerart | Angeben | Weglassen |
| --- | --- | --- |
| Upload oder Download | Dateityp, ungefähre Größe, Ziel, Verbindungswechsel, Fortschritt, genauer Fehler | Vertrauliche Dateiinhalte, signierte Download-URLs, Sitzungs-Cookies |
| Freigabelink | Erstellen, Öffnen oder Herunterladen betroffen; Browser; Gültigkeit; Zeitpunkt | Privates Link-Token oder Link-Passwort in der ersten Nachricht |
| Desktop-Synchronisierung | App-Version, Betriebssystem, Synchronisierungsmodus, betroffener relativer Pfad, letzte erfolgreiche Synchronisierung | Vollständige Home-Pfade, wenn sie Namen, Passwörter oder Schlüsseldateien offenlegen |
| API, WebDAV oder S3 | Protokoll, Anfragemethode oder Client, HTTP-Status, Zeitstempel, geschwärzte Anfragekennung | Autorisierungsheader, API-Schlüssel, geheime Zugriffsschlüssel oder vollständige Anfrageinhalte mit privaten Daten |
| Kontozugriff | Konto-E-Mail, Anmeldemethode, ungefähre Uhrzeit, angezeigter Fehler | Passwörter, Bestätigungscodes, Notfallcodes, Tokens des Identitätsanbieters |
| Abrechnung | Tarif, Rechnungsdatum oder nur die letzten vier Ziffern bei Bedarf, angezeigter Fehler | Vollständige Kartennummer, Sicherheitscode, Bankzugangsdaten |

## Grenzen für Tickets und Anhänge

Der Betreff darf bis zu 200 Zeichen lang sein, die Beschreibung bis zu 10.000 Zeichen. Jede Nachricht kann bis zu drei Bilder enthalten. Unterstützt werden PNG, JPEG, WebP und GIF mit jeweils bis zu 5 MiB (5.242.880 Bytes).

Schneiden Sie zu große Bilder zu oder komprimieren Sie sie. Beschriftungen und Fehlermeldungen müssen lesbar bleiben. Das Feld für Bildanhänge nimmt weder kurze Bildschirmvideos noch Dokumente an. Beschreiben Sie die Abfolge im Text und warten Sie bei Bedarf auf einen anderen Übertragungsweg vom Support.

Bei einem Produktfehler öffnet **Fehler melden** auf der Seite **Hilfe erhalten** einen separaten Meldeweg, der strukturierte Diagnosedaten erfassen kann. Prüfen Sie diese vor dem Senden. Nutzen Sie **Neues Ticket**, wenn Sie eine Support-Unterhaltung oder kontobezogene Hilfe benötigen.

## Erwartetes Ergebnis

Das neue Ticket erscheint unter **Offen** mit der gewählten Kategorie und der ersten Nachricht. Kehren Sie zu **Hilfe erhalten** zurück, lesen Sie Antworten und ergänzen Sie angeforderte Angaben im selben Ticket. Nach der Klärung kann die Unterhaltung unter **Geschlossen** erscheinen.

## Sicherheit und Datenschutz

Der Support benötigt zur Untersuchung keine Authentifizierungsgeheimnisse. In einer seriösen Support-Antwort sollten Sie nie zur Weitergabe von Passwort, Zwei-Faktor-Code, Notfallcode oder vollständigem API-Geheimnis aufgefordert werden. Entfernen Sie Autorisierungsheader, Cookies, private URLs, lokale Nutzernamen und Dateipfade aus Diagnoseprotokollen, bevor Sie diese einfügen.

Ein Screenshot-Anhang gehört zur Support-Unterhaltung, kann aber den zuständigen Mitarbeitenden Informationen offenlegen. Zeigen Sie nur den kleinsten relevanten Ausschnitt und nutzen Sie bei der Nachstellung visueller Fehler fiktive oder geschwärzte Daten.

## Fehlerbehebung

**Hilfe erhalten öffnet sich nicht.** Prüfen Sie Ihre Anmeldung und laden Sie die Web-App einmal neu. Prüfen Sie die öffentliche Statusseite. Ist der Kontozugriff selbst gestört, nutzen Sie den Supportweg auf dem Anmelde- oder Bestätigungsbildschirm.

**Ticket erstellen bleibt deaktiviert.** Füllen Sie Betreff und Beschreibung aus. Begrenzen Sie den Betreff auf 200 Zeichen und die Beschreibung auf 10.000.

**Ein Bild wird abgelehnt.** Hängen Sie nur PNG, JPEG, WebP oder GIF an. Jedes Bild darf höchstens 5 MiB (5.242.880 Bytes) groß sein, jede Nachricht höchstens drei Bilder enthalten.

**Es geht um einen privaten Freigabelink oder API-Schlüssel.** Fügen Sie das Geheimnis nicht ein. Nennen Sie Aktion, Zeitpunkt und geschwärzte Kennung. Widerrufen Sie offengelegte Werte sofort und informieren Sie den Support, dass Sie sie ersetzt haben.

**Es gibt bereits ein Ticket dazu.** Antworten Sie dort, damit der Verlauf zusammenbleibt. Ergänzen Sie neue Zeitstempel oder Ergebnisse der Nachstellung, statt doppelte Tickets zu erstellen.

**Ein Browser- oder App-Fehler zeigt keine Details.** Notieren Sie Seite oder Funktion, Zeitpunkt, Version und letzte erfolgreiche Aktion. Nutzen Sie **Fehler melden**, wenn die Diagnose den Fehler abdeckt, oder fragen Sie nach einem zusätzlichen Protokoll, das Sie sicher weitergeben können.

## Häufige Fragen

### Soll ich mein Passwort per E-Mail zur Nachstellung senden?

Nein. Der Support benötigt weder Ihr Passwort noch temporäre Authentifizierungscodes.

### Kann ich die Datei anhängen, deren Upload scheitert?

Das Ticketformular nimmt Bilder an, keine beliebigen Originaldateien. Nennen Sie Typ und Größe und hängen Sie einen geschwärzten Screenshot an. Ist das Original nötig, warten Sie auf einen freigegebenen privaten Übertragungsweg vom Support.

### Soll ich bei neuen Informationen ein weiteres Ticket erstellen?

Nein. Ergänzen Sie das bestehende Ticket unter **Offen**, damit alle Angaben zur Untersuchung samt Zeitstempeln zusammenbleiben.

### Welche Zeitangaben sind hilfreich?

Nennen Sie Datum, Ortszeit und Zeitzone. So kann der Support die Aktion mit Dienst- und Prüfprotokollen abgleichen.

## Verwandte Anleitungen

- [Gescheiterten oder unterbrochenen Upload fortsetzen](/troubleshooting/failed-upload)
- [Aktive Sitzungen prüfen](/account/sessions)
- [Navigation in der Web-App](/account/navigate-web-app)
- [Zwei-Faktor-Authentifizierung aktivieren](/account/two-factor)
