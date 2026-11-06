---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "de",
  "revision": 1,
  "title": "SFTP mit einem beschränkten API-Schlüssel verbinden",
  "summary": "Erstellen Sie einen API-Schlüssel nur für SFTP. Verbinden Sie sich mit Ihrer Konto-E-Mail über Port 2222 und beachten Sie Beschränkungen, die eine SFTP-Authentifizierung verhindern.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/sftp.ts quellengeprüft. Keine Produktions-SFTP-Anmeldung versucht. Die begrenzte Quellkorrektur wurde am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts geprüft. SFTP-Cache-TTLs von der separaten API-Autorisierungsausbreitung getrennt, einstellbare Listenverzögerung und Versionsersatz gegebenenfalls präzisiert. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "Beschränkter SFTP-API-Schlüssel",
    "API-Schlüssel nur für SFTP",
    "sftp.dosya.dev Port 2222",
    "Sichere Cloud-Speicher-Übertragung"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
dosya SFTP nutzt Passwortauthentifizierung mit einem API-Schlüssel, nicht mit einem privaten SSH-Schlüssel. Als Benutzernamen verwenden Sie Ihre Konto-E-Mail. Geben Sie den vollständigen API-Schlüssel `dos_…` am Passwortprompt ein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Zugangsdaten nur für SFTP: Protokoll beschränken, bei Bedarf an einen Workspace binden, sich mit E-Mail auf Port 2222 anmelden und erlaubte Workspaces auflisten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beschränken Sie den API-Schlüssel auf SFTP. Lassen Sie unvereinbare Ordner- und IP-Beschränkungen weg und prüfen Sie die Dateiliste im gewünschten Workspace. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Kompatible Beschränkungen einrichten

Erstellen Sie unter **Profil → API-Schlüssel** eigene Zugangsdaten und öffnen Sie **Einschränkungen und Gültigkeit**:

1. Wählen Sie unter **Worauf darf er zugreifen? → Protokolle** **Nur ausgewählte** und nur **SFTP**. Laut Formular lehnt jedes ungewählte Protokoll den API-Schlüssel ab.
2. Binden Sie bei Bedarf unter **Workspace** einen Workspace. SFTP unterstützt das und verhindert Zugriff auf andere Workspaces.
3. Wählen Sie keinen **Ordner**-Anker. Ordneranker funktionieren nur mit WebDAV und S3. SFTP lehnt sie bewusst ab.
4. Lassen Sie **Erlaubte IP-Bereiche** leer. Die Warnung lautet **SFTP funktioniert mit diesem Schlüssel nicht mehr**. Der SFTP-Server verbindet sich in Ihrem Auftrag mit der API und kann Ihre Clientadresse nicht übermitteln.
5. **Aktive Zeiten:** Ein optionales Wochenzeitfenster gilt für die Zugangsdaten. Anmeldung oder Aktionen außerhalb werden abgelehnt.
6. Nutzen Sie **Nur lesbar** für Listen und Downloads. Wählen Sie **Vollzugriff** nur für nötige Uploads, Ordnererstellung, Umbenennen, Verschieben oder Löschen. Die Workspace-Rolle kann diese Aktionen weiterhin verweigern.

Ihre Rolle braucht in jedem sichtbaren Workspace `access_sftp`. Bei Verweigerung zeigt die Integrationsseite **SFTP ist für Ihre Rolle nicht verfügbar.** Inhaber oder Admin müssen die Rolle ändern. Ein anderer API-Schlüssel umgeht diese Berechtigung nicht.

## Schritte

1. Starten Sie im Terminal die dokumentierte Verbindung mit `sftp`:

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Geben Sie den API-Schlüssel `dos_…` am Passwortprompt ein, nicht auf der Befehlszeile. Shellverlauf und Prozessausgaben können das Geheimnis offenlegen.
3. Nutzen Sie am Prompt `sftp>` `ls` für durch Zugangsdaten und Mitgliedschaften erlaubte Workspace-Stämme.
4. Öffnen Sie den gebundenen oder gewünschten Workspace. Listen Sie einen bekannten Pfad auf und laden Sie eine harmlose Testdatei mit `get` herunter.
5. Bei Vollzugriff und nötigem Schreiben laden Sie eine kleine entbehrliche Datei mit `put` hoch. Prüfen Sie dosya-**Dateien** und entfernen Sie den Test über einen genehmigten Weg.

Für eine gespeicherte OpenSSH-Verbindung nutzen Sie:

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Führen Sie dann `sftp dosya` aus und geben Sie den API-Schlüssel interaktiv ein.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Integrationsübersicht mit Host sftp.dosya.dev, Port 2222, E-Mail-Benutzername und API-Schlüssel-Passwort." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Übernehmen Sie die SFTP-Werte genau: Host `sftp.dosya.dev`, Port `2222`, Inhaber-E-Mail als Benutzername und vollständiger API-Schlüssel als Passwort. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehlerbehebung

- Eine sofortige Passwortablehnung kann auf einen ungültigen oder widerrufenen API-Schlüssel, eine andere Inhaber-E-Mail, ausgeschlossenes SFTP, einen Ordneranker, eine IP-Beschränkung oder ein inaktives Zeitfenster hindeuten.
- Fünf falsche Zugangsdatenversuche einer Adresse innerhalb von **1 Minute** sperren diese vorübergehend für **15 Minuten**. Korrigieren Sie die Angaben, statt weiterzuraten.
- Wird der Workspace nach der Anmeldung verweigert, liegt er außerhalb der Bindung oder der Ordnerbeschränkung des Mitglieds oder es fehlt die SFTP-Rollenberechtigung.
- Lesezugriff erlaubt Anmeldung und Downloads, aber keine Schreibvorgänge. **Vollzugriff** umgeht weder Workspace-Berechtigungen für Upload und Löschen noch Inhaltssperren.
- dosya bietet nur das SFTP-Subsystem. Shell und Remote-Ausführung werden abgelehnt. `ssh host command` ist kein unterstützter Verbindungstest.
- SFTP speichert erfolgreiche Anmeldungen bis zu **60 Sekunden** zwischen. Die API-Autorisierung verwendet eigene Caches. Das ist keine Gesamtgrenze für den Widerruf. Prüfen Sie nach wirksamer Invalidierung per neuer Verbindung und harmloser Aktion, ob die Anfrage abgelehnt wird. Auch bei bestehenden Aktionen wird der Workspace-Zugriff an kritischen Stellen erneut geprüft.

Der Widerruf oder das Gültigkeitsende dieses API-Schlüssels sperrt zukünftigen Zugriff, löscht aber keine übertragenen Dateien. Eine Löschung in einer erlaubten Sitzung mit Vollzugriff ändert tatsächliche Cloud-Inhalte. Eine Wiederherstellung richtet sich, sofern möglich, nach den geltenden dosya-Aufbewahrungsregeln.

## Erwartetes Ergebnis

Der Client authentifiziert sich bei `sftp.dosya.dev:2222`. Er listet nur Workspaces auf, die durch die Workspace-Bindung und den aktuellen Mitgliedszugriff erlaubt sind. Er erlaubt nur Aktionen innerhalb des API-Zugriffsumfangs und der Workspace-Rolle.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [Protokollzugriff beschränken](/developers/api-key-protocols)
