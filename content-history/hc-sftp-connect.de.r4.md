---
{
  "articleId": "hc-sftp-connect",
  "locale": "de",
  "revision": 4,
  "title": "Einen SFTP-Client verbinden",
  "summary": "Richten Sie SFTP-Host, Port und Passwortauthentifizierung ein. Prüfen Sie den SSH-Hostschlüssel und testen Sie Workspace-Übertragungen innerhalb der Gateway-Grenzen.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, src/pages/developer/sftp.astro, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/dosya-sftp.service, apps/api/src/middleware.ts, apps/api/src/middleware.sftp-metering.unit.test.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts geprüft. Verbindung und Ablaufdiagramm aus Quellen abgeleitet, keine Live-Client-Zertifizierung. Der Produktions-Hostschlüssel-Fingerabdruck (sftp.dosya.dev Port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) wurde am 2026-12-11 per ssh-keyscan am Produktions-Gateway geprüft und stimmt mit der Schlüsseldatei auf dem Gateway überein. OPEN/CLOSE geprüft: Schreibzugriffe beginnen leer, CLOSE mit null Bytes überspringt Upload, und das Gateway unterstützt kein sitzungsübergreifend gespeichertes Upload-Fortsetzen. Offizielle Referenzen: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Die begrenzte Quellkorrektur wurde am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts geprüft. SFTP-Cache-TTLs von separater API-Autorisierungsausbreitung getrennt, einstellbare Listenverzögerung und Versionsersatz gegebenenfalls präzisiert. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "SFTP-Verbindung",
    "SFTP-Host",
    "SFTP-Zugangsdaten",
    "Cloud-Speicher"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
Verbinden Sie sich mit **sftp.dosya.dev** über **SFTP über SSH** auf Port **2222**. Als Benutzernamen verwenden Sie die E-Mail-Adresse Ihres dosya-Kontos und als Passwort einen vollständigen API-Schlüssel. Der Dienst bietet nur Dateiaktionen. FTP, FTPS und eine interaktive SSH-Shell werden nicht unterstützt.

## Für diesen Client nutzbare Zugangsdaten erstellen

Wählen Sie in der Web-App den Workspace und öffnen Sie **Integrationen → SFTP**. Wenn **SFTP ist für Ihre Rolle nicht verfügbar.** angezeigt wird, bitten Sie den Inhaber des Workspaces oder einen Admin vor der Clienteinrichtung um Zugriff. SFTP-Zugriff sowie Upload-, Download- und Löschberechtigungen sind separate Rollenentscheidungen.

Öffnen Sie **Profil → API-Schlüssel → API-Schlüssel erstellen**. Benennen Sie den API-Schlüssel unter **Verwendungszweck** nach diesem Computer. Wählen Sie **Nur lesbar** für Listen/Downloads oder **Vollzugriff** für Upload und Verwaltung. Öffnen Sie **Einschränkungen und Gültigkeit → Worauf darf er zugreifen? → Protokolle → Nur ausgewählte**, wählen Sie **SFTP** und die passende **Workspace**-Bindung. Erstellen Sie den API-Schlüssel und sichern Sie das einmalige Geheimnis privat.

Wählen Sie für SFTP nicht **Ordner auswählen…**. Ordneranker werden abgelehnt, Workspace-Bindungen unterstützt. Ein API-Schlüssel mit **Nur Upload** kann die für diese Anleitung nötigen Listen nicht abfragen. Vermeiden Sie IP-Beschränkungen: Das Gateway verbindet sich in Ihrem Auftrag mit der API. Diese kann Ihre ursprüngliche Adresse nicht prüfen und lehnt IP-beschränkte API-Schlüssel ab. Gültigkeit, aktive Zeitfenster und anwendbare Nutzungsgrenzen bleiben relevant.

## Die Verbindung einrichten

| Clienteinstellung | dosya-Wert |
| --- | --- |
| Protokoll | SFTP / SSH File Transfer Protocol |
| Host | `sftp.dosya.dev` |
| Port | `2222` |
| Benutzername | E-Mail-Adresse des Inhaberkontos mit gleicher Groß-/Kleinschreibung |
| Authentifizierung | Passwort |
| Passwort | Vollständiger API-Schlüssel `dos_…` |
| Startordner | `/` für die Workspace-Liste |

Der Server unterstützt Passwortanmeldung, keine Anmeldung mit öffentlichem SSH-Schlüssel. Ihre E-Mail ist kein Workspace-Name. Eine Anmeldung mit dem Kontopasswort ist hier nicht möglich. Speichern Sie den API-Schlüssel nur in der privaten Zugangsdatenablage des Clients.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="SFTP-Verbindung mit Host sftp.dosya.dev, Port 2222, Hostschlüsselprüfung, Workspace-Auswahl und Vergleich der Testdatei-Bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie den API-Schlüssel zur Passwortauthentifizierung. Wählen Sie vor der Testübertragung den Workspace. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Trennen Sie in OpenSSH E-Mail und Hostname mit der SSH-Benutzeroption:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Ersetzen Sie die Beispiel-E-Mail. Geben Sie den API-Schlüssel nur am Passwortprompt ein. Terminalbefehle, Skripte und Shellverlauf dürfen kein Geheimnis enthalten. `-P` wählt den SFTP-Port. Kleines `-p` bedeutet etwas anderes. Der Client muss lokal installiert sein.

## Den Host vor der Authentifizierung prüfen

Beim ersten Verbinden zeigt der Client den SSH-Hostschlüssel-Fingerabdruck des Servers und fragt, ob Sie ihm vertrauen. Der Hostschlüssel identifiziert den Server, der API-Schlüssel Ihr Konto. Wir veröffentlichen den Produktions-Hostschlüssel hier im Hilfecenter über HTTPS und in unserem Sicherheits-Whitepaper. Beide Quellen sind unabhängig von der SSH-Verbindung selbst.

| Host und Port | Schlüsseltyp | Fingerabdruck |
| --- | --- | --- |
| `sftp.dosya.dev`, Port `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Vergleichen Sie den vom Client angezeigten Fingerabdruck Zeichen für Zeichen mit diesem Wert, bevor Sie ihn akzeptieren. OpenSSH zeigt ihn genau in dieser Form mit `SHA256:` am Anfang. Um ihn vor dem Verbinden auszugeben, führen Sie `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` aus. Der Scan erfasst nur den Hostschlüssel, der über Ihren Netzwerkweg ankommt. Erst der Vergleich mit dem veröffentlichten Wert bestätigt die Identität.

Weicht der Fingerabdruck ab, verbinden Sie sich nicht und senden Sie Ihren API-Schlüssel nicht. Schreiben Sie eine E-Mail an security@dosya.dev mit dem angezeigten Fingerabdruck, der Uhrzeit und dem verwendeten Netzwerk. Falls wir diesen Hostschlüssel einmal ändern, kündigen das Hilfecenter und das Whitepaper dies vorab an.

Stoppen Sie bei **REMOTE HOST IDENTIFICATION HAS CHANGED!**. Vergleichen Sie den neuen Fingerabdruck mit dem veröffentlichten Wert, bevor Sie gespeicherte Hosteinträge ändern. Nutzen Sie `StrictHostKeyChecking=no` nicht als Standardlösung. Der Vertrauenseintrag ist unabhängig vom Clientpasswort. API-Schlüsseltausch behebt keine Hostschlüssel-Abweichung.

## Schritte: navigieren und Übertragung prüfen

1. Verbinden Sie sich und nutzen Sie `pwd` und `ls`. Unter `/` erscheinen nur die mit diesem API-Schlüssel und der Rolle verfügbaren Workspaces, keine WebDAV-Sammlungen wie All oder intelligente Ansichten.
2. Nutzen Sie `cd "My Workspace"` mit einem gelisteten Namen. Ein Workspace-Kurzname funktioniert ebenfalls. `ls` zeigt dessen tatsächliche Dateien und Ordner.
3. Öffnen Sie einen bestehenden Zielordner oder erstellen Sie bei entsprechender Berechtigung mit `mkdir "sftp-check"` einen entbehrlichen Ordner. Im SFTP-Stamm lassen sich keine Workspaces erstellen.
4. Senden Sie mit `put sample.txt sftp-check-20261014.txt` eine eindeutig benannte, nicht leere lokale Testdatei. Warten Sie auf den Abschluss und die abschließende Antwort auf das Schließen der Datei. Das Gateway speichert erst beim Schließen. Auch bei 100 % Fortschritt kann die Speicherung in der Cloud noch ausstehen.
5. Prüfen Sie Namen und Größe in dosya-**Dateien** desselben Workspaces und Ordners. Laden Sie die Datei mit `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` herunter. Vergleichen Sie die Bytes oder SHA-256 mit dem Original.
6. Verbinden Sie sich erneut und listen Sie den Ordner auf, um den gespeicherten Pfad zu prüfen. Änderungen anderer Clients können kurz verzögert erscheinen. Der Ordnercache gilt standardmäßig 10 Sekunden. Bei einem Cache-Fehltreffer erfolgt eine neue Prüfung.

Bei Lesezugriff genügt eine bekannte entfernte Testdatei, die Sie mit `get` herunterladen. Downloads können Offset-Lesezugriffe senden. Ab 64 MiB werden begrenzte Bereiche gelesen. Zeit bis zum ersten Byte und Durchsatz können abweichen. Es gibt weder einen serverseitigen Hashbefehl noch eine Shell-Sitzung. Berechnen Sie Hashes für die lokale Quelle und die heruntergeladene Kopie.

## Erwartetes Ergebnis

Der Workspace-Pfad zeigt die gewünschten Dateien. Der fertige Testdownload stimmt mit dem Original überein. Uploads erscheinen erst nach erfolgreicher Cloud-Speicherung als normale dosya-Dateien. Sie sind keine öffentlichen Freigabelinks.

## Unterstützte Aktionen und Grenzen

Das Gateway unterstützt Listen/stat, `get`, `put`, `mkdir`, Umbenennen/Verschieben, `rm` und `rmdir`. `chmod`/`chown` werden bestätigt, ändern aber keine Workspace-Berechtigungen. Symbolische Links und SSH-Shell/exec sind nicht unterstützt. Clients mit Shell-Prüfung müssen im reinen SFTP-Modus bleiben.

Die ausgelieferte Konfiguration begrenzt Uploads auf **352 MiB (369.098.752 Bytes)**. Bereitstellungen können eine kleinere Grenze setzen. Fehler nennen den aktiven MB-Wert. Das ist unabhängig vom gesamten Cloud-Speicher Ihres Tarifs. Workspace-Größen-/Endungsregeln, freier Speicher und ausdrückliche Zugangsdaten-/Rollengrenzen können kleinere Dateien ablehnen. Kostenlose und bezahlte Konten dürfen SFTP nutzen. Tarifobergrenzen für Anfragen und Parallelität gelten hier nicht. Täglicher Egress und ausdrückliche Grenzen bleiben. Beginnen Sie mit einer Übertragung. Senken Sie bei Drosselung die Clientparallelität.

Uploads bleiben bis CLOSE in der SFTP-Sitzung gepuffert. Leere Uploads erstellen derzeit keine Datei. Unterbrochene Uploads sind nicht sitzungsübergreifend fortsetzbar. **Nutzen Sie kein Upload-Resume, Append, `reput` oder `put -a`.** Der Server lädt beim Schreiböffnen keine bisherigen Anfangsdaten. Senden Sie ab Offset null neu, möglichst mit neuem Namen.

Vollständiger Upload unter bestehendem Namen übergibt dessen Datei-ID an dosyas Versionspfad. Aktuelle Bytes können ersetzt und eine Version ergänzt werden. Standard sind 10 Versionen, sofern nicht anders eingestellt. Aufbewahrung und Bereinigung gelten weiter. Bewahren Sie unabhängige Originale auf, bevor Sie Dateien ersetzen. `rm` und Ordnerlöschen ändern Cloud-Inhalte: Zulässige Elemente gehen in den Papierkorb, Freigabelinks werden widerrufen. Aufbewahrung: sieben Tage für kostenlose Inhaber, sonst 30. Endgültige Bereinigung ist nicht rückgängig zu machen. Wiederherstellung reaktiviert keine widerrufene Freigabe-URL.

## Ablehnungen prüfen

| Meldung oder Status | Aktion |
| --- | --- |
| Passwortauthentifizierung scheitert | Genaue E-Mail, vollen API-Schlüssel, SFTP, Workspace-Bindung, Gültigkeit und Ordner-/IP-Beschränkungen prüfen. Wiederholtes Raten kann eine IP-Sperre auslösen. |
| **SFTP ist für Ihre Rolle nicht verfügbar.** | Workspace-Zugriff anfordern. Ein Clientwechsel umgeht keine Rolle. |
| **access to that workspace is not permitted for this credential** (SFTP-Status 3) | Mitgliedschaft und SFTP-Rollenberechtigung prüfen. |
| **no such file or directory** (Status 2) | Gelisteten Workspace und Pfad prüfen. Unsichtbare Ressourcen können fehlen. |
| **the parent directory does not exist or is not writable by this credential** | Bestehenden Workspace/Ordner und Berechtigungen zum Erstellen/Hochladen prüfen. |
| **write past the 352 MB per-file limit** (oder anderer aktiver Wert) | Für größere Dateien Web-Upload oder geeignetes Protokoll nutzen. Keine Offset-Tricks. |
| **close failed: API 403 …** oder **close failed: API 429 (rate limited - back off and retry) …** | Berechtigungs-/Richtliniendetails prüfen oder warten. Erfolgreiches WRITE beweist keine Speicherung bei CLOSE. |
| **access to this workspace was revoked while the upload was in flight** | Speicherung abgelehnt. Inhaber fragen, statt Teilupload fortzusetzen. |

SFTP bildet API 403 auf Permission denied, 404 auf fehlende Datei und andere Fehler auf Status 4 ab. Clients können nur diese allgemeinen Namen zeigen. Serverdetails haben höchstens 180 Zeichen und schwärzen Geheimnisse, die API-Schlüsseln ähneln. Notieren Sie Aktion, Fehler und Zeit ohne Zugangsdaten.

## Trennen und widerrufen

Nutzen Sie `bye` oder trennen Sie den Client. Entfernen Sie gespeicherte Zugangsdaten separat. Widerrufen Sie den eigenen API-Schlüssel unter **Profil → API-Schlüssel**, wenn der Zugriff enden soll. SFTP-Anmelde- und Rollenberechtigungs-Caches können Entscheidungen jeweils bis zu 60 Sekunden zwischenspeichern. Die API-Autorisierung verwendet eigene Caches. 60 Sekunden sind daher keine Gesamtgarantie für den Widerruf. Prüfen Sie nach wirksamer Invalidierung per neuer Verbindung, ob die Aktion abgelehnt wird. Eine offene Verbindung beweist nicht, dass nach dem Widerruf weiter gespeichert werden darf. Bestehende Workspace-Dateien werden nicht gelöscht.

## Weitere Anleitungen

- [Unterbrochene SFTP-Übertragung wiederherstellen](/integrations/sftp-resume-transfer)
- [API-Schlüssel erstellen und beschränken](/developers/api-key)
