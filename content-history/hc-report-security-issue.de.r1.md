---
{
  "articleId": "hc-report-security-issue",
  "locale": "de",
  "revision": 1,
  "title": "Eine Sicherheitslücke sicher melden",
  "summary": "Melden Sie eine nachvollziehbare Schwachstelle über das dosya-Bug-Bounty-Formular. Schonen Sie fremde Daten und unterscheiden Sie Sicherheitsforschung von Missbrauch oder Supportfällen.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro sowie aktuellen Formularfeldern und Verarbeitung geprüft. Keine Schwachstellenprüfung und keine externe Meldung ausgeführt.",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "Sicherheitslücke melden",
    "dosya Bug Bounty",
    "verantwortungsvolle Offenlegung",
    "Sicherheitslücke",
    "Schwachstelle melden",
    "Sicherheitskontakt in security.txt"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
Melden Sie Produktschwachstellen über das dosya-**Bug-Bounty-Formular** auf [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/). Es ist der Meldekanal und enthält die für die Erstprüfung nötigen Felder. **security@dosya.dev** ist für Programmfragen, nicht für Schwachstellenmeldungen.

Testen Sie nur mit **Ihrem eigenen Konto**, eigenen Workspaces, Dateien und Daten. Stoppen Sie, sobald der kleinste nötige Nachweis vorliegt. Greifen Sie nicht auf fremde Inhalte zu. Ändern oder löschen Sie sie nicht. Laden Sie sie nicht herunter. Keine destruktiven oder umfangreichen Scans.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Sicheres Melden einer Schwachstelle: begrenzt nachstellen, Formular senden und das Prüfziel von vierzehn Tagen beachten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sichern Sie den kleinsten sicheren Nachweis. Wählen Sie betroffenes Ziel und Schweregrad. Melden Sie das Verhalten als nachvollziehbaren Text über das eigene Formular. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Eine hilfreiche Meldung einreichen

1. Stellen Sie das Verhalten mit einem eigenen Testelement nach. Stoppen Sie, sobald die Sicherheitsauswirkung klar ist.
2. Notieren Sie URL oder Komponente, Kontorolle, Plattform, App-Version, Zeit, Voraussetzungen und genaue Schritte.
3. Entfernen Sie Geheimnisse, Sitzungs-Cookies, API-Schlüssel, personenbezogene Daten und nicht zugehörige Dateiinhalte aus Konsolenausgaben, Anfragemitschnitten und Screenshots.
4. Öffnen Sie [das Bug-Bounty-Formular](https://dosya.dev/bug-bounty/). Tragen Sie **Your name** und **Email** ein. Wählen Sie **Severity** und **Affected asset**.
5. Fügen Sie Schritte, Auswirkung und sicheren Nachweis ein. **Hängen Sie keine Dateien an.** Verlinken Sie nötigenfalls ein kontrolliertes Video oder einen Bericht.
6. Senden Sie einmal und behalten Sie eine Kopie. Räumen Sie die genannten **14 Tage** für Bestätigung und Erstentscheidung ein, außer bei kritischer, aktiv ausnutzbarer Schwachstelle.

## Diese Angaben helfen

Benennen Sie die anfällige Oberfläche und was ein Angreifer erreichen kann. Nennen Sie erwartetes sicheres Verhalten und tatsächliches Ergebnis. Geben Sie nötigenfalls geschwärzte Anfrage und Antwort, HTTP-Methode und Status an. Ordnen Sie Kennungen dem Testkonto zu.

Wählen Sie das passendste Ziel, etwa **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal** oder **SDK / public repositories**. Wählen Sie Critical, High, Medium oder Low nach belegter Auswirkung, nicht nach hypothetischen Angriffsketten.

Ziel ist eine Bestätigung und erste Entscheidung innerhalb von 14 Tagen. Das Ergebnis kann eine Annahme mit Schweregrad, eine Doppelmeldung oder eine begründete Einstufung außerhalb des Geltungsbereichs sein. Bei Annahme folgen Gespräche über Vergütung und Behebung. Für Veröffentlichungen gelten standardmäßig **90 Tage**. Stimmen Sie den Termin mit dem Sicherheitsteam ab.

## Gegebenenfalls einen anderen Kanal wählen

- Melden Sie illegale oder schädliche freigegebene Inhalte über [dosya.dev/report-abuse](https://dosya.dev/report-abuse/) statt `/bug-bounty`.
- Wenden Sie sich bei Anmeldung, Abrechnung, Upload oder Dateiwiederherstellung ohne Sicherheitslücke an Support.
- Sichern Sie bei verdächtiger eigener Kontoaktivität das Konto und bewahren Sie Sitzungsbelege während der Untersuchung auf.
- Fragen Sie vor Tests an unklaren Zielen unter security@dosya.dev nach Geltungsbereich oder Programm.

## Erwartetes Ergebnis

Das Sicherheitsteam erhält eine geschwärzte, nachvollziehbare Meldung im richtigen Formular. Begrenzte Belege reichen zur Erstprüfung, ohne andere Personen offenzulegen oder den Dienst zu destabilisieren.

## Grenzen der Forschung

Vermeiden Sie Social Engineering, Dienstblockaden, automatisierte Anmeldeversuche mit gestohlenen Zugangsdaten, automatisierten Verkehr, der die Verfügbarkeit beeinträchtigt, und Datenaufbewahrung über den Test hinaus. Löschen Sie Testdaten nach der Prüfung. Tauchen unerwartet fremde Informationen auf, stoppen Sie. Kopieren Sie sie nicht. Beschreiben Sie diese Grenze im Bericht.

## Weitere Anleitungen

- [Datenschutzgerechtes Support-Ticket vorbereiten](/troubleshooting/contact-support-safely)
- [Diagnosedaten sicher an Support weitergeben](/troubleshooting/support-privacy)
- [Auf verdächtige Kontoaktivität reagieren](/account/suspicious-activity)
- [Verschlüsselung im Ruhezustand und bei der Übertragung verstehen](/account/encryption-at-rest)


