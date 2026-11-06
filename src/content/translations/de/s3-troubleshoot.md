---
{
  "articleId": "hc-s3-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehler bei dosya-S3-Anmeldung und Zugriff beheben",
  "summary": "Beheben Sie anhand des S3-Fehlercodes Zugangsdaten-, SigV4-, Workspace-, Berechtigungs-, Dateilimit-, Kontingent- oder Anfragelimitfehler.",
  "category": "troubleshooting",
  "articleSlug": "s3",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/s3.tsx, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/list-buckets.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/complete-multipart.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/usage/enforce.ts quellengeprüft. Keine S3-Anfrage in Produktion ausgeführt.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "dosya S3 Fehler SignatureDoesNotMatch",
    "S3 Fehler InvalidAccessKeyId",
    "S3 Fehler AccessDenied",
    "S3 Fehler SlowDown"
  ],
  "sourceRevision": 6,
  "sourceHash": "0396cd322a6ffa030de43a2d47cf0c2d9fbef02d3799d853001d16fb515119b4"
}
---
Notieren Sie vor Änderungen am Profil den vollständigen S3-Code, die Meldung, den HTTP-Status und den Zeitpunkt der Anfrage. Authentifizierung kommt vor Protokollberechtigung, Workspace-Bindung, Mitgliedschaft, Ordneranker, Rolle und Upload-Richtlinie. Das Beheben einer Stufe kann daher eine weitere Ablehnung sichtbar machen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-workflow-map-2026-10-14.webp" alt="S3-Diagnose: DOSYA-Zugangspaar und SigV4-Pfadadressierung prüfen, gebundenen Workspace auflisten und eine erlaubte Objektaktion testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beginnen Sie mit einer reinen Leseabfrage nach Buckets oder Präfixen. Testen Sie Upload oder Löschung erst, wenn Identität, Workspace-Zuordnung und Sichtbarkeit stimmen. <a class="workflow-map-full" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Kopieren Sie aktuelle Werte aus **Integrationen → S3** und der zugehörigen API-Schlüsselzeile:

| Client-Feld | Nötiger Wert |
| --- | --- |
| Endpunkt | `https://api.dosya.dev/s3` |
| Region | `us-east-1` |
| Signierung | AWS-Signatur Version 4 |
| Adressierung | Pfadstil; `forcePathStyle: true` im JavaScript-AWS-SDK |
| Zugangskennung | Generierte ID mit Anfang `DOSYA`, nicht der `dos_…`-API-Schlüssel |
| S3-Geheimnis | Passendes 40-stelliges S3-Geheimnis dieser Zugangs-ID |
| Bucket | Genaue Workspace-ID, etwa `ws_example`, nicht dessen Name |

Nehmen Sie den Bucket nicht in den Hostnamen auf. Bei Ordnerbeschränkung bleibt die Workspace-ID der Bucket, Objektschlüssel gelten relativ zum Anker. Mit Anker `Projects` führt `checks/a.txt` zu `Projects/checks/a.txt`. Ein zusätzliches `Projects/` wählt den falschen verschachtelten Pfad.

Das S3-Geheimnis lässt sich nicht erneut abrufen. Wenn die Zeile **(Der geheime Schlüssel lässt sich nicht erneut abrufen. Widerrufen und ersetzen Sie ihn zur Schlüsselrotation.)** erscheint und das gespeicherte Client-Geheimnis fehlt, erstellen Sie neue API-Zugangsdaten samt neuem Paar. Aktualisieren und prüfen Sie betroffene Clients, bevor Sie die alten Zugangsdaten widerrufen. Der Widerruf ist endgültig, löscht aber keine Dateien.

## Genaue Antwort zuordnen

| S3-Ergebnis | Zu prüfende Ursache | Behebung |
| --- | --- | --- |
| `InvalidAccessKeyId` / **The access key ID does not exist** | Falsche ID, widerrufene/abgelaufene Zugangsdaten oder `dos_…` eingefügt | `DOSYA…`-ID der richtigen Zeile kopieren. Bei inaktiver Zeile Ersatzpaar erstellen. |
| `SignatureDoesNotMatch` / **The request signature does not match** | Geheimnis passt nicht zur ID oder signierter Endpunkt/Pfad/Abfrage weicht ab | Paar, Endpunkt, Region und Pfadstil korrigieren. SDK eine neue Anfrage signieren lassen. |
| `AccessDenied` / **This API key is not permitted to use the S3 gateway** | Protokollbeschränkung schließt S3 aus | Zugangsdaten mit **S3-Gateway** unter Protokolle erstellen oder ersetzen. |
| **This API key is pinned to a different workspace** | Bucket passt nicht zur Workspace-Bindung | Gebundene Bucket-ID oder andere eng gebundene Zugangsdaten nutzen. |
| **This role is not permitted to use the S3 gateway** | Rolle hat keine S3-Berechtigung | Inhaber/Admin um S3-Rollenberechtigung bitten. Breitere Zugangsdaten überstimmen die Rolle nicht. |
| `NoSuchBucket`, Objekt fehlt oder Liste unerwartet leer | Workspace-ID, relativer Pfad, Ordnerbeschränkung, ausgeblendet/gesperrt oder Papierkorb | Erlaubten Bucket/Stamm auflisten. Pfad aus Ergebnissen bilden. Mit Dateien im Konto des Schlüsselinhabers vergleichen. |
| **Upload not allowed**, **Creating folders is not allowed** oder **Object is locked** | Umfang/Rolle verweigert Aktion oder Ziel gesperrt | Erlaubte Aktion/Ziel wählen. Erst Rolle prüfen, bevor Zugangsdaten erweitert werden. |
| `EntityTooLarge` | Datei überschreitet aktive Datei-, Schlüssel- oder Rollengrenze | Meldung lesen. Zulässige Datei nutzen oder befugten Admin die wirkliche Grenze ändern lassen. |
| `QuotaExceeded` | Zu wenig Workspace-Speicher | Speicher freigeben oder Kontingent erhöhen vor neuem Multipart-Upload. |
| 429 XML `SlowDown` | Ausdrückliche Anfrage-/Transfer-/Byteregel | `Retry-After` beachten. Bei Parallelitätslimit weniger Transfers. Bytekontingente brauchen Rücksetzung oder befugte Änderung. |
| 429 JSON **Too many requests** | Eingangslimit: 600 Anfragen/Minute je Person oder 1.200/Minute je IP | `Retry-After` abwarten, seltener abfragen/auflisten, Clients gleicher Identität/Adresse zeitlich versetzen. |

Bei vorsignierten Anfragen muss `X-Amz-Expires` eine Ganzzahl von 1 bis 604.800 Sekunden sein. **Request has expired** bedeutet Ende der signierten Gültigkeit. Erzeugen Sie eine neue URL. Änderungen an signierten Parametern machen die Signatur ungültig.

## Erwartetes Ergebnis

1. Listen Sie den genauen Workspace-Bucket oder erlaubtes Präfix. Erfolg belegt Sichtbarkeit, nicht Upload-/Löschberechtigung.
2. Laden Sie ein bekanntes harmloses Objekt unter neuem lokalen Pfad herunter. Vergleichen Sie Größe oder SHA-256 mit dem Original.
3. Wenn API-Schlüssel und Rolle Upload erlauben, senden Sie eindeutig benannte Testbytes an ein befugtes entbehrliches Präfix. Warten Sie auf HTTP 200. Laden Sie **Dateien** neu und das Objekt zum Vergleich herunter.
4. Brechen Sie gescheiterte Multipart-Uploads im Client ab. Lokaler Abbruch kann unfertige Teile zurücklassen.

Listen haben höchstens 1.000 Einträge je Seite. Clients müssen Folgemarken nutzen. Multipart-Teilnummern: 1 bis 10.000. Ein Protokollteil darf höchstens 5 GiB haben. Tatsächliche Objekt-, Speicher-, Zugangsdaten- und Rollenlimits können viel kleiner sein.

## Erfolgreiche, aber unerwartete Änderungen verstehen

Ein Upload an einem vorhandenen dosya-Pfad erzeugt eine neue Dateiversion, keine AWS-Versions-ID. Versionshistorie und Aufbewahrung gelten weiterhin. Ein zulässiger Löschvorgang verschiebt das Objekt in den Papierkorb, widerruft Freigabelinks und kann auch bei einem fehlenden Objekt den Status 204 liefern. Inhalte im Papierkorb belegen bis zum Leeren Speicher. Endgültiges Leeren lässt sich nicht rückgängig machen.

Das Gateway bietet keine AWS-IAM-/ACL-Verwaltung, Lebenszyklusregeln, Replikation, S3-Versionierung oder Object Lock/Legal Hold. Konfigurationsschreibzugriffe darauf liefern `NotImplemented`. Verlangt ein Werkzeug diese Garantien, machen andere Zugangsdaten es nicht kompatibel.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-Formular für neue API-Schlüssel mit S3-Protokoll, Workspace-Bindung, Ordnerzugriff, Gültigkeit und Nutzungsregeln." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Protokoll- und Workspace-Grenzen der API-Zugangsdaten des S3-Paars. Alle gelten auch nach Signaturprüfung. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ohne Geheimnisse Support anfragen

Wenn das Auflisten weiterhin mit einem Fehler endet, nennen Sie Client und Version, Endpunkt, Region, Adressierungsart, Bucket-ID, Methode, Objektpräfix, HTTP-Status, S3-Code und Meldung, Zeit und Zeitzone sowie Workspace- und Ordnerbeschränkungen. Schwärzen Sie die Zugangs-ID, wenn Ihre Richtlinie dies vorschreibt. Senden Sie niemals das S3-Geheimnis, den `Authorization`-Header, eine signierte Abfrage oder den vollständigen privaten Objektpfad.

## Weitere Anleitungen

- [S3 verbinden](/integrations/s3-connect)
- [S3-Berechtigungen begrenzen](/developers/s3-permissions)
