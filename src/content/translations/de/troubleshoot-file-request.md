---
{
  "articleId": "hc-request-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Abgelehnte oder unvollständige Dateianfrage-Uploads beheben",
  "summary": "Ordnen Sie genaue Fehlermeldungen ihrer Ursache zu. Setzen Sie unterbrochene Übertragungen fort und prüfen Sie vor neuem Versuch den tatsächlichen Empfang.",
  "category": "sharing",
  "articleSlug": "troubleshoot-file-request",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/quota.ts und gezielten Unit-Tests geprüft. Bestätigt: genaue Besuchermeldungen, Multipart über 50 MiB mit 10-MiB-Teilen, drei Dateien/drei Teile je Datei gleichzeitig, erneuter Versuch auf derselben Seite ab Teil 1 mit idempotenter Bestätigung vorhandener Teile, erneutes Entsperren, getrennte Sitzungsbeendigung und Platzfreigabe ohne Erfolgsgarantie, tabübergreifende Prüfung des Empfangsbelegs und endgültiges Besucher-Zurückziehen. Vorhandene Aufnahmen geprüft und weiterhin zutreffend.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-manage",
    "hc-storage-usage"
  ],
  "keywords": [
    "Dateianfrage-Upload gescheitert",
    "Dateianfrage abgelehnt",
    "unvollständiger Kunden-Upload",
    "unterbrochenen Upload erneut versuchen",
    "Dateianfrage-Dateigrenze",
    "Uploadfehlermeldung",
    "Cloud-Speichergrenze"
  ],
  "sourceRevision": 2,
  "sourceHash": "137b9d3246fc9595f92a3c9f420c04774ee9b8abfb4744d81b2c55a536082f1a"
}
---
Lesen Sie vor erneutem Senden die Meldung an der Datei. dosya prüft Name, Bytegröße, Restplätze, Zustand, Zielsperre und Workspace-Speicher an verschiedenen Stellen. Erneutes Versuchen hilft nur nach Verbindungsfehlern, umgeht aber weder Regeln noch geschlossene Anfragen.

## Stelle der Unterbrechung bestimmen

| Phase | Beleg auf der Seite | Bedeutung |
| --- | --- | --- |
| Vor dem Upload | Roter Grund unter dem bereitgestellten Dateinamen | Für diese Datei wurden keine Bytes gesendet |
| Währenddessen | Prozent, dann **Retry** und Fehler | Der Browser hat die Übertragung nicht abgeschlossen |
| Danach | Datei in datierter Empfangsliste, Meldung über Empfang beim Anfragenden | dosya hat die Datei erfasst |
| Nach erneutem Öffnen | Früheres Datum mit **Received** | Browser oder Empfängerlink sieht die abgeschlossene Einreichung |

Bei Verbindungsabbruch kann **The connection dropped. Nothing was saved.** erscheinen. Das ist eine Browser-Netzmeldung und belegt keinen fehlenden Serverabschluss vor Antwortverlust. Lassen Sie die ursprüngliche Seite mit Quelldatei und Multipart-Sitzung offen. Prüfen Sie dieselbe Anfrage in einem anderen Tab auf frühere empfangene Dateien. Versuchen Sie auf der ersten Seite nur erneut, wenn kein Empfangsbeleg den Abschluss bestätigt.

## Vorab abgelehnte Datei korrigieren

Die öffentliche Seite prüft diese Grundregeln vor Freigabe von **Upload N files**:

- **This file has no extension, so its type cannot be checked**: Die Anfrage erlaubt nur gelistete Erweiterungen, dem Namen fehlt eine. Erfragen Sie das gewünschte echte Format.
- **.exe is not accepted here - send .pdf, .docx**: Die letzte Erweiterung liegt außerhalb von **Accepts**. Anderes Benennen wandelt keine fremden Inhalte um.
- **84 MB is over the 50 MB limit for this request**: Vergleich einer Datei mit **Per file**.
- **This file is empty**: Die Datei hat null Bytes.
- **There is no slot left on this request**: Fertige Dateien und reservierte laufende Sitzungen belegen **Max. Dateien**.

Entfernen Sie die Zeile, beheben Sie die Ursache und wählen Sie erneut. Erweiterungen werden ohne Groß-/Kleinschreibung verglichen. Andere Personen können den letzten Platz belegen oder der Inhaber eine Regel nach Laden der Seite ändern; der Server kann daher weiterhin ablehnen.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-ready-2026-10-12.webp">
    <img src="/screenshots/request-upload-ready-2026-10-12.webp" alt="Öffentliche Dateianfrage mit angenommener SVG zur Übertragung und wegen ihrer Erweiterung abgelehnter EXE-Datei." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die angenommene Datei bleibt bereitgestellt. Die abgelehnte Zeile nennt die zu korrigierende Erweiterungsregel. <a href="/screenshots/request-upload-ready-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Serverfehler und nötige Inhaberaktion

| Fehler oder Zustand | Änderung | Lösung |
| --- | --- | --- |
| **This request has expired** | Frist beendet | Inhaber setzt eine künftige Frist oder wählt **Nie** |
| **This request was closed** | Inhaber hat widerrufen | Nicht umkehrbar; neue Anfrage nötig |
| **This request has reached its file limit.** | Kein Platz bei atomarer Reservierung | Inhaber erhöht/entfernt **Max. Dateien** oder erstellt Ersatz |
| **This upload request can no longer accept files.** | Vollständige Sperre des Ziels oder eines übergeordneten Ordners | Inhaber entfernt/ändert die Sperre oder das Ziel |
| **File is too large. Maximum size is N MB** | Gemessene/angegebene Größe überschreitet die Grenze | Kleinere erlaubte Datei oder höhere Grenze erfragen |
| **File type .ext is not allowed. Accepted: ...** | Letzte Erweiterung abgelehnt | Gelistetes Format senden |
| Workspace-Speichermeldung | Freie Zuteilung fehlt | Inhaber gibt Speicher endgültig frei, ändert die Zuteilung oder wählt anderen Workspace |

Der Inhaber öffnet **Dateianfragen** und die Anfrage. Unter **Bearbeiten** lassen sich **Gültig bis**, **Upload-Ziel**, **Erlaubte Dateiendungen**, **Max. Dateigröße (MB)** und **Max. Dateien** prüfen. Bearbeiten stellt kein widerrufenes Token wieder her.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp">
    <img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Dateianfrageformular mit erlaubten Erweiterungen, Einzeldateigröße und maximaler Dateianzahl." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Vergleichen Sie vor neuem Versuch die Datei mit aktuellen Erweiterungs-, Einzelgrößen- und Gesamtanzahlregeln des Inhabers. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Unterbrochene Übertragung fortsetzen

Über 50 MiB entstehen fortsetzbare Sitzungen mit 10-MiB-Teilen, bis zu drei Teilen je Datei und drei Dateien gleichzeitig. Solange dieselbe Seite Quelle und Sitzungs-ID hält, nutzt **Retry** die Sitzung weiter, beginnt Teilanfragen aber ab Teil 1. Der Browser fragt jeden Teil erneut an. Bereits erfasste Nummern beantwortet der Server mit gespeichertem Ergebnis, ohne dieselben Bytes erneut im Objektspeicher zu schreiben.

1. Lassen Sie den Tab offen und die Quelldatei auf dem Gerät verfügbar.
2. Lesen Sie nach einem Zeilenfehler die genaue Meldung.
3. Stellen Sie eine stabile Verbindung her und wählen Sie **Retry**.
4. Bei Anfragepasswort und **Your access timed out** geben Sie das aktuelle Passwort ein und wählen **Unlock and continue**. Offene Dateien laufen weiter, fertige bleiben empfangen.
5. Warten Sie auf datierten Empfangsbeleg und Empfangsmeldung beim Anfragenden.

Neuladen verwirft die Warteschlange im Browser-Arbeitsspeicher und den Zugriff auf ausgewählte File-Objekte. Eine neue Seite rekonstruiert diese Sitzung nicht von der Festplatte. Prüfen Sie danach den Empfangsbeleg; fehlt die Datei, wählen Sie sie für einen neuen Upload erneut.

Kleine Dateien nutzen eine Anfrage, keine Multipart-Sitzung. Ihr Fortschritt lässt sich nicht ab einem früheren Byte fortsetzen. **Retry** sendet die ganze kleine Datei erneut, nachdem Sie bestätigt haben, dass diese Datei im Empfangsbeleg fehlt.

## Abbrechen, verwerfen oder zurückziehen

- **Cancel all** stoppt aktive Browseranfragen. Ein bereitgestelltes Element bleibt zum erneuten Senden verfügbar.
- Entfernen einer gescheiterten Multipart-Zeile versucht Serverabbruch ohne Erfolgsgarantie. Sitzungsbeendigung und Platzfreigabe sind getrennte Schreibvorgänge ohne Erfolgsgarantie; jeder kann ausstehen, obwohl der Endpunkt Erfolg meldet. Falsches Passwort oder inaktive Anfrage können beide verhindern. Misslingt die Beendigung, bleibt die ausstehende/laufende Sitzung für die Bereinigung veralteter Sitzungen. Misslingt die Platzfreigabe, kann ein Platz ohne automatische zeitliche Aufhebung gezählt bleiben. Inhaber oder dosya-Support müssen dies gegebenenfalls abgleichen. Abgeschlossene Sitzungen melden Konflikt, weil die gespeicherte Datei den Platz berechtigt belegt.
- Entfernen eines nie gestarteten Elements ändert nur die Browserliste.
- Entfernen eines früheren **Received**-Elements zieht es zurück. Nur dasselbe Empfängertoken oder die ursprüngliche Besucheridentität darf dies.

Zurückziehen entfernt die Workspace-Datei, Versionen und zugehörige Freigaben endgültig, senkt den Anfragezähler und gibt gemessenen Speicher frei. Die Datei geht nicht nach **Gelöscht**; weder hochladende Person noch Inhaber können sie aus dem Papierkorb wiederherstellen. Inhaber-Löschen unter **Dateien** ist anders: wiederherstellbares Löschen, weiter belegter Speicher während der Aufbewahrung und kein zurückgegebener Anfrageplatz.

Nach Fristende oder Widerruf funktioniert öffentliches Zurückziehen nicht mehr. Fragen Sie bei geschlossener Anfrage den Inhaber nach Aufbewahrung.

## Passwort und Einladung prüfen

Das Anfragepasswort ist nicht das dosya-Kontopasswort. Fünf Versuche je Anfragetoken und Client-IP in 15 Minuten sind erlaubt. Danach meldet die Seite 15 Minuten Sperre. Erfolgreiches Entsperren gewährt diesem Browser 30 Minuten Anfragezugriff.

Einladungs-E-Mails ergänzen ein Empfängertoken. Es ordnet Uploads der Adresse zu, ohne Postfachcode zu senden oder zu prüfen. Weiterleitung kann fremde Einreichungen dieser Adresse zuordnen. Nutzen Sie den ursprünglichen persönlichen Link zur Erfassung, aber nicht **Hochgeladen** als Identitätsbeleg.

## Erwartetes Ergebnis

Abgeschlossen ist die Übertragung erst mit empfangener Datei in der datierten Liste und Bestätigung von Anzahl, Größe, Zeit und Anfragereferenz. Der Inhaber sollte die Datei auch in Dateitabelle und Zielordner sehen.

Scheitert auch eine erlaubte kleine Probe, senden Sie Titel, Zeit/Zeitzone, Browser, ungefähre Größe, echte Erweiterung und genaue bereinigte Meldung an den Inhaber. Veröffentlichen Sie weder URL, Passwort noch Inhalt. Der Inhaber prüft Zustand, Zielzugriff und Workspace-Speicher vor Kontakt mit [dosya-Support](https://dosya.dev/contact/).

## Weitere Anleitungen

- [Über eine Dateianfrage hochladen](/sharing/request-upload)
- [Typen, Größen und Anzahl festlegen](/sharing/request-limits)
- [Anfragepasswort setzen](/sharing/request-password)
- [Dateianfrage bearbeiten oder schließen](/sharing/manage-file-request)
- [Workspace-Speicher verstehen](/uploading/storage-usage)
