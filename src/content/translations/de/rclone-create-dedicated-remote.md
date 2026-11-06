---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "de",
  "revision": 1,
  "title": "Einen eigenen rclone-Remote einrichten",
  "summary": "Erstellen Sie einen rclone-WebDAV-Remote mit passendem Protokoll- und Workspace-Limit. Prüfen Sie seinen Stamm, ohne das gespeicherte Geheimnis offenzulegen.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts im Quellcode geprüft. Produktionsverhalten für „Einen eigenen rclone-Remote einrichten“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "Eigenen rclone-Remote erstellen",
    "rclone-Automation im Detail",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Richten Sie für jeden unbeaufsichtigten Auftrag und jede Vertrauensgrenze einen eigenen WebDAV-Remote ein. Ein eindeutiger Name und ein auf Protokoll und Workspace begrenzter API-Schlüssel machen das Ziel prüfbar, ohne weitreichende Zugangsdaten gemeinsam zu nutzen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Vier Schritte: eigenen API-Schlüssel erstellen, WebDAV-URL kopieren, other mit E-Mail-Adresse und verdecktem Passwort einrichten und den Remote-Stamm auflisten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: eigenen API-Schlüssel erstellen, WebDAV-URL kopieren, other mit E-Mail-Adresse und verdecktem Passwort einrichten und den Remote-Stamm auflisten. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Erstellen Sie in dosya unter **Profil → API-Schlüssel** einen nach Gerät und Auftrag benannten API-Schlüssel. Wählen Sie **Nur lesbar** zum Abrufen oder **Vollzugriff** für Uploads, Verschieben und Löschen.
2. Erlauben Sie unter **Einschränkungen und Gültigkeit** **WebDAV**. Binden Sie den gewünschten Workspace und setzen Sie bei geplanter Rotation ein Gültigkeitsende. Speichern Sie den vollständigen API-Schlüssel einmal.
3. Öffnen Sie im Workspace **Integrationen → WebDAV**. Kopieren Sie die vollständige HTTPS-Einbindeadresse mit Pfad, kodierten Zeichen und abschließendem Schrägstrich.
4. Führen Sie `rclone config` aus. Wählen Sie **New remote** und einen eindeutigen Namen wie `dosya-archive`. Wählen Sie `webdav`, Vendor `other`, kopierte URL und E-Mail des Schlüsselinhabers. Geben Sie den API-Schlüssel im verdeckten Passwortdialog ein.
5. Lassen Sie **Bearer token** leer. Lehnen Sie erweiterte Änderungen für den ersten Test ab. Speichern Sie den Remote und führen Sie `rclone config redacted dosya-archive` vor Weitergabe einer Diagnose aus.
6. Führen Sie `rclone lsf dosya-archive:` aus. Ein normaler Stamm listet **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Ein ordnergebundener API-Schlüssel zeigt den erlaubten Ordner direkt.

Die Passwortverschleierung in rclone lässt sich umkehren und ist keine Verschlüsselung. Beschränken Sie den Zugriff auf die Konfigurationsdatei auf das Auftragskonto. Kopieren Sie rohe API-Schlüssel nie in Protokolle oder Befehlsargumente.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referenz zu „Einen eigenen rclone-Remote einrichten“: dosya-Übersichtsseite zu rclone." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Einen eigenen rclone-Remote einrichten“: dosya-Übersichtsseite zu rclone. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der benannte Remote zeigt nur den gewünschten dosya-Zugriffsbereich und verwendet die E-Mail-Adresse des Schlüsselinhabers. Er überschreitet weder den Schlüsselumfang noch die Protokollauswahl, Workspace-/Ordnerbindung oder Mitgliedsberechtigungen.

`401 Unauthorized` verweist auf E-Mail-/Schlüsselpaar, Gültigkeitsende oder Widerruf. **This API key is not permitted to use WebDAV** und **This role is not permitted to use WebDAV** kennzeichnen getrennte Prüfungen. Ein fehlendes **All** kann bei einem ordnergebundenen Remote richtig sein.

## Weitere Anleitungen

- [rclone mit dosya nutzen](/integrations/rclone)
- [Einen rclone-Synchronisierungsprobelauf ausführen](/integrations/rclone-sync-dry-run)
