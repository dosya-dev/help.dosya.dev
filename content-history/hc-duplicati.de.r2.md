---
{
  "articleId": "hc-duplicati",
  "locale": "de",
  "revision": 2,
  "title": "Mit Duplicati über S3, WebDAV oder SFTP sichern",
  "summary": "Richten Sie dosya als Duplicati-Ziel ein, beachten Sie Upload-Grenzen und stellen Sie Testdateien in einen neuen Ordner wieder her.",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst. Revision 2 am 29.11.2026 an die englische Revision 2 angepasst.",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "mit duplicati über s3, webdav oder sftp sichern"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
Duplicati läuft auf Ihrem Computer oder NAS und steuert Verschlüsselung, Zeitplan, Aufbewahrung und Wiederherstellung der Sicherung. dosya speichert die Sicherungsdateien. Beginnen Sie mit einem kleinen Quellordner und testen Sie die Wiederherstellung, bevor Sie weitere Daten hinzufügen.

## Schritte: Zugangsdaten vorbereiten

1. Wählen Sie den Ziel-Workspace in dosya. Öffnen Sie für S3 **Integrationen → S3** und kopieren Sie unter **Verbindungseinstellungen** den Bucket-Namen in Kleinbuchstaben, der mit `ws-` beginnt. Er führt zum selben Workspace wie die Workspace-ID neben **Bucket**.
2. Öffnen Sie **Profil → API-Schlüssel → Neuer API-Schlüssel**. Benennen Sie den Schlüssel für diese Sicherung und wählen Sie **Vollzugriff**. Duplicati muss Dateien für Prüfung und Aufbewahrung auflisten, hochladen, herunterladen und löschen können.
3. Wählen Sie unter **Einschränkungen und Gültigkeit** für **Protokolle** die Option **Nur ausgewählte**. Aktivieren Sie passend zum Ziel **S3-Gateway**, **WebDAV** oder **SFTP**. Wählen Sie den Ziel-**Workspace** und prüfen Sie Ablauf- oder Zeitbeschränkungen.
4. Wählen Sie **Schlüssel erstellen**. Für WebDAV oder SFTP speichern Sie den `dos_…`-API-Schlüssel jetzt und verwenden ihn als Verbindungspasswort.
5. Für S3 erweitern Sie die Zeile des Schlüssels und wählen **Aktivieren** neben **S3-Zugangsdaten**. Speichern Sie **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel**, bevor Sie den Dialog schließen. Das Geheimnis wird nur bei der Erstellung gezeigt.

Ihre Workspace-Rolle muss das gewählte Protokoll und die nötigen Dateiaktionen erlauben. Nutzen Sie für jeden Sicherungsauftrag einen eigenen Zielordner.

## Sicherung über S3 einrichten

Wählen Sie in Duplicati **Add backup → New backup**. Benennen Sie den Auftrag, lassen Sie **Encryption** auf AES-256 und legen Sie eine Passphrase fest. Bewahren Sie sie außerhalb des Computers oder NAS auf. Ohne diese Passphrase kann dosya eine verschlüsselte Sicherung nicht wiederherstellen.

Wählen Sie im Zielschritt **S3 Compatible** unter **Select storage type**.

| Feld | Wert |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | Ein |
| Bucket name | Name in Kleinbuchstaben (`ws-…`) aus Integrationen → S3 |
| Folder path | Eigener Pfad, etwa `duplicati/laptop` |
| Access Key ID | Ihre erzeugte `DOSYA…`-Zugriffsschlüssel-ID |
| Secret Access Key | Zugehöriges S3-Geheimnis |

Belassen Sie die voreingestellte **AWS Library**. Nutzen Sie den vorhandenen Workspace-Bucket. Duplicati kann keinen neuen dosya-Workspace erstellen. Tragen Sie hier nicht die Workspace-ID ein: Sie enthält Großbuchstaben, daher markiert Duplicati sie als ungültigen Bucket-Namen, und die MinIO Library lehnt sie ab.

Wählen Sie **Test now** und prüfen Sie vor dem Fortfahren, ob die Verbindung zustande kommt. Ein unbenutztes Ziel sollte als leer gemeldet werden. Wenn Duplicati einen neuen Bucket anlegen möchte, prüfen Sie zuerst den Bucket-Namen und die Berechtigungen des Schlüssels.

## Stattdessen WebDAV nutzen

Wählen Sie **WebDAV** als Zieltyp und tragen Sie Folgendes ein.

| Feld | Wert |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | Ein |
| Path on server | Pfad aus Ihrer Adresse unter Integrationen → WebDAV, gefolgt von einem eigenen Sicherungsordner |
| Username | Ihre dosya-Konto-E-Mail-Adresse |
| Password | Ihr für WebDAV berechtigter `dos_…`-API-Schlüssel |

Zeigt die App beispielsweise `https://api.dosya.dev/webdav/mount/ws_example/Personal/`, tragen Sie unter **Path on server** `webdav/mount/ws_example/Personal/duplicati-laptop` ein. Übernehmen Sie Workspace-ID und Bezeichnung aus Ihrer eigenen Adresse. Fügen Sie nicht die ganze URL im Serverfeld ein.

Wählen Sie **Test now**. Ein neuer Sicherungsordner muss innerhalb des Workspace-Pfads liegen.

## Stattdessen SFTP nutzen

Wählen Sie **SFTP (SSH)** als Zieltyp.

| Feld | Wert |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | Ihre dosya-Konto-E-Mail-Adresse |
| Password | Ihr für SFTP berechtigter `dos_…`-API-Schlüssel |

Verwenden Sie im SFTP-Pfad den Anzeigenamen des Workspaces. Das Stammverzeichnis des Servers listet die Workspaces auf. Der Sicherungsordner muss innerhalb eines Workspaces liegen. Bei tieferen Pfaden erstellen Sie zuerst die übergeordneten Ordner. Duplicati kann bei der Einrichtung eine fehlende Ordnerebene anlegen, aber keine ganze fehlende Ordnerkette.

Wählen Sie **Test now**. Bei einer Warnung zum SSH-Hostschlüssel folgen Sie vor dem Akzeptieren eines unerwarteten Schlüssels der [Anleitung zum SFTP-Hostschlüssel](/integrations/sftp-host-key-warning).

## Quellen, Zeitplan und Aufbewahrung wählen

1. Wählen Sie in Duplicati die Quelldateien und -ordner. Legen Sie einen Zeitplan fest, zu dem Computer oder NAS eingeschaltet ist.
2. Lassen Sie bei den Optionen **Remote volume size** auf **50 MB**. Der Wert muss **64 MB oder kleiner** bleiben. Größere Upload-Anfragen können abgelehnt werden und Sicherungen zum Scheitern bringen.
3. Wählen Sie **Backup retention**, etwa **Smart backup retention**. Halten Sie genug Workspace-Speicher für die aufbewahrten Versionen frei.
4. Lassen Sie Optionen für entfernte Dateisperren oder S3 Object Lock aus. Das dosya-Gateway unterstützt S3 Object Lock nicht.
5. Speichern und starten Sie den Auftrag. Warten Sie auf den Abschluss und testen Sie dann die Wiederherstellung.

Gelöschte Sicherungsvolumes bleiben im Papierkorb von dosya und zählen bis zur endgültigen Löschung zum Speicher. Die automatische Entfernung erfolgt nach sieben Tagen bei Inhabern im kostenlosen Tarif und nach 30 Tagen bei bezahlten Tarifen. Eine kürzere Duplicati-Aufbewahrung schafft daher möglicherweise nicht sofort freien dosya-Speicher.

## Dateien wiederherstellen und prüfen

Öffnen Sie in Duplicati **Restore**, wählen Sie Sicherung, Version und Dateien. Stellen Sie beim ersten Test in einen neuen Ordner wieder her. Öffnen Sie die wiederhergestellten Dateien und prüfen Sie ihren Inhalt.

Wenn der ursprüngliche Computer nicht verfügbar ist, installieren Sie Duplicati auf einem anderen Computer und wählen **Restore → Direct restore from backup files**. Geben Sie dasselbe Ziel und dieselbe Verschlüsselungs-Passphrase ein. Ein neuer dosya-Schlüssel mit Zugriff auf das Ziel kann verlorene Verbindungsdaten ersetzen, nicht aber die Verschlüsselungs-Passphrase.

Lassen Sie Duplicati seine Sicherungsdateien verwalten. Das Umbenennen oder Löschen einzelner Volumes in dosya kann Wiederherstellungen verhindern.

## Häufige Probleme beheben

- **Bucket name is invalid** oder **Bucket name cannot have upper case**: Ersetzen Sie die Workspace-ID durch den `ws-`-Namen in Kleinbuchstaben aus Integrationen → S3 und behalten Sie die **AWS Library**. Er führt zum selben Workspace, Ihre vorhandenen Backups bleiben also, wo sie sind.
- Verbindung abgelehnt oder Anmeldung gescheitert: Prüfen Sie TLS oder SSL, Zugangsdaten, Protokolleinschränkung und Workspace-Berechtigungen. S3 braucht das erzeugte Schlüsselpaar; WebDAV und SFTP brauchen den `dos_…`-Schlüssel.
- Uploads großer Volumes scheitern: Setzen Sie **Remote volume size** auf 50 MB zurück und prüfen Sie die Upload-Fehler des Auftrags.
- SFTP-Ordner fehlt: Fügen Sie den Workspace-Namen ein und erstellen Sie fehlende übergeordnete Ordner.
- Speicher voll: Prüfen Sie aktuelle Sicherungen, aufbewahrte Versionen und Papierkorb, bevor Sie die Aufbewahrung des Auftrags ändern.

## Erwartetes Ergebnis

Duplicati schließt eine Sicherung ab und stellt Ihre Testdateien in einen getrennten Ordner wieder her. Öffnen Sie diese Dateien, bevor Sie sich auf den Zeitplan verlassen.

## Weitere Anleitungen

- [S3-kompatiblen Client verbinden](/integrations/s3-connect)
- [Mit WebDAV verbinden](/integrations/webdav)
- [Mit SFTP verbinden](/integrations/sftp-connect)
- [NAS sichern](/integrations/nas-backup)
