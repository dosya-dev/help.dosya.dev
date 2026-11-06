---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage-Einladung vor dem Hochladen prüfen",
  "summary": "Prüfen Sie Absender, Workspace, Empfängeradresse, Regeln und Empfangsbeleg, bevor Sie Dateien über eine Kundeneinladung senden.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts und gezielten Tests öffentlicher Anfragen geprüft. Bestätigt: sichtbare Angaben gesperrter/offener Seiten, Tokenzuordnung ohne Postfachprüfung, Regeln/Referenz, Auswahl gegenüber Empfangsbeleg, frühere Uploads und endgültiges Zurückziehen durch die ursprüngliche Person. Frühere manuelle Bereitstellungsaufnahme veraltet und bei der folgenden Autostartkorrektur entfernt. Begrenzte Korrektur am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten öffentlichen Anfragetests geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Historische Bereitstellungsbilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden geprüften Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage oder Upload ausgeführt.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "Dateianfrage-Einladung prüfen",
    "sicherer Datei-Upload für Kunden",
    "Dateianfrage-Absender bestätigen",
    "Empfänger-Uploadlink",
    "sichere Dateisammlung",
    "Dateianfrage-Regeln prüfen",
    "Upload-Empfangsbeleg"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Eine Dateianfrage-Einladung sendet Dateien ohne Beitritt in den dosya-Workspace einer anderen Person. Prüfen Sie vor der Auswahl Absender und Zweck. Die persönliche URL enthält die Zugangsdaten: Sie kann Einreichungen der eingeladenen Adresse zuordnen, belegt aber nicht, wer die E-Mail geöffnet hat.

## Einladungsnachricht prüfen

Bestätigen Sie über ein früheres Gespräch oder einen bekannten Kanal, dass Person oder Organisation diese Dateien erwartet. Vergleichen Sie in der Einladung:

- Absendername;
- Anfragetitel und Nachricht;
- genannte Gültigkeit, sofern vorhanden;
- Zieldomain des Uploadlinks.

Die Uploadseite muss auf dosya.dev liegen. Kopierte Seiten, Kurz-URLs oder ähnliche Domains werden durch dosya-Branding nicht vertrauenswürdig. Geben Sie dort weder dosya-Kontopasswort, API-Schlüssel, Wiederherstellungsschlüssel noch Zahlungsdaten ein.

Kontaktieren Sie bei unerwarteter Anfrage eine bekannte Adresse oder Telefonnummer des Absenders. Antworten Sie nicht nur auf die neue Nachricht.

## Öffentliche Seite vor der Dateiauswahl prüfen

1. Öffnen Sie die vollständige Einladung in einem aktuellen Browser.
2. Lesen Sie oben den Workspace-Namen und, bei bekanntem Namen, **Requested by**.
3. **Zweck abgleichen.** Vergleichen Sie Titel und Nachricht mit der vereinbarten Arbeit.
4. Prüfen Sie **Sending as**. Eine persönliche Einladung muss Ihre vorgesehene E-Mail zeigen; das freie E-Mail-Feld ist dann ausgeblendet.
5. Prüfen Sie vorhandene Regeln unter **Accepts**, **Per file** und **Slots**.
6. Notieren Sie bei getrennten Personenordnern **Your folder** und **Your code**.
7. Halten Sie **Reference** für Rückfragen bereit.
8. **Speicherziel lesen.** Dateien gehen in den dosya-Speicher des genannten Workspace. Über den Workspace können nur dessen Mitglieder sie öffnen.

Der Empfängerwert der URL löst direkt die gespeicherte Adresse auf. Es wird kein sechsstelliger Bestätigungscode per E-Mail gesendet. Weitergeleitete Einladungen können daher fremde Adressen zeigen und den nächsten fertigen Upload ihnen zuordnen. Erfragen Sie bei falschem **Sending as** eine eigene Einladung.

## Anfrage mit Passwort sicher entsperren

Eine Anfrage mit Passwort zeigt zunächst nur Titel, gegebenenfalls Anfragenden und Ziel-Workspace. Nachricht, Dateiregeln und Dateiauswahl bleiben verborgen.

Erfragen Sie das Anfragepasswort über den vereinbarten Kanal. Es ist nicht Ihr dosya-Kontopasswort. Geben Sie es unter **Password** ein, bestätigen Sie gegebenenfalls die menschliche Prüfung und wählen Sie **Unlock**.

Je Anfragetoken und Client-IP sind fünf Versuche in 15 Minuten erlaubt. Entsperren gewährt 30 Minuten Browserzugriff. Bei **Your access timed out** während der Übertragung geben Sie das aktuelle Geheimnis ein und wählen **Unlock and continue**.

Prüfen Sie nach Entsperren erneut Absender, Empfänger und Dateiregeln, weil diese Angaben zuvor verborgen waren.

## Dateien vor Hinzufügen prüfen, dann This transfer beobachten

Angenommene Dateien starten sofort beim Hinzufügen. Es gibt keinen abschließenden Uploadknopf. Prüfen Sie vor Bestätigen einer Auswahl, Ablegen oder Einfügen:

1. Prüfen Sie jeden gewünschten Dateinamen und Inhalt auf Ihrem Gerät. Schließen Sie fremde oder vertrauliche Dateien vor Hinzufügen aus.
2. **Größen prüfen.** Vergleichen Sie jede Quelldatei mit der Einzelgrenze und bleiben Sie innerhalb der Restplätze.
3. **Ordnerpfade prüfen.** Der Quellbaum darf nur beabsichtigte Unterelemente enthalten.
4. Füllen Sie **Your name (optional)** nur aus, wenn es dem Empfänger hilft. Der Freitext ist nicht geprüft.
5. Wählen Sie **Browse files**, **Choose a folder** oder Foto/Kamera auf Touchgeräten. Bestätigung fügt Dateien hinzu und startet angenommene Zeilen automatisch.
6. Prüfen Sie **This transfer** auf Fortschritt, Ablehnungen und Häkchen. Wartende Zeilen lassen sich entfernen, aktive abbrechen. Weder Abbruch noch fehlender Empfangsbeleg belegen, dass keine Serverkopie besteht.

Ein gelisteter Name allein belegt keine Zustellung. Die Übertragung kann schon laufen. Prüfen Sie erfolgreiche Zeilen, Empfangsbeleg und später sichtbare frühere Einreichungen.

Prüfen Sie unbekannte Sammlungen mit einer kleinen nicht vertraulichen Probe im erwarteten Format. Nutzen Sie dafür keine Ausweise, Passwörter oder Produktionsgeheimnisse.

## Empfangene Dateien bestätigen

Während der Übertragung zeigt jede Zeile Bytes und Prozent. Fertige Dateien wechseln in die datierte Empfangsliste. Der Beleg bestätigt Dateien beim Anfragenden und nennt Gesamtbytes, lokales Datum/Uhrzeit und Anfragereferenz.

Der Empfangsbeleg bestätigt die Erfassung in dosya, nicht Öffnen, Genehmigung oder Aufbewahrung des Inhalts durch den Anfragenden.

Mit derselben Empfänger-URL können frühere Dateien dieser Adresse auch auf einem anderen Gerät erscheinen. Anonyme Basislink-Besucher erkennt stattdessen ein Browser-Cookie. Browserwechsel kann diesen Verlauf verlieren.

Senden Sie eine Datei bei fehlender Bestätigungs-E-Mail nicht einfach erneut. Prüfen Sie den Empfangsbeleg oder bitten Sie den Anfragenden um Prüfung der Details.

## Versehentliche Einreichung zurückziehen

Bei aktiver Anfrage kann die ursprüngliche hochladende Person frühere **Received**-Elemente über deren Entfernen-Aktion zurückziehen. dosya prüft das Empfängertoken und/oder den beim Upload verwendeten Besucher-Cookie.

Das Zurückziehen ist endgültig: Datei, Versionen und zugehörige Freigabelinks werden entfernt, gemessener Workspace-Speicher und Anfrageplatz freigegeben. Die Datei geht nicht nach **Gelöscht**; der Inhaber kann sie nicht aus dem Papierkorb wiederherstellen.

Die Aktion zieht keine fremden Dateien zurück. Sie endet nach Fristende oder Widerruf. Kontaktieren Sie den Anfragenden bei falscher Einreichung in einer geschlossenen Anfrage sofort.

Späteres Löschen durch den Inhaber unter **Dateien** ist anders: wiederherstellbares Löschen während der Aufbewahrung, weiter belegter Workspace-Speicher und kein zurückgegebener Anfrageplatz.

## Stoppen und unabhängig prüfen, wenn

- Vorheriger Kontext zur Anfrage fehlt.
- Workspace, anfragende Person, Titel oder Zweck vom Gespräch abweichen.
- **Sending as** eine fremde Adresse nennt.
- Die URL unvollständig, verkürzt oder außerhalb der erwarteten dosya-Domain ist.
- Regeln breitere Dateitypen oder mehr Daten als vereinbart verlangen.
- Die Seite Kontozugangsdaten statt eines reinen Anfragepassworts verlangt.
- **No request at this link**, **This request has expired** oder **This request was closed** erscheint.

Nach Fristende kann der Anfragende eine künftige Frist setzen. Widerruf lässt sich nicht rückgängig machen; ein neues Token ist nötig.

## Fehlerbehebung

**Die URL öffnet, aber meine Adresse fehlt.** Vielleicht ist es der Basislink oder ein ungültiger Empfängerwert. Erfragen Sie bei nötiger Zuordnung Ihre persönliche Einladung erneut.

**Eine fremde E-Mail erscheint.** Schließen Sie ohne Upload. Der weitergeleitete Link würde Ihre Dateien dieser Adresse zuordnen.

**Eine gewählte Datei wird abgelehnt.** Beachten Sie die genaue Erweiterungs-, Größen-, Leerdatei- oder Platzmeldung. Verschleiern Sie Inhalte nicht durch Umbenennen des Suffixes.

**Die Verbindung stoppt nach Fortschritt.** Lassen Sie die Seite offen. **Retry** kann große Dateien auf derselben Seite über dieselbe Sitzung erneut versuchen. Neuladen verliert die ausgewählten Browser-File-Objekte. Prüfen Sie vor Neustart den datierten Empfangsbeleg.

**Der Absender ist nicht bestätigbar.** Verlassen Sie die Seite und kontaktieren Sie die Organisation über einen bereits vertrauten offiziellen Kanal.

## Erwartetes Ergebnis

Der Kontext entspricht der Vereinbarung, **Sending as** zeigt gegebenenfalls die richtige Adresse, jede Auswahl erfüllt sichtbare Regeln und die datierte Empfangsliste nennt genau die in dosya empfangenen Dateien.

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Anfrage mit Passwort entsperren](/sharing/request-password)
- [Abgelehnte oder unvollständige Uploads beheben](/sharing/troubleshoot-file-request)
- [Hochladende Personen einladen und prüfen](/sharing/request-recipients)
- [Persönliche Dateifreigabe-Einladung prüfen](/sharing/named-recipients)
