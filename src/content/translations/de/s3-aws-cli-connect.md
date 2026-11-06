---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "de",
  "revision": 1,
  "title": "AWS CLI mit dosya S3 verbinden",
  "summary": "Richten Sie ein eigenes AWS-CLI-Profil für dosyas pfadbasierten S3-Endpunkt ein. Testen Sie Listen, Upload, Download und Vergleich einer Datei. Entfernen Sie die Testdatei sicher.",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Implementierung und Tests geprüft. Lokale Nachweise: apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/head-object.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/lib/usage/plan-limits.ts, src/pages/developer/s3.astro. Offizielle Referenzen: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. Externe Befehle stammen aus dem Quellcode und wurden, soweit angegeben, mit temporären lokalen Testdaten geprüft. Keine Produktionszugangsdaten oder entfernten Schreibzugriffe verwendet. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Ergänzende offizielle Quelle geprüft: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Prüfanpassung: frühere Abbildung durch ein aus den Quellen abgeleitetes Ablaufdiagramm zur aktuellen Anleitung ersetzt. Beide 1200x675-Darstellungen auf abgeschnittenen Text sowie schmale Ansicht und Vollbild geprüft. Diagramme zeigen Befehlsphasen, keine erfundene App-Oberfläche. Drosselungsantworten: apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "AWS CLI S3-kompatibler Endpunkt",
    "AWS-Profil",
    "Pfadbasierte Adressierung",
    "dosya-S3-Upload"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
Testen Sie dosya S3 mit einem eigenen benannten AWS-CLI-Profil, ohne normale AWS-Zugangsdaten zu ändern. Diese Anleitung listet einen Workspace auf, lädt eine eindeutig benannte Textdatei hoch, lädt sie herunter und vergleicht die Bytes. Direkte `s3api`-Aufrufe machen den Kleindateitest gut prüfbar.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="Ablaufdiagramm: eigenes AWS-Profil einrichten, Workspace-Bucket auflisten, neue Testdatei hochladen und prüfen, danach herunterladen und Bytes vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ablaufdiagramm: eigenes AWS-Profil einrichten, Workspace-Bucket auflisten, neue Testdatei hochladen und prüfen, danach herunterladen und Bytes vergleichen. <a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Installieren Sie AWS CLI v2 nach der [AWS-Plattformanleitung](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html). Führen Sie dann `aws --version` aus. Die Shellbeispiele nutzen macOS-/Linux-POSIX-Syntax. `aws`-Befehle laufen auch in PowerShell. Ersetzen Sie dort lokale Prüfungen mit `printf`, `cmp` und `$?` durch die entsprechenden Befehle.

Öffnen Sie im gewünschten dosya-Workspace **Integrationen → S3** und kopieren Sie die **Bucket**-ID. Endpunkt: `https://api.dosya.dev/s3`, Region: `us-east-1`, Adressierung: **path**. Es gibt kein WebDAV-Präfix `All/`. Bei Ordneranker beginnen Objektschlüssel darunter. Nutzen Sie `aws-check.txt` innerhalb des Ankers, nicht `AnchorName/aws-check.txt`.

Erstellen Sie Zugangsdaten über **Profil → API-Schlüssel → API-Schlüssel erstellen**. Wählen Sie für alle drei Tests **Vollzugriff**, den gewünschten **Workspace** und **S3-Gateway** unter **Einschränkungen und Gültigkeit → Protokolle → Nur ausgewählte**. Erstellen Sie den API-Schlüssel, klappen Sie die Zeile auf und wählen Sie **S3-Zugangsdaten → Aktivieren**. Kopieren Sie **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel** aus dem Dialog. `dos_…` ist kein AWS-CLI-Geheimnis. Das S3-Geheimnis erscheint nur bei Erstellung. **Aktiv · ansehen** kann es danach nicht abrufen. Erstellen Sie bei Verlust einen Ersatz-API-Schlüssel mit neuem S3-Paar, stellen Sie die Clients um und widerrufen Sie danach den alten API-Schlüssel.

Ihre Rolle muss S3, Dateilisten, Upload und Download erlauben. Neue verschachtelte Präfixe brauchen zusätzlich Ordnererstellung. Nutzung im kostenlosen Tarif ist innerhalb der Kontingente erlaubt. Kostenlose Konten dürfen drei API-Schlüssel haben, insgesamt gilt eine Obergrenze von 20. Ausdrückliche Zugriffs- und Nutzungsbeschränkungen gelten bei jedem Befehl weiter.

## Schritte: ein privates Profil einrichten

1. **Wählen Sie ein noch nicht vorhandenes Profil.** Diese Anleitung nutzt `dosya-help-check`. Prüfen Sie zuerst `aws configure list-profiles`. Nutzen Sie durchgehend einen anderen Namen, wenn das Profil bereits zu einer Verbindung gehört.
2. **Geben Sie das Paar interaktiv ein.** Führen Sie aus:

```sh
aws configure --profile dosya-help-check
```

Geben Sie die erzeugte S3-Zugriffsschlüssel-ID, ihr S3-Geheimnis, `us-east-1` und `json` ein. Nutzen Sie keine Zugangsdaten als Befehlsargumente und nehmen Sie die Dateien nicht ins Repository auf. Die Eingabe hält das Geheimnis aus dem Shell-Befehlsverlauf. Nutzen Sie dennoch keine aufgezeichnete Terminalsitzung. Die AWS-CLI-Einrichtung garantiert keine maskierte Eingabe.

AWS CLI speichert das Paar standardmäßig in `~/.aws/credentials`, Einstellungen in `~/.aws/config`, auch unter Windows im eigenen Stammordner. Das sind lokale Dateien, kein verschlüsselter Passworttresor. Beschränken Sie sie nach der Einrichtung in einem privaten Unix-Konto:

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **Stellen Sie für dieses Profil pfadbasierte S3-Adressierung ein.** Das ändert nur dessen Konfiguration:

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

Erwartet werden `us-east-1` und `path`. Jeder entfernte Befehl unten setzt `--endpoint-url` ausdrücklich. Ohne diese Option kann die Anfrage AWS statt dosya erreichen. Prüfen Sie diese Zugangsdaten nicht mit einem STS-Identitätsbefehl. dosya bietet ein S3-Gateway, kein AWS STS.

4. **Prüfen Sie die gewählten Quellen privat.** Führen Sie `aws configure list --profile dosya-help-check` aus. In dieser Anleitung mit ausdrücklich benanntem Profil müssen Zugangsdaten aus der gemeinsamen Datei für Zugangsdaten und die Region aus dessen Konfiguration stammen. Befehle ohne `--profile` lösen anders auf und können Umgebungszugangsdaten wählen. Behalten Sie die Profiloption bei jedem Test. Die Ausgabe verdeckt die meisten Zugangsdatenzeichen, gehört aber trotzdem nur in private Diagnosen. Siehe [AWS-Zugangsdaten-Priorität](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html).

## Schritte: Testdatei auflisten, hoch- und herunterladen

Ersetzen Sie überall `ws_example` durch die kopierte Workspace-ID und `aws-check-20261014-unique.txt` durch einen nachweislich unbenutzten neuen Namen. Nutzen Sie einen entbehrlichen lokalen Arbeitsordner. Wählen Sie keinen bestehenden wichtigen Objektschlüssel. PUT kann dessen Inhalt durch eine neue dosya-Version ersetzen.

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

`--max-keys 10 --no-paginate` fordert eine kleine Listenseite an. Ein leerer erlaubter Stamm kann ohne Contents sein. Das beweist nicht, dass keine weiteren Seiten existieren. Größere Durchläufe müssen allen Seiten folgen. Das Gateway begrenzt eine Seite auf 1.000 Einträge.

PUT liefert gewöhnlich JSON mit **ETag**, HEAD enthält **ContentLength**. GET schreibt die Zieldatei und gibt Antwortmetadaten aus. Die Testzeile oben hat einschließlich Zeilenumbruch 31 Bytes. Wählen Sie auch zum Download einen neuen Dateinamen. Eine bestehende lokale Ausgabe kann überschrieben werden. `cmp` bleibt bei gleichen Dateien ohne Ausgabe und endet mit null. Vergleichen Sie in PowerShell `(Get-FileHash ./source.txt).Hash` mit `(Get-FileHash ./download.txt).Hash`. Prüfen Sie `$LASTEXITCODE` sofort nach jedem nativen AWS-Befehl. In POSIX-Shells nutzen Sie sofort `echo $?`. Spätere Befehle ersetzen den Status.

Prüfen Sie in dosya-**Dateien** denselben Dateinamen und dieselbe Größe im gewählten Workspace oder API-Schlüsselanker. CLI-Status null und gleiche heruntergeladene Bytes sind der Verbindungstest. Multipart-ETags sind keine normalen MD5-Hashes. Dieses Verfahren gibt Empfängern keinen öffentlichen Link.

## Erwartetes Ergebnis und bewusste Bereinigung

Sie haben ein eigenes Profil mit erfolgreicher direkter Bucket-Liste und bytegenau geprüftem Testdownload. Behalten Sie es nur bei geplanter weiterer Nutzung. Halten Sie die Zugangsdaten-Dateien privat.

Prüfen Sie zum Entfernen **nur dieser bekannten Testdatei** Bucket und Objektschlüssel erneut. Führen Sie dann aus:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObject liefert auch bei fehlendem Objektschlüssel 204. Ein stilles Ergebnis beweist nicht, dass das Objekt vorher existierte. Tatsächliches Löschen verschiebt die Datei in den dosya-Papierkorb und widerruft Freigaben. Speicher wird nicht sofort frei. Die Aufbewahrungsfrist richtet sich nach dem Tarif des Inhabers: sieben Tage bei kostenlosen Tarifen, 30 Tage bei bezahlten. Endgültige Bereinigung zerstört die wiederherstellbaren Bytes.

Wählen Sie zum Stilllegen der Verbindung **Widerrufen** am zugehörigen API-Schlüssel. Das ist nicht rückgängig zu machen und sperrt das S3-Paar. Cloud-Daten bleiben. Entfernen Sie nur den Block `[dosya-help-check]` aus der lokalen Zugangsdaten-Datei und `[profile dosya-help-check]` aus der Konfiguration. Prüfen Sie vorher das richtige Profil. Löschen Sie keine gemeinsam genutzten AWS-Konfigurationsdateien. Entfernen Sie lokale Testdateien erst nach allen noch nötigen Prüfungen.

## Fehlerbehebung

**AccessDenied beim Auflisten oder Herunterladen.** Reiner Upload-Zugriff reicht nicht. Prüfen Sie API-Zugriffsumfang, S3-Protokoll, Workspace-Bindung, Mitgliedsrolle, Adress- und Zeitfensterbeschränkungen. Die S3-Stammliste nutzt normale Dateipfade statt WebDAV-Sammlungsnamen.

**SignatureDoesNotMatch.** Prüfen Sie, ob Zugriffsschlüssel-ID und Geheimnis aus demselben S3-Dialog stammen. Der Client muss genau den gesendeten Endpunkt, die Region und den Pfad signieren. Proxy-Umschreibungen oder ein vom Aufrufer gewähltes anderes Profil können auch bei richtig gespeichertem Profil scheitern.

**Nutzungs- oder Eingangsdrosselung.** 429 XML **SlowDown** kommt von API-Schlüssel-/Rollennutzung. Lesen Sie Message und beachten Sie vorhandenes Retry-After. Bei Parallelitätsablehnung weniger gleichzeitig übertragen. Wiederholungen füllen kein Bytekontingent auf. Die separate Eingangsdrosselung liefert 429 JSON **{"ok":false,"error":"Too many requests"}** mit Retry-After bei verbrauchten 600 Anfragen/Minute pro Person oder 1.200/Minute pro IP. Warten Sie diese Frist und verteilen Sie anfragereiche Aufträge zeitlich. Workspace-Speicher-/Dateiregeln und täglicher Egress sind separate Grenzen.

**Ein Sicherungsclient benötigt Bucket-Versionierung oder Object Lock.** Diese AWS-Einstellungen sind hier nicht unterstützt. Pfadbasierte Adressierung ergänzt sie nicht. Gleichnamige Uploads nutzen dosya-Historie: standardmäßig 10 Versionen, Bereinigung und sieben Tage Aufbewahrung gealterter Versionen bei kostenlosen Inhabern. Das sind keine AWS-S3-Versions-IDs. Behalten Sie unabhängige Originale.

Stellen Sie vollständige Zugangsdaten, signierte Anfrage-URLs oder ungeschwärzte `--debug`-Ausgabe nie in öffentliche Fehlermeldungen. Bei Uhrzeit- oder URL-Ablehnungen siehe die Anleitung zu Signaturzeitfehlern.

## Weitere Anleitungen

- [S3-Einstellungen, unterstützte Aktionen und Berechtigungsfehler](/integrations/s3-connect)
- [S3-Signatur und Gültigkeitsfehler beheben](/integrations/s3-fix-signature-time-error)
- [AWS-CLI-Konfigurationsreferenz](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)
