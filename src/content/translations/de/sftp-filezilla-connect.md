---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "de",
  "revision": 1,
  "title": "FileZilla über SFTP mit dosya verbinden",
  "summary": "Richten Sie FileZilla für dosya SFTP auf Port 2222 ein. Nutzen Sie den API-Schlüssel als Passwort, prüfen Sie den SSH-Hostschlüssel und öffnen Sie den erlaubten Workspace sicher.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts und apps/ftp-server/src/access.ts geprüft. FileZilla und der Produktions-Fingerabdruck wurden nicht getestet.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "FileZilla SFTP verbinden",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "ddcf42bcf1892c577369542b0af4f4a87b6189c862df906aad38b2a35182a1ef"
}
---
FileZilla muss **SFTP - SSH File Transfer Protocol** statt FTP oder FTPS nutzen. dosya lauscht unter `sftp.dosya.dev:2222`. Der Benutzername ist die genaue Konto-E-Mail des API-Schlüsselinhabers. Das Passwortfeld erhält den vollständigen API-Schlüssel `dos_…`. Anmeldung mit einem öffentlichen SSH-Schlüssel und interaktive Shell sind nicht verfügbar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Vier Schritte: FileZilla-Verbindung mit Port 2222 erstellen, SSH-Hostschlüssel prüfen, erlaubten Workspace öffnen und harmlose Testdatei übertragen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: FileZilla-Verbindung mit Port 2222 erstellen, SSH-Hostschlüssel prüfen, erlaubten Workspace öffnen und harmlose Testdatei übertragen. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Erstellen Sie eigene Zugangsdaten unter **Profil → API-Schlüssel → API-Schlüssel erstellen**. Wählen Sie **Nur lesbar** für Listen und Downloads oder **Vollzugriff** für Uploads, Umbenennen, Verschieben oder Löschen. Erlauben Sie unter Protokollen **SFTP**. Workspace-Bindung wird unterstützt. Ordneranker und IP-Beschränkungen machen den API-Schlüssel für dieses Gateway unbrauchbar.

## Schritte

1. Öffnen Sie in FileZilla **File → Site Manager**, wählen Sie **New site** und setzen Sie **Protocol** auf **SFTP - SSH File Transfer Protocol**.
2. Setzen Sie **Host** auf `sftp.dosya.dev`, **Port** auf `2222`. Nutzen Sie Passwortanmeldung und die genaue Inhaber-E-Mail unter **User**. Halten Sie den API-Schlüssel aus Verbindungsname und Kommentaren heraus.
3. Prüfen Sie beim Verbinden die SSH-Hostschlüssel-Abfrage vor dem Passwortversand. Vergleichen Sie Hostname, Port, Schlüsseltyp und Hostschlüssel-Fingerabdruck mit einem Wert aus einem vertrauenswürdigen dosya-Support- oder Admin-Kanal.
4. Akzeptieren und speichern Sie erst nach erfolgreichem unabhängigen Vergleich. Geben Sie dann den vollständigen API-Schlüssel als Passwort ein. Dieses Repository veröffentlicht keinen zertifizierten Produktions-Fingerabdruck.
5. Öffnen Sie im entfernten Bereich einen unter `/` sichtbaren Workspace. Listen Sie einen bekannten Ordner auf. Ohne `access_sftp` wird der Workspace trotz erfolgreicher Anmeldung ausgeblendet oder verweigert.
6. Laden Sie eine bekannte harmlose Datei herunter oder bei erlaubtem API-Schlüssel und erlaubter Rolle eine eindeutig benannte nicht leere Testdatei hoch. Prüfen Sie Name und Bytezahl in dosya-**Dateien**, bevor Sie die Verbindung für regelmäßige Nutzung speichern.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Seite mit FileZilla als unterstütztem Client und dem Verbindungsbefehl für Port 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Seite mit FileZilla als unterstütztem Client und dem Verbindungsbefehl für Port 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Prüfen Sie bei Authentifizierungsfehlern SFTP statt FTP, genaue E-Mail-Schreibweise und vollständigen API-Schlüssel. Prüfen Sie dann Gültigkeit, aktive Zeiten, Protokolle, Workspace-Bindung und unvereinbare Ordner-/IP-Bedingungen. Fünf abgelehnte Zugangsdatenversuche einer Adresse in einer Minute sperren sie für 15 Minuten. Korrigieren Sie das Profil vor erneutem Versuch.

Erfolgreiche Listen mit verweigertem Schreiben deuten meist auf **Nur lesbar**, fehlende Upload-Rollenberechtigung, Inhaltssperre oder Richtlinien-/Kontingentablehnung hin. SFTP speichert den Upload bei Datei-CLOSE. Lassen Sie FileZilla bis zum abschließenden Warteschlangenergebnis offen.

## Erwartetes Ergebnis

FileZilla authentifiziert mit dem eigenen API-Schlüssel. Der entfernte Bereich zeigt nur Workspaces mit aktueller Mitgliedschaft und SFTP-Rollenzugriff. Die Testübertragung endet mit passenden Bytes.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP mit beschränktem API-Schlüssel verbinden](/integrations/sftp-restricted-key)
