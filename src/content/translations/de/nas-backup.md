---
{
  "articleId": "hc-nas-backup",
  "locale": "de",
  "revision": 1,
  "title": "Synology-, QNAP- oder ASUSTOR-NAS sichern",
  "summary": "Verbinden Sie die NAS-Backup-App über S3 mit dosya, wählen Sie passende Einstellungen und testen Sie eine Wiederherstellung.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "synology-, qnap- oder asustor-nas sichern"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
Die Backup-App Ihres NAS kann Dateien nach Zeitplan an dosya senden. Verwenden Sie Hyper Backup auf Synology, Hybrid Backup Sync 3 auf QNAP oder Cloud Backup Center auf ASUSTOR. Die jeweilige App verwaltet ihre Sicherungen und Wiederherstellungen selbst.

## Schritte: Ziel und Zugangsdaten vorbereiten

Installieren oder aktualisieren Sie die Backup-App Ihres NAS. Synchronisieren Sie die NAS-Uhr mit einem Zeitserver. Eine falsche Uhrzeit kann die S3-Anmeldung verhindern. Wählen Sie einen dosya-Workspace mit genügend Platz für Dateien, aufbewahrte Versionen und gelöschte Sicherungsdaten.

1. Wählen Sie in dosya den Ziel-Workspace und öffnen Sie **Integrationen → S3**. Kopieren Sie **Bucket**. Der Wert ist die Workspace-ID und nicht dessen Anzeigename.
2. Öffnen Sie **Profil → API-Schlüssel → Neuer API-Schlüssel**. Benennen Sie den Schlüssel nach diesem NAS und wählen Sie **Vollzugriff**. Die Backup-App kann damit hochladen, prüfen, wiederherstellen und alte Sicherungsdaten entfernen.
3. Öffnen Sie **Einschränkungen und Gültigkeit**. Wählen Sie unter **Protokolle** die Optionen **Nur ausgewählte** und **S3-Gateway**. Setzen Sie **Workspace** auf das Sicherungsziel. Prüfen Sie, dass eine Ablaufzeit oder Einschränkung auf aktive Stunden zu Ihrem Zeitplan passt.
4. Wählen Sie **Schlüssel erstellen**. Erweitern Sie die Zeile des neuen Schlüssels und wählen Sie **Aktivieren** neben **S3-Zugangsdaten**.
5. Speichern Sie **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel**. Das Geheimnis wird nur bei der Erstellung gezeigt. Dieses Schlüsselpaar gehört in das S3-Formular des NAS. Der `dos_…`-API-Schlüssel ist ein anderes Zugangsmittel.

Nutzen Sie den vorhandenen Workspace als Bucket. Durch das Anlegen eines Buckets kann eine Backup-App keinen dosya-Workspace erstellen. Ihre Workspace-Rolle muss S3-Zugriff und die für den Auftrag nötigen Dateiaktionen erlauben.

## Synology: Hyper Backup

Installieren Sie Hyper Backup aus dem **Package Center** unter DSM 7. Wählen Sie in Hyper Backup **+ → Data backup task**, dann **S3 Storage** und **Next → Create backup task**.

| Feld | Wert |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | Ihr erzeugtes S3-Schlüsselpaar |
| Bucket name | Wählen Sie die Workspace-ID aus der Liste |
| Directory | Ein eigener Ordner, etwa `HyperBackup` |

1. Wählen Sie die freigegebenen Ordner und gegebenenfalls unterstützte App-Einstellungen für die Sicherung.
2. Legen Sie unter **Backup Settings** Zeitplan und Integritätsprüfung fest. Wenn Sie **Enable client-side encryption** aktivieren, bewahren Sie das Passwort und die heruntergeladene Schlüsseldatei außerhalb des NAS auf. Entscheiden Sie vor dem Erstellen über Verschlüsselung und Komprimierung, weil diese Einstellungen später nicht geändert werden können.
3. Aktivieren Sie unter **Rotation Settings** die Rotation und wählen Sie eine Aufbewahrungsregel wie **Smart Recycle**. Legen Sie eine Versionszahl fest, die zu Ihrem Speicherplatz passt.
4. Antworten Sie auf die Frage nach einer sofortigen Sicherung mit **No**. Ändern Sie in den Auftragseinstellungen **Multipart Upload Part Size** auf **64 MB**, bevor Sie **Back up now** wählen. Die voreingestellten Teile mit 512 MB sind für diese Verbindung zu groß.

Öffnen Sie nach der ersten Sicherung **Backup Explorer** über die Lupe des Auftrags. Wählen Sie eine Version und stellen Sie einige Dateien mit **Copy to** oder **Download** wieder her. Für ganze Ordner nutzen Sie **Restore → Data** und wählen beim ersten Test ein getrenntes Ziel.

Auf einem Ersatz-NAS wählen Sie **Restore → Data → Restore from existing repositories**, geben dieselben S3-Daten ein und wählen den Sicherungsordner. Bei aktivierter Verschlüsselung benötigen Sie Passwort oder Schlüsseldatei.

## QNAP: Hybrid Backup Sync 3

Installieren Sie HBS 3 aus dem **App Center**. Öffnen Sie **Storage Spaces → Create → Amazon S3 & S3 Compatible**.

| Feld | Wert |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | Ihr erzeugtes S3-Schlüsselpaar |
| Use SSL connection | Ein |
| Validate SSL certificate | Ein |
| Use a proxy server | Aus, sofern Ihr Netzwerk keinen Proxy benötigt |

1. Wählen Sie **Create** und öffnen Sie **Backup & Restore → Create → New backup job**.
2. Wählen Sie Quellordner, den Speicherplatz **dosya**, die Workspace-ID als Bucket und einen eigenen Ordner wie `HBS3`.
3. Stellen Sie **Scheduler** und **Version Management** ein. Aktivieren Sie die Versionsverwaltung und wählen Sie, wie viele Versionen erhalten bleiben sollen.
4. Aktivieren Sie unter **Methods** die Optionen **Use QuDedup** und **Use data compression**. Unter **Policies** können Sie **Use client-side encryption** aktivieren. Bewahren Sie das Passwort außerhalb des NAS auf. Es kann später nicht geändert werden.
5. Wählen Sie **Back up now**. Öffnen Sie nach Abschluss den Auftrag unter **Backup & Restore** und wählen Sie **Restore**. Nutzen Sie **Selected location** für eine Wiederherstellung in einen getrennten Ordner.

Lassen Sie QuDedup aktiv, wenn Sie diese Cloud-Sicherung nach dem Ersatz des NAS erneut verknüpfen möchten. Fügen Sie auf dem neuen NAS denselben Speicherplatz hinzu. Nutzen Sie **Create → Restore job** zur Wiederherstellung oder **Create → Relink backup job**, um den bestehenden Auftrag fortzuführen. HBS 3 bietet kein SFTP-Ziel.

## ASUSTOR: Cloud Backup Center

Installieren oder aktualisieren Sie Cloud Backup Center aus **App Central**. Für eigene S3-Server benötigen Sie mindestens Version 1.0.3 unter ADM 4 oder Version 1.0.4 unter ADM 5. Öffnen Sie **Start** oder **+**, wählen Sie **Amazon S3** und dann **Next**.

| Feld | Wert |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | Ihr erzeugtes S3-Schlüsselpaar |
| Transfer mode | **Upload** |
| Enable SSL/TLS | Ein |

1. Wählen Sie die NAS-Quellordner und die Workspace-ID aus der Bucket-Liste. Legen Sie einen eigenen Zielordner fest.
2. Bei **1-on-1 Folder Synchronization** spiegeln spätere Läufe Änderungen und Löschungen. Wird eine Quelldatei gelöscht, kann also auch ihre dosya-Kopie entfernt werden.
3. Wählen Sie **Scheduled backup** und legen Sie die Uhrzeit fest. Aktivieren Sie unter den erweiterten Einstellungen **Enable multipart uploads**, setzen Sie **Maximum simultaneous transfer** auf höchstens 4, benennen Sie den Auftrag und wählen Sie **Finish**.
4. Führen Sie **Back up now** aus. Zum Test einer Wiederherstellung erstellen Sie einen getrennten Auftrag mit derselben Verbindung und **Transfer mode → Download**. Laden Sie den Sicherungsordner in einen leeren NAS-Ordner.

Wenn Sie stattdessen **SFTP** nutzen, tragen Sie unter **Host** `sftp.dosya.dev`, unter **Port** `2222`, unter **Username** Ihre Konto-E-Mail-Adresse und unter **Passwort** einen für SFTP berechtigten `dos_…`-API-Schlüssel ein. Wählen Sie den Workspace nach Namen und dann den Sicherungsordner. S3-Zugangsdaten sind kein SFTP-Passwort.

Der dokumentierte Ablauf von Cloud Backup Center belegt weder clientseitige Verschlüsselung noch eine Aufbewahrung von Sicherungsversionen. Wenn Sie ein verschlüsseltes, versioniertes Sicherungsarchiv brauchen, prüfen Sie [Duplicati](/integrations/duplicati).

## Ergebnis prüfen und Fehler beheben

Prüfen Sie, dass der Auftrag in der NAS-App abgeschlossen wurde. Stellen Sie dann einige Dateien in einem anderen Ordner wieder her und öffnen Sie sie. Dass Sicherungsdateien in dosya sichtbar sind, beweist noch keine erfolgreiche Wiederherstellung. Verwalten Sie das Archiv mit der Backup-App. Benennen oder löschen Sie seine Dateien nicht direkt in dosya.

Bei Anmeldefehlern prüfen Sie Uhrzeit, S3-Schlüsselpaar, Signaturversion, Protokolleinschränkung und Workspace-Zugriff. Scheitern bei Synology große Uploads, kontrollieren Sie die Teilgröße von 64 MB. Lassen Sie S3 Object Lock und Optionen für unveränderlichen Speicher ausgeschaltet, da das dosya-Gateway sie nicht unterstützt.

Gelöschte Sicherungsdaten zählen weiter zum belegten Speicher, solange sie im Papierkorb liegen. Die automatische Entfernung hängt vom Tarif des Workspace-Inhabers ab: sieben Tage bei Kostenlos, 30 Tage bei bezahlten Tarifen. Berücksichtigen Sie das bei der Aufbewahrung von Sicherungen.

## Erwartetes Ergebnis

Die NAS-App meldet einen abgeschlossenen Auftrag. Eine Wiederherstellung in einen getrennten Ordner liefert Dateien, die Sie öffnen können. Bewahren Sie Verbindungsdaten und gegebenenfalls Material zur Entschlüsselung für spätere Wiederherstellungen auf.

## Weitere Anleitungen

- [S3-kompatiblen Client verbinden](/integrations/s3-connect)
- [API-Schlüssel verwalten](/developers/api-key)
- [Aufbewahrung im Papierkorb verstehen](/files/trash-retention)
