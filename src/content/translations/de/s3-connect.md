---
{
  "articleId": "hc-s3-connect",
  "locale": "de",
  "revision": 1,
  "title": "Einen S3-kompatiblen Client verbinden",
  "summary": "Richten Sie pfadbasierten S3-Zugriff mit Workspace-Bucket und erstellten S3-Zugangsdaten ein. Prüfen Sie Übertragungen, unterstützte Aktionen und Grenzen.",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Implementierung und Tests geprüft. Lokale Nachweise: apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/operations/list-buckets.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/delete-objects.ts, apps/api/src/lib/s3/operations/upload-part.ts, apps/api/src/lib/s3/operations/create-multipart.ts, apps/api/src/lib/s3/operations/complete-multipart.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, src/pages/developer/s3.astro. Externe Befehle stammen aus dem Quellcode und wurden, soweit angegeben, mit temporären lokalen Testdaten geprüft. Keine Produktionszugangsdaten oder entfernten Schreibzugriffe verwendet. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Sichtbarkeit: apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/visibility.ts. Drosselungsantworten: apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3-Client mit kompatiblem Speicher verbinden",
    "S3-Endpunkt",
    "Pfadbasierte Adressierung",
    "Workspace-Bucket",
    "S3-Zugangsdaten"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
Verbinden Sie den S3-Client mit `https://api.dosya.dev/s3`, **pfadbasierter Adressierung**, Region `us-east-1` und dem S3-Zugangsdatenpaar eines dosya-API-Schlüssels. Der Bucket ist eine Workspace-ID, kein Anzeigename. Das Gateway bietet normale Workspace-Dateien an. AWS-Bucket-Verwaltung und Funktionen für Unveränderlichkeit gehören nicht zum unterstützten Umfang.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="S3-Einrichtung: Erstellen Sie einen beschränkten API-Schlüssel mit S3-Zugriff, laden Sie eine Testdatei herunter und vergleichen Sie sie. Widerrufen Sie danach den Test-API-Schlüssel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3-Prüfschritte: beschränkten API-Schlüssel mit S3 erstellen, Testdatei herunterladen und vergleichen, danach den Test-API-Schlüssel widerrufen. <a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Wählen Sie den gewünschten Workspace und öffnen Sie **Integrationen → S3**. Unter **Verbindungseinstellungen** finden Sie Endpoint, Region und Bucket dieses Workspaces. Bei **Das S3-Gateway ist für Ihre Rolle nicht verfügbar.** bitten Sie den Inhaber oder Admin des Workspaces vor der Einrichtung um S3-Zugriff. Rollenberechtigungen für Auflisten, Upload, Download und Löschen gelten zusätzlich.

S3 ist im kostenlosen Tarif innerhalb der Speicher- und Downloadkontingente nutzbar. Effektiv kostenlose Konten dürfen drei API-Schlüssel erstellen, insgesamt gilt eine Grenze von 20. Ausdrückliche API-Schlüssel- oder Rollengrenzen können Dateigröße, tägliche Downloadbytes, Anfragen pro Minute und aktive Übertragungen begrenzen. Tarifobergrenzen für Anfragezahl und Parallelität gelten für das Protokoll nicht. Ausdrückliche Beschränkungen und Egress-Grenzen bleiben bestehen.

## Schritte: das richtige Zugangsdatenpaar erstellen

1. Öffnen Sie **Profil → API-Schlüssel → API-Schlüssel erstellen**. Geben Sie unter **Verwendungszweck** eine Bezeichnung ein. Wählen Sie für diesen Test zum Auflisten, Hochladen und Herunterladen **Vollzugriff**. **Nur lesbar** erlaubt Lesen und Herunterladen, keine Uploads. **Nur Upload** erlaubt weder Objektlisten noch Downloads.
2. Wählen Sie unter **Einschränkungen und Gültigkeit** bei **Protokolle** **Nur ausgewählte** und **S3-Gateway**. Binden Sie den gewünschten **Workspace**. Wählen Sie eine kurze Gültigkeit und prüfen Sie passende Adress-, Zeitfenster- und Nutzungsgrenzen. **Ordner auswählen…** kann einen Ordner zum Client-Stamm machen.
3. Wählen Sie **Schlüssel erstellen**. Sichern Sie den vollständigen API-Schlüssel `dos_…`, falls Sie ihn zusätzlich brauchen. Er erscheint nur bei Erstellung. Der S3-Client braucht ein separates Paar, nicht diesen Wert.
4. Klappen Sie die gespeicherte Zeile auf. Wählen Sie bei **S3-Zugangsdaten** **Aktivieren**. Kopieren Sie im Dialog **S3-Zugangsdaten** vor **Fertig** die Werte **Zugriffsschlüssel-ID**, **Geheimer Zugriffsschlüssel**, **Endpunkt** und **Region**. Die Zugriffsschlüssel-ID beginnt mit `DOSYA`. Das erzeugte Geheimnis hat 40 Zeichen. Nutzen Sie die geschützte Zugangsdatenablage des Clients.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Referenz zur S3-Clientverbindung: Dialog zum Erstellen eines API-Schlüssels mit Protokollen, Workspace und Gültigkeit." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Referenz zur S3-Clientverbindung: Dialog zum Erstellen eines API-Schlüssels mit Protokollen, Workspace und Gültigkeit. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Screenshot zeigt das API-Schlüssel-Formular, nicht den späteren S3-Geheimnisdialog. S3-**Aktiv · ansehen** zeigt die Zugriffsschlüssel-ID erneut, ersetzt das Geheimnis aber durch **(Der geheime Schlüssel lässt sich nicht erneut abrufen. Widerrufen und ersetzen Sie ihn zur Schlüsselrotation.)**. Erneutes Aktivieren desselben API-Schlüssels liefert **S3 credentials already exist for this API key. Delete and recreate to regenerate.**. Bei Verlust brauchen Sie einen neuen API-Schlüssel mit neuem Paar. Stellen Sie betroffene Clients um und widerrufen Sie dann den alten API-Schlüssel. Der Widerruf ist nicht rückgängig zu machen und sperrt API-Schlüssel und S3-Paar. Gespeicherte Dateien bleiben.

## Schritte: Verbindungseinstellungen eingeben

| Clientfeld | dosya-Wert |
| --- | --- |
| S3-kompatibler Endpunkt / Dienst-URL | `https://api.dosya.dev/s3` |
| Region | `us-east-1` |
| Signatur / Authentifizierung | AWS Signature Version 4 |
| Zugriffsschlüssel | Die erzeugte Zugriffsschlüssel-ID `DOSYA…` |
| Geheimer Zugriffsschlüssel | Das zugehörige S3-Geheimnis, niemals der API-Schlüssel `dos_…` |
| Adressierung | Pfadbasiert (`forcePathStyle: true` im AWS SDK für JavaScript) |
| Bucket | Genaue Workspace-ID aus **Integrationen → S3**, etwa `ws_example` |

Setzen Sie den Bucket nicht in den Hostnamen. Das Objekt `checks/sample.txt` liegt unter `/s3/ws_example/checks/sample.txt` und erscheint in **Dateien** als `sample.txt` im Ordner `checks`. S3 ergänzt keine WebDAV-Sammlung `All`. `All/sample.txt` würde einen normalen Ordner bezeichnen. Verwenden Sie auch nach einer Workspace-Umbenennung weiterhin die genaue ID.

Ein API-Schlüssel mit Ordnerbeschränkung behält die Workspace-Bucket-ID. Jeder Objektschlüssel gilt **relativ zum Anker**. Bei Anker `Projects` erreicht `checks/sample.txt` den Pfad `Projects/checks/sample.txt`. Stellen Sie `Projects` nicht erneut voran. Die Ordnerbeschränkungen von Mitgliedschaft und API-Schlüssel wirken gemeinsam. Ausgeschlossen ist der Zugriff oberhalb des Mitgliedsunterbaums, auf andere gebundene Workspaces und auf gelöschte Anker. Elemente, die für den API-Schlüsselinhaber oder die Rolle ausgeblendet sind, gelten als fehlend. Eine Ausnahme gilt, wenn die Rolle **hide_files** zum Ansehen ausgeblendeter Elemente hat. Der API-Schlüssel umgeht diese Sichtbarkeitsregeln nicht.

## Schritte: eine Testübertragung prüfen

1. Listen Sie den gewählten Bucket möglichst direkt per ID auf. Die Bucket-Suche kann nur erlaubte Workspaces zeigen. Erfolgreiche Suche beweist keine Upload-Berechtigung.
2. Wählen Sie einen neuen Testnamen unter einem erlaubten entbehrlichen Präfix, etwa `checks/s3-first-sample.txt`. Laden Sie harmlose Bytes hoch und warten Sie auf das Clientergebnis. Wenn Ihre Rolle das Erstellen von Ordnern erlaubt, können neue verschachtelte Pfade fehlende Ordner erzeugen.
3. Laden Sie dosya-**Dateien** neu. Prüfen Sie tatsächlichen Workspace-/Ankerpfad, Namen und Bytezahl. Laden Sie genau diesen Objektschlüssel in eine separate lokale Datei herunter. Vergleichen Sie Inhalt oder lokal berechneten SHA-256.
4. Behalten Sie `checks/s3-first-sample.txt` zur Prüfung oder löschen Sie genau dieses Objekt im Client. Zum Stilllegen dieser Testverbindung wählen Sie **Widerrufen** an deren eigener Zeile unter **Profil → API-Schlüssel**. Nur das lokale Profil zu löschen lässt Cloud-Testdatei und API-Schlüssel bestehen.

PutObject liefert nach Speicherung HTTP 200 und einen ETag. GET liefert Objektbytes oder eine Bereichsantwort. Listen sind XML mit bis zu 1.000 Einträgen pro Seite. Clients müssen Fortsetzungstokens folgen. Ein ETag allein ist kein allgemeingültiger Dateihash. Multipart-Objekte nutzen Multipart-ETags. Diese Aktionen erstellen keine öffentliche Freigabe-URL. Nutzen Sie dosya-Freigaben für Empfängerzugriff ohne Ihre Zugangsdaten.

## Unterstützte Aktionen und Folgen

Die Routen unterstützen Bucket-/Objektlisten, HEAD, Upload/Download, Kopieren, Löschen, Sammellöschen, Ordnermarker und Multipart-Start, Teilupload, Teilkopie, Liste, Abschluss und Abbruch. Sammellöschen nimmt höchstens 1.000 Objektschlüssel an und meldet Fehler einzeln. Multipart-Teilnummern liegen zwischen 1 und 10.000. Jeder Teil darf höchstens 5 GiB groß sein. Tatsächliche Objekt- und Speichergrenzen können viel niedriger sein. Gescheiterte Multipart-Übertragungen können unfertig bleiben. Brechen Sie den Upload im Client ab, statt anzunehmen, dass lokal abgebrochene Übertragungen auch entfernte Teile löschen.

Buckets entsprechen bestehenden Workspaces. CreateBucket für einen zugänglichen bestehenden Workspace kann als Kompatibilitätsprüfung 200 liefern. Es erstellt keinen Workspace. Bucket-Löschen, AWS IAM/ACLs, Lebenszyklusregeln, einstellbares CORS, Replikation, AWS-S3-Versionierung und Object Lock/Aufbewahrung/Legal Hold sind hier nicht verfügbar. Konfigurationsschreibzugriffe liefern 501 **NotImplemented**. Manche Lesezugriffe liefern leere Konfiguration oder einen benannten Abwesenheitsfehler. Nutzen Sie diesen Endpunkt nicht für Software, die S3-Unveränderlichkeit oder Legal-Hold-Zusagen braucht.

Upload unter einem bestehenden Dateipfad erstellt eine **dosya-Dateiversion**, keine AWS-Versions-ID. Standard sind 10 Versionen pro Workspace. Eine positive eingestellte Grenze entfernt überschüssige Historie. Bei kostenlosen Inhabern werden gealterte Versionen nach sieben Tagen bereinigt. Behalten Sie Originale zur Wiederherstellung. Das Löschen eines zulässigen Objekts liefert auch dann 204, wenn das Objekt bereits fehlt. Eine vorhandene Datei kommt in den Papierkorb, ihre Freigabelinks werden widerrufen. Sie belegt bis zur Bereinigung Speicher. Es gilt die wirksame Aufbewahrung des Inhabers: sieben Tage kostenlos, sonst 30. Bereinigte Bytes und widerrufene Zugangsdaten kommen durch erneutes Verbinden nicht zurück.

## Fehlerbehebung

| Ergebnis | Prüfung oder Abhilfe |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | S3-Zugriffsschlüssel-ID prüfen. Abgelaufene, widerrufene und ungültige API-Schlüssel werden abgelehnt. |
| `SignatureDoesNotMatch` / `The request signature does not match` | Zugehöriges Geheimnis und genau signierten Endpunkt/Pfad prüfen. Alte Anfrage verwerfen und neu signieren lassen. |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | API-Schlüssel mit erlaubtem S3-Protokoll erstellen. |
| `This API key is pinned to a different workspace` | Kopierte Bucket-ID passend zur Workspace-Bindung nutzen. |
| `This role is not permitted to use the S3 gateway` | Workspace-Inhaber oder Admin muss S3-Zugriff der Rolle prüfen. |
| `Upload not allowed`, `Creating folders is not allowed` oder `Object is locked` | Aktion mit Rollenberechtigungen und Zielzustand abgleichen. |
| `EntityTooLarge` oder `QuotaExceeded` | Dateigröße, Workspace-Speicher und ausdrückliche API-Schlüssel-/Rollengrenzen vor Wiederholung prüfen. |
| 429 XML `SlowDown` | API-Schlüssel- oder Rollennutzung verweigert die Anfrage oder Übertragung. Genaue Message lesen, vorhandenes Retry-After beachten. Bei Parallelitätsablehnung weniger gleichzeitig übertragen. Bytekontingente brauchen Rücksetzung oder genehmigte Grenzänderung. |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | Separate Eingangsdrosselung: 600 Anfragen/Minute pro Person oder 1.200/Minute pro IP. Bis Retry-After warten, Anfragen seltener senden und Aufträge derselben Person/IP zeitlich verteilen. |

Authentifizierung erfolgt vor Protokoll-, API-Schlüsselbedingungs-, Nutzungs-, Workspace-Bindungs-, Mitglieds-/Anker- und Rollenprüfungen. Eine behobene Ablehnung kann die nächste sichtbar machen. Erweitern Sie einen beschränkten API-Schlüssel nicht, um andere Aktionsfehler zu verdecken.

## Erwartetes Ergebnis

Der Client erreicht den kopierten Workspace-Bucket mit pfadbasierten SigV4-Anfragen. Das Testziel ist in **Dateien** sichtbar. Separat heruntergeladene Bytes stimmen mit dem Original überein. Eine gespeicherte Verbindungsbezeichnung oder Anmeldung allein reicht für die Einrichtung nicht.

## Weitere Anleitungen

- [AWS-CLI-Test mit eigenem Profil ausführen](/integrations/s3-aws-cli-connect)
- [Signatur- und Anfragezeitfehler beheben](/integrations/s3-fix-signature-time-error)
- [Protokollbeschränkungen eines API-Schlüssels festlegen](/developers/api-key-protocols)
