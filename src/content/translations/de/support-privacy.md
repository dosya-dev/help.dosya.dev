---
{
  "articleId": "hc-support-privacy",
  "locale": "de",
  "revision": 1,
  "title": "Diagnosedaten sicher an dosya-Support weitergeben",
  "summary": "Bereiten Sie Schritte, Zeitstempel, Client-Details, IDs sowie geschwärzte Protokolle und Screenshots vor. Halten Sie Zugangsdaten, private Links und Dateiinhalte geheim.",
  "category": "troubleshooting",
  "articleSlug": "support-privacy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/support.tsx; apps/web/src/pages/support-ticket.tsx; apps/web/src/components/support/attach-images.tsx; apps/web/src/components/support/report-problem-dialog.tsx; apps/api/src/pages/api/support/tickets/index.ts; apps/api/src/pages/api/support/tickets/[id]/reply.ts; apps/api/src/lib/support.ts; apps/help/src/content/articles/contact-support.md; apps/help/src/content/articles/suspicious-activity.md quellengeprüft. Kein Ticket gesendet. Nur lokale Repository-Belege, keine Produktionsanfrage. Begrenzte Quellprüfung am 2026-10-23: attach-images.tsx nutzt MAX_BYTES = 5 * 1024 * 1024 und lehnt nur größere Werte ab. Die einschließlich geltende Grenze von 5 MiB unterscheidet sich von „unter 5 MB“ im Formular. Ursprüngliches Datum der vollständigen Prüfung beibehalten.",
  "related": [
    "hc-contact-support",
    "hc-suspicious-activity",
    "hc-vault-recovery"
  ],
  "keywords": [
    "sicheres Support-Ticket",
    "Diagnoseprotokolle schwärzen",
    "Datenschutz beim dosya-Support",
    "Fehlerdetails sicher weitergeben"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cc59ea7aac74517f97d3482b72c4a09f0d2986fff3f9f5531c8fe89c4aa6182"
}
---
Support braucht genug Details, um einen Fehler nachzustellen und zuzuordnen. Authentifizierungsgeheimnisse oder ganze private Dateien sind unnötig. Beschränken Sie den Bericht auf eine Aktion, ein Zeitfenster und die kleinsten Belege für das Ergebnis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/support-privacy-workflow-map-2026-10-14.webp" alt="Sicherer Supportbericht: einmal nachstellen, Zeit und Umgebung notieren, genauen Fehler schwärzen, Anhänge zuschneiden, Geheimnisse prüfen und Ticket-ID behalten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zuordenbare Zeitstempel und nicht geheime Kennungen helfen mehr als umfangreiche Protokolle. Prüfen Sie jedes Feld und jeden Anhang vor der Ticketerstellung. <a class="workflow-map-full" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Prüfen Sie zuerst [status.dosya.dev](https://status.dosya.dev/), wenn mehrere Produktbereiche zugleich ausfallen. Stellen Sie die Aktion nur einmal nach, wenn dadurch keine Zahlung, Einladung, Löschung, kein Upload, Webhook-Auftrag, öffentlicher Link oder externe Nachricht doppelt entsteht.

Notieren Sie:

- Aufgabe, geordnete Schritte, erwartetes und tatsächliches Ergebnis;
- Datum, Ortszeit, Zeitzone und letzten bekannten Erfolg;
- dosya-Oberfläche und Version: Browser, Mobile, Desktop, CLI, API, S3, SFTP, WebDAV oder Integration;
- Betriebssystem und relevante Client-/Laufzeitversion;
- Namen/ID des aktiven Workspaces und betroffene nicht geheime Ressourcen-ID, soweit sicher;
- genauen Fehlertext, HTTP-/SFTP-Status, CLI-Exitcode oder Anfrage-/Zustellungs-/Auftragskennung;
- Häufigkeit des Fehlers und bereits ausgeführte sichere Prüfungen.

Nutzen Sie möglichst ein entbehrliches Testelement. Beschreiben Sie bei vertraulichen Dateien zunächst Typ, ungefähre Größe, Ziel und das Ergebnis der Richtlinienprüfung. Hängen Sie die Originaldatei nicht gleich an.

## Geheimnisse und private Zugangsmöglichkeiten entfernen

Nie mitsenden: dosya-Passwort, E-Mail-Bestätigungscode, Authentifizierungs- oder Notfallcode, Sitzungs-Cookie, Bearer-Token, API-Schlüssel, S3-Geheimnis, Webhook-Signaturschlüssel, Vault-Passphrase/-Wiederherstellungsschlüssel, Kartennummer/-sicherheitscode oder private Freigabe-/Dateianfrage-URL.

Signierte Download-URLs, OAuth-Autorisierungscodes und private Link-Token gewähren Zugriff, auch wenn sie nicht wie Passwörter aussehen. Schwärzen Sie URL-Abfrageparameter und Fragmente. Entfernen Sie aus HTTP-Anfragen `Authorization`, `Cookie`, `X-Dosya-Signature` und andere Header mit Zugangsdaten. Ersetzen Sie Geheimnisse durch Markierungen wie `[API KEY REDACTED]`. Lassen Sie weder erste noch letzte Zeichen sichtbar.

Wurden Zugangsdaten schon veröffentlicht, ersetzen oder widerrufen Sie sie sofort. Nennen Sie dem Support die Art und den Zeitpunkt der Offenlegung. Eine spätere Ticketbearbeitung garantiert nicht, dass außerhalb der sichtbaren Unterhaltung nie Kopien bestanden.

## Protokolle und Screenshots zuschneiden

Senden Sie nur die Zeilen rund um die fehlerhafte Anfrage. Erhalten Sie den genauen Fehler, Status, Vorgang, Zeitstempel und eine nicht geheime ID. Entfernen Sie Umgebungsdaten, Autorisierungsheader, lokale Benutzernamen, Home-Pfade, fremde Dateinamen, E-Mail-Adressen sowie Nutzlast- und Dateiinhalte.

Für Bildanhänge sind PNG, JPEG, WebP und GIF mit jeweils bis zu 5 MiB (5.242.880 Bytes) zulässig, höchstens drei pro Nachricht. Das Formular nennt „unter 5 MB“. Beschränken Sie den Ausschnitt auf das Bedienelement und den Fehler. Dieses Bildfeld nimmt keine Bildschirmvideos, Archive, Dokumente oder beliebigen betroffenen Originaldateien an. Beschreiben Sie solche Dateien und warten Sie auf einen genehmigten privaten Übertragungsweg.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Beispiel der dosya-Workspace-Sicherheitseinstellungen. Workspace-bezogene Angaben vor dem Anhängen an ein Support-Ticket zuschneiden und schwärzen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Workspace-Einstellungen können Namen, Richtlinien und Zugriffswahlen offenlegen. Zeigen Sie nur das zur Erklärung nötige Bedienelement und verdecken Sie andere Werte. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Privates Ticket erstellen und prüfen

1. Melden Sie sich in der Web-App an, öffnen Sie das Profilmenü und wählen Sie **Hilfe erhalten**.
2. Wählen Sie **Neues Ticket** und die passende Kategorie, etwa **Technisches Problem**.
3. Nennen Sie im Betreff Aktion und Ergebnis. Grenze: 200 Zeichen.
4. Beschreiben Sie Nachstellung und Belege. Die Beschreibung erlaubt 10.000 Zeichen.
5. Hängen Sie höchstens drei geschwärzte Bilder eines unterstützten Formats mit je bis zu 5 MiB (5.242.880 Bytes) an.
6. Lesen Sie den ganzen Entwurf samt Dateinamen und sichtbaren Browser-Adressleisten erneut. Wählen Sie dann einmal **Ticket erstellen**.

Die Unterhaltung erscheint unter **Offen**. Ergänzen Sie weitere Belege im selben Ticket, damit Zeitstempel und Antworten zusammenbleiben. Erstellen Sie für Statusnachfragen keine Duplikate. **Fehler melden** ist eine getrennte Funktion für strukturierte Diagnosedaten. Prüfen Sie vor dem Senden deren Inhalt. Für kontobezogene Support-Unterhaltungen nutzen Sie **Neues Ticket**.

## Diagnosebeispiele nach Oberfläche

| Fall | Hilfreiche Belege | Nicht mitsenden |
| --- | --- | --- |
| Upload/Download | Dateityp, ungefähre Bytes, Workspace/Ordner, Transferstatus, Netzwechsel, genauer Fehler | Vertrauliche Originaldaten, signierte Download-URL, Cookies |
| Freigabe/Dateianfrage | Erstellen/Öffnen/Download, Gültigkeit, Empfänger/Browser, sichere Anfrage-/Freigabe-ID | Öffentliches Token, Passwort/Zugangscode, unnötige private Empfängerdaten |
| MCP/OAuth | Client/Version, Server-URL, Zustimmungsstufe, Workspace, Werkzeug, genaue nicht geheime Antwort | Zugriffs-/Erneuerungstoken, Autorisierungscode, offengelegter Dateitext |
| API/S3/SFTP/CLI | Methode/Operation, Client-Version, Endpunkt/Port, Status/Code, Zeit, geschwärzte Anfrage-ID | Zugangsdaten, Geheimnis, Authorization-Header, ganzer privater Objektpfad |
| Mobile Fotosicherung | Plattform-/App-Version, Sicherungsbeschriftung, Berechtigungsumfang, Richtlinie, Workspace, Elementtyp/-größe | Fotoinhalte, ganze Mediathekliste, Geräte-Sicherungszugangsdaten |
| Abrechnung/Konto | Tarif, Rechnungsdatum, letzte vier Ziffern nur auf Anfrage, Anmeldemethode, Fehler | Ganze Kartennummer, Sicherheitscode, Passwort, 2FA-/Notfallwerte |

## Erwartetes Ergebnis

Durchsuchen Sie den Entwurf und die Anhänge nach `dos_`, `DOSYA`, `whsec_`, `Authorization`, `Cookie`, `token=`, `code=`, langen URL-Abfragen, QR-Codes und privaten URLs. Prüfen Sie Zeitzone und die genaue fehlerhafte Operation. Bewahren Sie die Ticketreferenz auf.

Seriöser Support braucht weder Passwort, Zwei-Faktor-Code, Vault-Wiederherstellungsschlüssel noch vollständige API-/S3-Geheimnisse. Geben Sie diese auch auf Nachfrage nicht heraus. Hinterfragen Sie die Anfrage in der bestehenden angemeldeten Support-Unterhaltung. Sichern Sie schon offengelegte Zugangsdaten ab.

## Weitere Anleitungen

- [Support kontaktieren](/troubleshooting/contact-support)
- [Auf verdächtige Aktivität reagieren](/account/suspicious-activity)
- [Vault-Zugriff wiederherstellen](/files/vault-recovery)
