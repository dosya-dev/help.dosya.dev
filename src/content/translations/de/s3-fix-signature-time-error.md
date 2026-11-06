---
{
  "articleId": "hc-s3-fix-signature-time-error",
  "locale": "de",
  "revision": 1,
  "title": "Einen S3-Signaturzeitfehler beheben",
  "summary": "Unterscheiden Sie S3-Signaturfehler von abgelaufenen vorsignierten URLs. Prüfen Sie die Uhr des signierenden Systems und testen Sie eine neu signierte dosya-Leseanfrage.",
  "category": "integrations",
  "articleSlug": "s3-fix-signature-time-error",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Implementierung und Tests geprüft. Lokale Nachweise: apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/auth.presign-expiry.unit.test.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/xml.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts. Die Codeprüfung bestätigt: kein RequestTimeTooSkewed-Code und keine normale Header-/zukünftige Vorsignatur-Zeittoleranz implementiert. Offizielle Referenzen: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://support.apple.com/guide/mac-help/set-the-date-and-time-mchlp2996/mac; https://learn.microsoft.com/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings; https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html. Externe Befehle stammen aus dem Quellcode und wurden, soweit angegeben, mit temporären lokalen Testdaten geprüft. Keine Produktionszugangsdaten oder entfernten Schreibzugriffe verwendet. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Ergänzende offizielle Quellen geprüft: https://github.com/systemd/systemd/blob/main/man/timedatectl.xml; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Prüfanpassung: frühere Abbildung durch ein quellenbasiertes Ablaufdiagramm zur aktuellen Anleitung ersetzt. Beide 1200x675-Darstellungen ohne Textbeschnitt sowie schmale Ansicht und Vollbild geprüft. Die Diagramme zeigen Befehlsphasen, keine erfundene App-Oberfläche. Die begrenzte Quellkorrektur wurde am 2026-10-22 anhand von apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts, apps/help/src/content/articles/revoke-api-key.md geprüft: verlorenes Geheimnis von vermuteter Offenlegung unterscheiden, bei Offenlegung zuerst widerrufen und dokumentierte Cache-Verzögerungen bewahren. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Zugangsdaten geändert und keine entfernte Anfrage ausgeführt.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 RequestTimeTooSkewed beheben",
    "SignatureDoesNotMatch beheben",
    "Vorsignierte URL abgelaufen",
    "S3 Uhrzeit und Signatur"
  ],
  "sourceRevision": 6,
  "sourceHash": "b79a5f8a8d71fac20fa3c7435580aecf2ef753a4f4595b94def06bfca46f575a"
}
---
Lesen Sie vor Uhrzeit- oder Zugangsdatenänderungen die genauen S3-Werte **Code** und **Message**. `RequestTimeTooSkewed`, `SignatureDoesNotMatch` und eine abgelaufene vorsignierte URL sind verschiedene Fehler. Das aktuelle dosya-Gateway liefert die beiden letzten unten beschriebenen Fälle. Es implementiert **keine** `RequestTimeTooSkewed`-Antwort und keine dokumentierte Zeittoleranz für normale Anfragen.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" alt="Prozessdiagramm: Signaturabweichung von abgelaufener vorsignierter URL unterscheiden, das tatsächlich signierende System prüfen, eine neue Anfrage erzeugen und die Bucket-Liste nur lesend testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prozessdiagramm: Signaturabweichung von abgelaufener vorsignierter URL unterscheiden, das tatsächlich signierende System prüfen, eine neue Anfrage erzeugen und die Bucket-Liste nur lesend testen. <a class="process-diagram-full" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start: den tatsächlichen Fehler bestimmen

Sichern Sie Status, geschwärztes XML mit den genauen Werten **Code** und **Message**, Clientversion und tatsächlichen Endpunkt-Host/-Pfad einer gescheiterten Aktion. dosyas Authentifizierungs-XML enthält **RequestId** (aktuell `0`), kein garantiertes Diagnosefeld für Serverzeit oder maximale Zeitabweichung. Entfernen Sie Authorization, S3-Geheimnisse und die ganze vorsignierte Abfrage aus allem, was Sie weitergeben.

| Antwort | Bedeutung in der aktuellen dosya-Implementierung |
| --- | --- |
| 403 `SignatureDoesNotMatch` / `The request signature does not match` | Die neu berechnete SigV4-Signatur weicht ab. Geheimnispaarung und veränderte signierte Daten prüfen. Die Meldung allein beweist keine falsche Uhrzeit. |
| 403 `AccessDenied` / `Request has expired` | Die vorsignierte Anfrage liegt nach signiertem Zeitstempel plus angegebener Gültigkeit. |
| 400 `InvalidRequest` / `X-Amz-Expires is required for presigned requests` | Der Anfrage mit Abfrageauthentifizierung fehlt die nötige Gültigkeitsdauer. |
| 400 `InvalidRequest` / `X-Amz-Expires must be an integer between 1 and 604800 seconds` | Die angegebene Dauer ist ungültig. Neu erzeugen, statt sie zu bearbeiten. |
| 400 `InvalidRequest` / `Invalid X-Amz-Date` | Das Vorsignaturdatum entspricht nicht dem Parserformat `YYYYMMDDTHHMMSSZ`. |
| 403 `AccessDenied` / `Missing X-Amz-Date` | Der signierten Headeranfrage fehlt der Zeitstempel. |
| 403 `InvalidAccessKeyId` | Zugriffsschlüssel-ID ungültig, widerrufen, abgelaufen oder sonst unverfügbar. Zeitsynchronisierung stellt den API-Schlüssel nicht wieder her. |

Die geprüfte Vorsignaturdauer beträgt **1–604.800 Sekunden (sieben Tage)**. Der Server akzeptiert genau die Gültigkeitsgrenze, danach keinen Zeitpunkt. Aktuelle Headerauthentifizierung hat keine allgemeine Prüfung „±5/15 Minuten“. Der Vorsignaturcode bietet kein Toleranzfenster für zukünftige Daten. Verlassen Sie sich weder auf weiter nutzbare alte Headersignaturen noch auf AWS-Toleranzen. Erzeugen Sie für jeden Wiederholungsversuch eine neue Anfrage.

Meldet der Client **RequestTimeTooSkewed**, prüfen Sie, ob die Netzwerkanfrage tatsächlich `api.dosya.dev/s3` statt AWS, eines anderen Dienstes oder Proxys erreicht. Die Clienterklärung kann eine andere zugrunde liegende Antwort zusammenfassen. Die [AWS-Fehlerbehebung](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html) erklärt zeitbezogene AWS-Signaturfehler, keine dosya-Zeitregel.

## Schritte: Uhrzeit des signierenden Systems prüfen

1. Pausieren Sie den gescheiterten automatischen Auftrag, damit er nicht denselben signierten Inhalt erneut sendet. Bestimmen Sie, ob Ihr Computer, ein Container, Build-Runner oder App-Server signiert. Eine korrigierte Browseruhr repariert keine anderswo erstellte Signatur.
2. Prüfen Sie die UTC-Zeit dieses Systems. Die Befehle unten zeigen nur Uhrzeit und Status. Sie ändern das System nicht:

```sh
# macOS or Linux
 date -u '+%Y-%m-%dT%H:%M:%SZ'
# Linux systems that use systemd (not every container has it)
 timedatectl status
```

```powershell
# Windows PowerShell
(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
w32tm /query /status
```

3. Vergleichen Sie mit einer vertrauenswürdigen Zeitquelle Ihrer Organisation. UTC bezeichnet über Zeitzonen hinweg denselben Zeitpunkt. Eine andere Anzeigezeitzone synchronisiert keine Uhr. Der HTTP-Date-Header kann grobe Abweichungen zeigen, ist aber kein maßgeblicher Zeitsynchronisierungsdienst. Proxys und Caches können ihn irreführend machen.
4. Nutzen Sie bei falscher Uhrzeit die automatische Zeiteinstellung des Betriebssystems oder den Zeitdienst Ihres Admins. Unter macOS bietet „Datum & Uhrzeit“ automatische Zeit. Windows „Datum und Uhrzeit“ bietet Zeitsynchronisierung. Prüfen Sie unter systemd-Linux den NTP-Status. Bei verwalteten Geräten, VMs und Containern muss eventuell der Host-Admin die Synchronisierung reparieren. Prüfen Sie danach die UTC-Ausgabe erneut.

Die Befehle können einen Dienst oder eine Plattformberechtigung brauchen. Scheitert `timedatectl` oder `w32tm`, beweist das keine ungültigen dosya-Zugangsdaten. Halten Sie das signierende System synchron, ohne HTTPS-Prüfung abzuschalten oder API-Schlüssel-Berechtigungen auszuweiten.

## Schritte: eine neue signierte Leseanfrage senden

Nutzen Sie ein korrekt eingerichtetes AWS-CLI-v2-Profil, hier `dosya-help-check`. Es braucht das **S3**-Zugangsdatenpaar, die Region `us-east-1` und `s3.addressing_style` auf `path`. Öffnen Sie **Profil → API-Schlüssel**, klappen Sie einen S3-fähigen API-Schlüssel auf und wählen Sie **S3-Zugangsdaten → Aktivieren**. Das Geheimnis erscheint nur im Erstellungsdialog. Nutzen Sie zur Diagnose **Nur lesbar**, an Ihren Workspace gebunden und mit erlaubtem S3-Gateway. Die Workspace-Rolle muss ebenfalls S3 und Listen erlauben.

Richten Sie das Profil interaktiv mit `aws configure --profile dosya-help-check` ein, nicht mit einem Geheimnis als Shellargument. Überschreiben Sie kein bestehendes fremdes Profil. Setzen Sie pfadbasierte Adressierung mit `aws configure set s3.addressing_style path --profile dosya-help-check`. Ersetzen Sie unten `ws_example` durch **Bucket** aus **Integrationen → S3**:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 1 --no-paginate
```

Dieser Befehl signiert eine neue Anfrage. Erneutes Anklicken einer gespeicherten vorsignierten URL tut das nicht. Erwarten Sie eine Listenseite, bei leerem Ziel eventuell ohne Contents, und CLI-Status null. Die reine Leseliste überschreibt und löscht nichts. Bei neuer Protokoll-, Rollen-, IP-, Zeitfenster- oder Nutzungsablehnung ist das Zeit-/Signatursymptom behoben. Die Zugriffsfrage muss separat korrigiert werden. Der API-Schlüssel kann die Rolle nicht übersteigen. Allein zum Signaturbeheben ist kein Tarifupgrade nötig. API-Schlüsselzahlen und normale Kontingente gelten weiter.

## Vorsignierte Links, Proxys und Signaturabweichungen

**Abgelaufene URL.** Lassen Sie die vertrauenswürdige erzeugende App nach korrigierter Systemzeit eine neue URL erstellen. Verlängern Sie `X-Amz-Expires` nicht. Schreiben Sie `X-Amz-Date` nicht um und entfernen Sie keine Parameter von Hand. Diese Werte gehören zur Signatur. Die vorsignierte URL enthält Zugangsdaten. Geben Sie sie nur dem vorgesehenen Empfänger, nie in öffentlichen Diagnosen weiter. Eine neue URL ist keine zeitlich unbegrenzte öffentliche dosya-Freigabe. Widerruf der zugehörigen Zugangsdaten beendet ebenfalls den Zugriff.

**Uhrzeit stimmt, SignatureDoesNotMatch bleibt.** Gleichen Sie `DOSYA…` mit dem Geheimnis genau dieses API-Schlüssels ab. Endpunkt mit `/s3`, pfadbasierte Adressierung sowie unverändert ankommende signierte Methode, Objektpfad, kodierte Abfrage, Host- und Inhaltshash-Header sind nötig. Ein umschreibender Proxy kann jede signierte Komponente ungültig machen. Prüfen Sie das tatsächlich vom Auftrag gewählte Profil. Ohne ausdrückliches `--profile` können Umgebungszugangsdaten gewählt werden. Prüfen Sie die vorgesehenen Quellen privat mit `aws configure list --profile dosya-help-check`.

**Gespeicherte oder wiederholte Anfrage.** Schalten Sie die Wiederverwendung gespeicherter Authorization-Header und vorsignierter URLs aus. Das SDK muss beim Senden jede Anfrage signieren. Gleiche Bytes erneut zu senden behält die alte Gültigkeit. Umgeht direkter Zugriff einen Proxy, testen Sie jeden Weg mit neuer Signatur. Übertragen Sie keine Signatur zwischen verschiedenen Hosts.

**Geheimnis verloren oder offengelegt.** S3-**Aktiv · ansehen** kann es nicht wiederherstellen. Bei Verlust ohne Offenlegungsverdacht: Ersatz erstellen, betroffenes signierendes System umstellen, Ersatz prüfen, dann alten API-Schlüssel widerrufen. Bei Verdacht zuerst den offengelegten API-Schlüssel widerrufen und vorübergehende Clientunterbrechung hinnehmen. Lassen Sie ihn nicht während Ersatztests aktiv. Widerruf ist nicht rückgängig zu machen und betrifft alle Clients dieses API-Schlüssels/Paars. Cloud-Dateien bleiben. Cache-Invalidierung beginnt beim Widerruf. Andere Isolate oder Edge-Caches können kurz weiter autorisieren. Prüfen Sie mit einer harmlosen Leseanfrage die Ablehnung alter Zugangsdaten. Tauschen Sie andere Client-API-Schlüssel nicht nur wegen einer fehlerhaften Anfrage aus.

## Erwartetes Ergebnis

Eine frisch erzeugte Leseanfrage gelingt am gewünschten dosya-Bucket oder liefert eine genaue separat prüfbare Zugriffsablehnung. Für den Signaturnachweis war keine Datenänderung nötig. Notieren Sie korrigiertes signierendes System, Endpunkt und Zeitstempel privat. Der geplante Auftrag soll beim nächsten Mal dieselbe Einrichtung verwenden.

## Weitere Anleitungen

- [AWS-CLI-Profil und Übertragungstest](/integrations/s3-aws-cli-connect)
- [S3-Verbindungsfelder und Zugriffsgrenzen](/integrations/s3-connect)
- [Andere S3-Zugriffsfehler prüfen](/troubleshooting/s3)
