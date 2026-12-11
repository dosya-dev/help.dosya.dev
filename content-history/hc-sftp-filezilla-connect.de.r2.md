---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "de",
  "revision": 2,
  "title": "FileZilla über SFTP mit dosya verbinden",
  "summary": "Richten Sie FileZilla für dosya SFTP auf Port 2222 ein. Nutzen Sie den API-Schlüssel als Passwort, prüfen Sie den SSH-Hostschlüssel und öffnen Sie den erlaubten Workspace sicher.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts und apps/ftp-server/src/access.ts geprüft. FileZilla wurde nicht getestet. Der Produktions-Hostschlüssel-Fingerabdruck (sftp.dosya.dev Port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) wurde am 2026-12-11 per ssh-keyscan am Produktions-Gateway geprüft und stimmt mit der Schlüsseldatei auf dem Gateway überein.",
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
  "sourceRevision": 6,
  "sourceHash": "2ee03dfa329f73a4c779aee6367c3230f3a93482685080744a2ccf552c10a9f2"
}
---
FileZilla muss **SFTP - SSH File Transfer Protocol** statt FTP oder FTPS nutzen. dosya lauscht unter `sftp.dosya.dev:2222`. Der Benutzername ist die genaue Konto-E-Mail des API-Schlüsselinhabers. Das Passwortfeld erhält den vollständigen API-Schlüssel `dos_…`. Anmeldung mit einem öffentlichen SSH-Schlüssel und interaktive Shell sind nicht verfügbar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Vier Schritte: FileZilla-Verbindung mit Port 2222 erstellen, SSH-Hostschlüssel prüfen, erlaubten Workspace öffnen und harmlose Testdatei übertragen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: FileZilla-Verbindung mit Port 2222 erstellen, SSH-Hostschlüssel prüfen, erlaubten Workspace öffnen und harmlose Testdatei übertragen. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Erstellen Sie eigene Zugangsdaten unter **Profil → API-Schlüssel → API-Schlüssel erstellen**. Wählen Sie **Nur lesbar** für Listen und Downloads oder **Vollzugriff** für Uploads, Umbenennen, Verschieben oder Löschen. Erlauben Sie unter Protokollen **SFTP**. Workspace-Bindung wird unterstützt. Ordneranker und IP-Beschränkungen machen den API-Schlüssel für dieses Gateway unbrauchbar.

## Schritte

1. Öffnen Sie in FileZilla **File → Site Manager**, wählen Sie **New site** und setzen Sie **Protocol** auf **SFTP - SSH File Transfer Protocol**.
2. Setzen Sie **Host** auf `sftp.dosya.dev`, **Port** auf `2222`. Nutzen Sie Passwortanmeldung und die genaue Inhaber-E-Mail unter **User**. Halten Sie den API-Schlüssel aus Verbindungsname und Kommentaren heraus.
3. Prüfen Sie beim Verbinden die SSH-Hostschlüssel-Abfrage vor dem Passwortversand. Sie sollte `sftp.dosya.dev` auf Port `2222`, den Schlüsseltyp ED25519 und den SHA256-Fingerabdruck `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` anzeigen. Wir veröffentlichen diesen Wert im Hilfecenter und in unserem Sicherheits-Whitepaper, unabhängig von der SSH-Verbindung selbst.
4. Vergleichen Sie den Fingerabdruck Zeichen für Zeichen. Akzeptieren und speichern Sie den Hostschlüssel nur bei Übereinstimmung. Geben Sie dann den vollständigen API-Schlüssel als Passwort ein. Weicht der Fingerabdruck ab, brechen Sie ab und senden Sie den API-Schlüssel nicht. Schreiben Sie eine E-Mail an security@dosya.dev mit dem angezeigten Fingerabdruck, der Uhrzeit und dem verwendeten Netzwerk.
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
