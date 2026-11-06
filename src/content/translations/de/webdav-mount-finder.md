---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "de",
  "revision": 1,
  "title": "dosya-WebDAV im macOS-Finder einbinden",
  "summary": "Binden Sie den aktiven Workspace in macOS-Finder mit WebDAV-URL, E-Mail-Anmeldenamen und beschränktem API-Schlüssel ein. Prüfen Sie Verbindungsfehler.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts und WebDAV-Methodenhandlern quellengeprüft. Weder Finder-Mount noch Produktionszugangsdaten erprobt.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV im Finder einbinden",
    "Cloud-Speicher in macOS einbinden",
    "dosya-WebDAV-URL",
    "Beschränkter WebDAV-API-Schlüssel"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Finder kann einen dosya-Workspace als Netzwerkvolume einbinden. Nutzen Sie den unter **Integrationen → WebDAV** gezeigten Endpunkt für diesen Workspace, samt ID, kodiertem Anzeigenamen und abschließendem Schrägstrich. Die ID wählt den Workspace. Der letzte Name benennt nur das Volume. Eine Umbenennung des Workspace macht einen bestehenden Mount daher nicht ungültig.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="Finder-WebDAV-Schritte mit dosya-Workspace-Endpunkt, Konto-E-Mail als Anmeldenamen, API-Schlüssel als Passwort und gemountetem Workspace-Volume." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die Workspace-spezifische HTTPS-Adresse und HTTP-Basic-Zugangsdaten. Prüfen Sie danach den gewünschten dosya-Dateibaum im Finder. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Ihre Workspace-Rolle braucht **WebDAV verwenden**. Andernfalls zeigt die Integrationsseite **WebDAV ist für Ihre Rolle nicht verfügbar.** und erklärt die Ablehnung der Zugangsdaten. Bitten Sie Inhaber oder Admin vor der Finder-Diagnose um Rollenänderung.

Erstellen Sie einen eigenen API-Schlüssel unter **Profil → API-Schlüssel**. Wählen Sie unter **Einschränkungen und Gültigkeit → Worauf darf er zugreifen?** **Nur ausgewählte** und aktivieren Sie **WebDAV**. **Nur lesbar** kann auflisten und herunterladen. Nutzen Sie **Vollzugriff** nur für Uploads, Verschieben, Umbenennen oder Löschen im Finder. Sie können den API-Schlüssel an diesen Workspace binden. Ein optionaler Ordneranker macht den Ordner zum Mount-Stamm und verbirgt alles darüber und daneben, auch virtuelle Ansichten `Documents`, `Videos`, `Images`, `Shared` und `Deleted`.

Kopieren und sichern Sie den API-Schlüssel, sobald er angezeigt wird. Finder nutzt die dosya-E-Mail des API-Schlüsselinhabers als Anmeldenamen und den ganzen API-Schlüssel `dos_…` als Passwort.

## Schritte

1. Wechseln Sie in dosya zum gewünschten Workspace und öffnen Sie **Integrationen → WebDAV**.
2. Kopieren Sie die Adresse unter **Endpunkt und Zugangsdaten** in der Form `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`, samt abschließendem Schrägstrich.
3. Wählen Sie im Finder **Gehe zu → Mit Server verbinden…** oder drücken Sie <kbd>Command</kbd>+<kbd>K</kbd>.
4. Fügen Sie die kopierte HTTPS-Adresse ein und wählen Sie **Verbinden**.
5. Wählen Sie auf Nachfrage die Anmeldung mit registriertem Konto. Geben Sie die Konto-E-Mail des API-Schlüsselinhabers unter **Name** und den API-Schlüssel `dos_…` unter **Passwort** ein.
6. Verbinden Sie und öffnen Sie das neue Finder-Volume. Prüfen Sie einen bekannten Ordner und laden Sie eine kleine Testdatei herunter. Erstellen Sie mit schreibberechtigtem API-Schlüssel einen entbehrlichen Ordner und entfernen Sie ihn nach Prüfung.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Integrationsseite mit Workspace-Endpunkt und sichtbarer macOS-Finder-Verbindungsanleitung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Integrationsseite liefert den genauen Endpunkt für den aktiven Workspace und nennt E-Mail plus API-Schlüssel zur Authentifizierung. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehlerbehebung

- Wiederholte Passwortabfragen bedeuten meist abgelehnte Basic-Zugangsdaten. Prüfen Sie Inhaber-E-Mail, Passwortpräfix `dos_`, aktiven API-Schlüssel und WebDAV-Protokollauswahl. Fehlerhafte oder ungültige Paare ergeben `Unauthorized`.
- **This API key is pinned to a different workspace** bedeutet verschiedene Workspaces in Adresse und API-Schlüssel. Wechseln Sie zum gebundenen Workspace und kopieren Sie erneut.
- **This role is not permitted to use WebDAV** ist eine Rollenberechtigung. Finder-Einstellungen gewähren keinen Zugriff.
- **This API key's anchor folder is no longer available** bedeutet gelöschten oder entfernten Ankerordner. Stellen Sie ihn wieder her oder erstellen Sie Ersatz mit aktivem Anker.
- Ein ordnergebundener API-Schlüssel lehnt REST und SFTP bewusst ab, bleibt aber für WebDAV und S3 gültig. Zeigt Finder den Workspace-Stamm statt des Ordners, stoppen Sie und prüfen Sie **Workspace** und **Ordner**.
- **Nur lesbar** lehnt Schreiben ab. Finder kann das Volume normal zeigen, obwohl Erstellen, Umbenennen oder Löschen scheitert. Erweitern Sie den Umfang nicht nur für einen Lesetest.

Wenn Sie das Finder-Volume trennen, ändern sich keine Cloud-Daten. Das Löschen über einen Mount mit Vollzugriff verändert Inhalte in dosya und unterliegt den Löschberechtigungen von Mitgliedern und den Sperrregeln.

## Erwartetes Ergebnis

Finder zeigt ein Volume mit dem letzten Endpunktlabel als Namen und nur den erlaubten Workspace oder gebundenen Teilbaum. Der kleine Lesetest gelingt. Ob Schreibaktionen gelingen, richtet sich nach dem Umfang des API-Schlüssels und den Dateiberechtigungen der Rolle.

## Weitere Anleitungen

- [WebDAV verbinden](/integrations/webdav)
- [Cyberduck nutzen](/integrations/webdav-cyberduck)
