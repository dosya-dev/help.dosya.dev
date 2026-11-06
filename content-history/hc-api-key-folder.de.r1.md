---
{
  "articleId": "hc-api-key-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel auf einen Workspace-Ordner beschränken",
  "summary": "Binden Sie WebDAV- oder S3-Zugangsdaten an einen Ordner. Prüfen Sie den eingebundenen Teilbaum und was passiert, wenn Sie den Anker in den Papierkorb verschieben oder endgültig löschen.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts, apps/web/src/components/api-keys/api-keys-section.tsx quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "API-Schlüssel mit Ordnerbindung",
    "Workspace-API-Schlüssel",
    "Ordneranker",
    "eingeschränkte Zugangsdaten",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
Ein Ordneranker macht den gewählten Teilbaum zum sichtbaren Stamm der Zugangsdaten. Diese Begrenzung gilt für WebDAV- und S3-Zugänge, nicht für REST oder SFTP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Vier Schritte: Ordneranker wählen, WebDAV oder einmalige S3-Zugangsdaten vorbereiten, Protokollberechtigung der Rolle prüfen und einen Nachbarpfad ablehnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Ordneranker wählen, WebDAV oder einmalige S3-Zugangsdaten vorbereiten, Protokollberechtigung der Rolle prüfen und einen Nachbarpfad ablehnen. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterstützte Kombination

Öffnen Sie **Profil → API-Schlüssel**, **API-Schlüssel erstellen** und **Einschränkungen und Gültigkeit**. Wählen Sie unter **Worauf darf er zugreifen?** einen Workspace und **Ordner auswählen…**. Die Auswahl heißt **Schlüssel auf einen Ordner beschränken**; bestätigt wird mit **Ordner auswählen**.

Wählen Sie unter Protokolle **WebDAV** oder **S3-Gateway**. Die Workspace-Rolle braucht `access_webdav` für WebDAV oder `access_s3` für S3. Normales REST antwortet mit JSON `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`. Ein SFTP-Client meldet einen Anmelde- oder Anfragefehler des Zugangs.

## Schritte

1. Erstellen Sie einen entbehrlichen Workspace-Baum mit einer Datei im geplanten Anker und einer in einem Nachbarordner.
2. Wählen Sie im Dialog die nötige Aktionsberechtigung. Binden Sie den Workspace, wählen Sie über **Ordner auswählen…** den Anker und erlauben Sie WebDAV oder S3.
3. Erstellen Sie für WebDAV das Geheimnis `dos_…`. Für S3 wählen Sie in der gespeicherten Zeile unter **S3-Zugangsdaten** den Wert **Aktivieren**. Kopieren Sie einmalig **Zugriffsschlüssel-ID**, **Geheimer Zugriffsschlüssel**, **Endpunkt** und **Region**.
4. Prüfen Sie die passende Protokollberechtigung der Mitgliedsrolle. Binden Sie WebDAV ein oder adressieren Sie den S3-Workspace. Sein Stamm muss im gewählten Ordner beginnen.
5. Lesen oder schreiben Sie entsprechend der Berechtigung das erlaubte Testelement im Teilbaum.
6. Fordern Sie den Nachbarpfad an und erwarten Sie Ablehnung. Notieren Sie die geprüfte Grenze und widerrufen Sie die Testzugangsdaten.

## Lebenszyklus des Ankers

Berechtigung, Protokoll, aktuelle Rolle, Sperren und andere Regeln gelten weiter. WebDAV meldet etwa `This API key is not permitted to use WebDAV` oder `This role is not permitted to use WebDAV`. S3 liefert XML `AccessDenied` mit entsprechender Meldung. Die persönliche Ordnerbeschränkung kann weiter einengen. Unvereinbare Bindungen melden `This API key is anchored outside your permitted folder`.

Liegt der Anker im Papierkorb, antworten WebDAV und S3 mit `This API key's anchor folder is no longer available`. Wiederherstellen kann seine ID wieder nutzbar machen. Endgültiges Leeren des Ankers oder eines übergeordneten Teilbaums löscht jeden dort gebundenen API-Schlüssel und dessen REST-/S3-Cache. Diese Schlüsselentfernung ist endgültig.

Wird ein aktiver Anker verschoben oder umbenannt, bleibt seine Ordner-ID gleich. Clients sehen denselben Teilbaum an der neuen Stelle oder unter dem neuen Namen. Die Zugangsdaten werden nicht neu gebunden.

## Erwartetes Ergebnis

Der Protokollstamm zeigt den gewählten Ordner samt Nachfahren. Nachbardaten bleiben unerreichbar. Papierkorb oder endgültiges Leeren des Ankers verweigert Zugriff, statt ihn auszuweiten.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-API-Schlüsseleinstellungen für Workspace-, Ordner- und Protokollgrenzen." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Verbinden Sie den Ordneranker mit einer passenden Aktionsberechtigung. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [API-Schlüsselberechtigung wählen](/developers/api-key-scopes)
- [Mitglied auf einen Ordner beschränken](/workspaces/folder-access)
