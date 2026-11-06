---
{
  "articleId": "hc-request-upload",
  "locale": "de",
  "revision": 1,
  "title": "Dateien über eine Dateianfrage hochladen",
  "summary": "Senden Sie ohne dosya-Konto. Beachten Sie Erweiterungs-, Größen- und Platzregeln, setzen Sie unterbrochene Übertragungen fort und sichern Sie den Empfangsbeleg.",
  "category": "sharing",
  "articleSlug": "request-upload",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/upload-request/visitor.ts und gezielten Unit-Tests für Dateianfragen geprüft. Bestätigt: Auswahlwege, genaue geschlossene/Fehlerzustände, Parallelität von drei Dateien und drei Teilen, Multipart über 50 MiB, 10-MiB-Teile, Sitzungswiederverwendung nur auf derselben Seite mit allen Teilanfragen ab Teil eins und Bestätigung erfasster Teilnummern ohne weiteren Objektspeicher-Upload. Unklaren Antwortverlust über frühere Einreichungen/Empfangsbeleg abgleichen; Multipart-Abbruch und Platzfreigabe ohne Erfolgsgarantie, Abbruch nach Abschluss oder beendeter Freigabe, 30-Minuten-Passwortfreigabe, 30-Tage-Besucheridentität, Serverprüfungen für Plätze/Erweiterung/Größe/Speicher/Ordnersperre, Beleg und endgültiges Zurückziehen geprüft. Frühere Bereitstellungsaufnahme veraltet und bei der folgenden Autostartkorrektur entfernt; Empfangsaufnahme zeigt weiter den passenden Beleg. Begrenzte Korrektur am 2026-10-22 anhand von src/pages/upload-request/[token].astro (addFiles, start, render, Abbruch und Empfangsbeleg), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und gezielten Tests geprüft. Angenommene Ergänzungen starten automatisch, aktive Zeilen zeigen Prozent/Bytes, Abbruch entfernt aktive Zeilen und Cancel all verwirft wartende. Historische Bilder und Schemen visuell geprüft; veraltete Verweise entfernt, erhaltene Bilder beschreiben nur den passenden Zustand. Vollständiges lastReviewed unverändert. Keine Produktionsanfrage oder Upload ausgeführt.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-troubleshoot",
    "hc-request-uploader-save-receipt"
  ],
  "keywords": [
    "Dateien ohne Konto hochladen",
    "Dateianfrage-Upload für Kunden",
    "Gast-Upload in Cloud-Speicher",
    "Dateianfrage-Grenzen",
    "Dateianfrage-Upload fortsetzen",
    "Datei-Upload-Empfangsbeleg",
    "Ordner an dosya senden"
  ],
  "sourceRevision": 4,
  "sourceHash": "1301f0cacd1b61efeacdaf4c808e61dbf67a986f455d1ec32afabcc9c3e31b55"
}
---
Über eine Dateianfrage können Sie ohne Konto Dateien in den gewählten Cloud-Ordner des Absenders senden. Angenommene Dateien starten sofort beim Hinzufügen; einen separaten Uploadknopf gibt es nicht. Prüfen Sie Anfrage und Quelldateien vorher. Die Datei erreicht den Absender nach Abschluss der Zeile und Anzeige des Empfangsbelegs.

## Schritte

### Anfrage vor dem Senden prüfen

- Bestätigen Sie unerwartete Links über einen vertrauten Kanal.
- Lesen Sie Workspace, anfragende Person, Titel, Nachricht und sichtbare Regeln.
- Prüfen Sie Erweiterungen, Obergrenze je Datei und Restplätze.
- Lassen Sie die Seite bis zu Empfang oder eindeutigem Fehler jeder gewünschten Zeile offen.
- Nutzen Sie die echte Quelldatei. Eine andere Erweiterung wandelt keinen Inhalt um.

Nach Fristende erscheint **This request has expired**, nach Widerruf **This request was closed**, bei unbekannter/defekter URL **No request at this link**. Erfragen Sie jeweils einen aktuellen Link, statt die alte Adresse wiederholt zu verwenden.

### Anfrage mit Passwort entsperren

1. Geben Sie das Anfragepasswort unter **Password** ein und wählen Sie **Unlock**.
2. Bei falschem Wert zeigt die Seite den Serverfehler, ohne Regeln offenzulegen.
3. Bei **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** warten Sie bis zum Ende der Pause.

Eine Passwortfreigabe gilt 30 Minuten. Endet sie während der Übertragung, erscheinen **Your access timed out** und **Unlock and continue**. Erneute Eingabe des aktuellen Passworts setzt offene Dateien fort; empfangene Zeilen werden nicht erneut gesendet.

### Dateien oder Ordner hinzufügen

1. Geben Sie vor Hinzufügen nötigenfalls **Your name (optional)** ein. Beim öffentlichen Link ist auch **Your email (optional)** möglich. Freitext ist keine geprüfte Identität.
2. Prüfen Sie bei aktivierten Personenordnern **Your folder** und **Your code**. Sie trennen Einreichungen, ohne den Workspace-Baum offenzulegen.
3. Prüfen Sie Namen, Inhalte, Größen und Ordnerbaum auf dem Gerät. Am Desktop gibt es **Drop files here**, **Browse files** oder **Choose a folder**, auf unterstützten Touchgeräten **Photo library**, **Take a photo** und **Browse files**. Ablegen oder Einfügen ergänzt sofort.
4. Angenommene Dateien starten automatisch. **This transfer** zeigt Prozent und übertragene Bytes; Ablehnungen behalten ihren Grund.
5. Entfernen Sie ungewollte wartende/abgelehnte Zeilen mit **Remove _filename_**, aktive mit **Cancel _filename_**. Ein Abbruch garantiert nicht, dass keine Bytes beim Server ankamen. Prüfen Sie Empfangsbeleg und frühere Einreichungen vor möglichem Zurückziehen.

Ordner behalten sichere relative Unterordner unter dem Ziel. Pfade außerhalb dieses Ziels werden mit **That folder path is not accepted - upload the files directly instead.** abgelehnt.

### Hochladen und Empfangsbeleg abwarten

1. Angenommene Dateien starten die Warteschlange automatisch. Lassen Sie die Seite offen; einen abschließenden Uploadknopf gibt es nicht.
2. Prüfen Sie Bytes und Prozent je Zeile. Bis zu drei Dateien laufen gleichzeitig.
3. **Cancel** stoppt eine Übertragung und entfernt die Zeile. **Cancel all** stoppt aktive und entfernt wartende. Fügen Sie abgebrochene Dateien nur nach Prüfung fehlender Empfangskopien erneut hinzu.
4. Lesen Sie Fehler und wählen Sie **Retry** erst nach Beheben der Ursache.
5. Warten Sie auf den grünen Beleg: Der Anfragende **has this file** oder **has these _N_ files**. Er nennt Gesamtgröße, lokale Zeit und die ersten 12 Zeichen des Anfragetokens als Referenz.
6. Wählen Sie **Add more files** nur bei freien Plätzen und beabsichtigter weiterer Einreichung.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Abgeschlossene dosya-Dateianfrage mit grünem Empfangsbeleg, anfragender Person, Empfangszeit, Gesamtgröße und Anfragereferenz." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Der gestempelte Empfangsbeleg bestätigt die Zustellung. Name in der Warteschlange oder Prozentfortschritt allein belegen keinen Cloud-Dateiempfang beim Absender. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Große Dateien und erneute Versuche

Bis einschließlich 50 MiB wird eine Anfrage genutzt. **The connection dropped. Nothing was saved.** belegt nicht, dass der Server vor dem Speichern scheiterte: Die Antwort kann verloren sein. Prüfen Sie Empfangsbeleg und frühere Einreichungen, dann lassen Sie den Absender vor unklarem erneutem Senden das Ziel prüfen. Fehlt jede Empfangskopie, sendet **Retry** die ganze Datei erneut.

Über 50 MiB nutzt dosya fortsetzbares Multipart mit 10-MiB-Teilen, bis zu drei gleichzeitig je Datei. Solange dieselbe geladene Seite Quelldatei und Sitzungs-ID hält, nutzt **Retry** die Sitzung weiter, beginnt Teilanfragen aber wieder ab Teil 1. Jeder Teil wird erneut angefragt. Erfasste Teilnummern bestätigt der Server mit gespeichertem Ergebnis, ohne dieselben Bytes erneut im Objektspeicher abzulegen. Abschluss prüft die empfangene Summe vor Dateierfassung. Neuladen verliert Warteschlange, Quelldateibytes und Sitzungskontext im Arbeitsspeicher; erneute Auswahl startet dann einen neuen Upload. Fehler nach letzter Abschlussanfrage sind unklar: Öffnen Sie vor **Retry** dieselbe Anfrage in einem weiteren Tab und prüfen Sie frühere Einreichungen. Fragen Sie ohne bestätigenden Empfangsbeleg den Absender.

Abbrechen oder Verwerfen einer Multipart-Zeile stoppt Browseranfragen und versucht serverseitigen Abbruch ohne Erfolgsgarantie. Ein angenommener Abbruch versucht zwei getrennte Schreibvorgänge: Sitzung beenden und reservierten Anfrageplatz freigeben. Jeder kann ausstehen; lokaler Abbruch oder erfolgreiche Antwort garantieren keine sofortige Platzfreigabe. Eine beendete Passwortfreigabe kann beide Schreibvorgänge verhindern. Eine abgeschlossene Sitzung meldet einen Konflikt, weil ihre gespeicherte Datei den Platz berechtigt belegt. Prüfen Sie den Zustand, statt Rücknahme des Serverabschlusses anzunehmen.

## Grenzen und Serverprüfungen

Der Absender setzt Erweiterungen, Einzelgrößen und maximale Dateianzahl. dosya prüft erneut beim Upload, weil andere Besucher nach Laden der Seite den letzten Platz belegen können.

Häufige Fehlermeldungen und Antworten:

- **This request has reached its file limit.** Der Inhaber muss **Max. Dateien** erhöhen, die Grenze entfernen oder eine neue Anfrage erstellen. Ungewollte Einreichungen kann die ursprüngliche Person auf der aktiven öffentlichen Seite endgültig zurückziehen. Normales Löschen durch den Inhaber gibt keinen Platz zurück.
- **File type ._ext_ is not allowed. Accepted: ...** Wählen Sie eine erlaubte Quelle oder bitten Sie um Regeländerung.
- **File is too large. Maximum size is _N.N_ MB.** Nutzen Sie kleinere Dateien oder eine höhere Einzelgrenze.
- **This upload request can no longer accept files.** Das Ziel wurde nach Erstellung gesperrt.
- Eine Speichermeldung bedeutet fehlende Tarif- oder Workspace-Kapazität im Ziel. Nur der Inhaber kann Speicher freigeben oder ergänzen.

Der Server misst empfangene Bytes und vertraut nicht der Browsergrößenangabe. Deshalb kann eine frühe Vorabprüfung bestehen, der tatsächliche Transfer aber eine aktuelle Regel verletzen.

## Zu Ihren Einreichungen zurückkehren

Bei gewöhnlichen öffentlichen Links speichert dosya 30 Tage lang ein zufälliges Besuchergeheimnis mit hoher Entropie im HttpOnly-Browser-Cookie und nur dessen Hash am Upload. Derselbe Browser kann nur eigene frühere Einreichungen auflisten und zurückziehen. Einladungs-URLs nutzen dafür das Empfängertoken.

Cookie-Löschen, Browserwechsel oder Verlust der persönlichen URL können die Rückkehransicht entfernen, ohne empfangene Dateien zu löschen. Die öffentliche Seite listet keine fremden Dateien oder sonstigen Workspace-Inhalte.

Zurückziehen löscht die empfangene Datei aus dem Workspace und lässt sich auf der öffentlichen Seite nicht rückgängig machen. Nutzen Sie dies nur mit Zustimmung des Absenders zur Entfernung der zugestellten Kopie.

## Erwartetes Ergebnis

Jede gewünschte Zeile ist empfangen, der Beleg erfasst die Zustellung und der Absender sieht die Dateien in den Anfragedetails sowie im gewählten Ziel unter **Dateien**. Kein Konto war nötig; fremde Workspace-Inhalte blieben verborgen.

## Fehlerbehebung

**Vor dem Upload rote Zeile.** Beheben Sie Erweiterungs-, Leerdatei-, Größen- oder Platzfehler. Dieselbe ungültige Quelle erneut zu wählen ändert keine Regel.

**Gemischte Erfolge und Fehler.** Sichern Sie den Empfangsbeleg fertiger Zeilen. Wiederholen Sie nur gescheiterte Zeilen, nachdem Sie deren Meldungen behoben haben.

**Zugriff endet während der Übertragung.** Wählen Sie **Unlock and continue**. Nach gültigem Passwort laufen offene Dateien weiter; empfangene bleiben empfangen.

**Empfangsbeleg vorhanden, Datei beim Absender fehlt.** Senden Sie private Referenz, Dateiname, Größe und Belegzeit. Der Inhaber soll Details, aktiven Workspace und gesetztes Ziel prüfen.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage-Grenzen setzen](/sharing/request-limits)
- [Anfragepasswort setzen](/sharing/request-password)
- [Hochladende Personen einladen und prüfen](/sharing/request-recipients)
- [Abgelehnten Upload beheben](/sharing/troubleshoot-file-request)
- [Empfangsbeleg sichern](/sharing/request-uploader-save-receipt)
