---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "de",
  "revision": 1,
  "title": "SFTP-Zugriff bei Ordnerbeschränkung prüfen",
  "summary": "Prüfen Sie SFTP-Pfadbeschränkungen. Unterscheiden Sie Workspace-Bindung und nicht unterstützte Ordneranker. Stellen Sie den Zugriff ohne erneute Ausweitung wieder her.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts und apps/ftp-server/src/vfs.ts geprüft. Es wurde keine Produktionsbeschränkung geändert.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP Ordnerbeschränkung prüfen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
SFTP unterstützt keine dosya-Zugangsdaten mit Ordneranker. Solche API-Schlüssel werden bei Authentifizierung bewusst abgelehnt, weil dieses Gateway die Ordnergrenze nicht durchsetzen kann. Workspace-Bindung, aktuelle Mitgliedschaft, `access_sftp` der Rolle und normale Dateiberechtigungen werden unterstützt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Vier Schritte: API-Schlüssel-Beschränkungen prüfen, unvereinbaren Ordneranker erkennen, Workspace-gebundenen SFTP-API-Schlüssel erstellen und gewünschten Pfad testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: API-Schlüssel-Beschränkungen prüfen, unvereinbaren Ordneranker erkennen, Workspace-gebundenen SFTP-API-Schlüssel erstellen und gewünschten Pfad testen. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Entfernen Sie nicht alle Beschränkungen, nur damit eine Anmeldung gelingt. Das würde mehr Workspaces als nötig freigeben. Ersetzen Sie nur den unvereinbaren Teil. Halten Sie SFTP-Protokollauswahl, Gültigkeit, aktive Zeiten, Zugriffsumfang und Workspace-Zugriff möglichst eng.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel**. Finden Sie die Clientzugangsdaten und klappen Sie die Konfiguration auf. Notieren Sie **Berechtigung**, **Protokolle**, **Bereich**, Gültigkeit, aktive Zeiten und sichtbares API-Präfix, ohne das Geheimnis offenzulegen.
2. Nennt **Bereich** einen Ordner, versuchen Sie diesen API-Schlüssel nicht weiter über SFTP. Das Formular nennt WebDAV oder S3 für Ordneranker. SFTP lehnt ab, statt den Anker still zu ignorieren.
3. Erstellen Sie einen Ersatz für denselben Client. Erlauben Sie **SFTP**, binden Sie den nötigen **Workspace**. Lassen Sie **Ordner** ungesetzt und **Erlaubte IP-Bereiche** leer. Das Gateway kann die ursprüngliche Clientadresse nicht weitergeben.
4. Wählen Sie **Nur lesbar** für Listen/Downloads oder **Vollzugriff** fürs Schreiben. Sichern Sie das einmalige Geheimnis. Die Workspace-Rolle muss SFTP und die gewünschte Dateiaktion erlauben.
5. Ersetzen Sie das Clientpasswort. Behalten Sie `sftp.dosya.dev`, Port `2222` und genaue Konto-E-Mail. Verbinden Sie unter `/`. Dort stehen erlaubte Workspace-Stämme, kein Ordneranker.
6. Öffnen Sie den gebundenen Workspace und listen Sie den Zielordner auf. Testen Sie einen bekannten Lesezugriff oder entbehrlichen nicht leeren Schreibzugriff. Widerrufen Sie nach Erfolg den alten unvereinbaren API-Schlüssel, damit er auch über WebDAV/S3 nicht weiter nutzbar ist.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Get API Key und Verbindung auf Port 2222 nach Austausch unvereinbarer Zugangsdaten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Get API Key und Verbindung auf Port 2222 nach Austausch unvereinbarer Zugangsdaten. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Permission denied** an einem Workspace-Pfad bedeutet fehlenden Rollen- oder API-Zugriff. **No such file or directory** bedeutet, dass ein Pfadteil nicht sichtbar ist. Bei Workspace-Namen und Kurznamen ist die Groß-/Kleinschreibung relevant. Verschobene oder umbenannte Ordner können alte Client-Lesezeichen trotz richtigem API-Schlüssel ungültig machen.

Der Ersatz beschränkt den Zugriff auf den gewählten Workspace, nicht auf einen Unterordner. Brauchen Sie eine harte Ordnergrenze, nutzen Sie WebDAV mit Ordneranker. Behaupten Sie diese Unterstützung nicht für SFTP.

## Erwartetes Ergebnis

Der Ersatz-API-Schlüssel authentifiziert über SFTP. `/` zeigt nur erlaubte Workspaces. Der gewünschte Pfad darin funktioniert. Die SFTP-Zugangsdaten enthalten weder nicht unterstützte Ordneranker noch IP-Freigabelisten.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
