---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "de",
  "revision": 1,
  "title": "Veraltete WebDAV-Zugangsdaten löschen",
  "summary": "Entfernen Sie alte dosya-WebDAV-Anmeldedaten aus Client oder Betriebssystem. Verbinden Sie sich anschließend mit der richtigen E-Mail-Adresse und dem API-Schlüssel neu.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts und apps/web/src/components/api-keys/api-keys-section.tsx quellengeprüft. Betriebssystem-Zugangsdialoge und Produktionsauthentifizierung nicht erprobt. Gezielte Quellprüfung am 2026-10-23: interpretPath in apps/api/src/lib/webdav/views.ts und apps/api/src/lib/webdav/methods/propfind.ts geprüft. Ein gebundener Mount zeigt direkt den erlaubten Ordner, ohne virtuelle Sammlung All. Prüfung eines bekannten Elements für beide Stammtypen präzisiert. Ursprüngliches Prüfdatum des Gesamtartikels beibehalten. Kein Produktions-Mount.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "Veraltete WebDAV-Zugangsdaten löschen",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Ein WebDAV-Client kann trotz einer sichtbaren Änderung am Mount ein altes Passwort senden. dosya nutzt HTTP Basic: Der Anmeldename muss der E-Mail-Adresse des API-Schlüsselinhabers entsprechen; Groß- und Kleinschreibung werden ignoriert. Als Passwort muss ein gültiger, vollständiger API-Schlüssel `dos_…` eingegeben werden. Kontopasswort, maskiertes Präfix, widerrufener API-Schlüssel oder eine andere Inhaber-E-Mail führen zu **401 Unauthorized**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="Vier Schritte: WebDAV trennen, nur alte dosya-Anmeldedaten entfernen, Ersatz-API-Schlüssel prüfen und mit benannter Adresse neu verbinden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: WebDAV trennen, nur alte dosya-Anmeldedaten entfernen, Ersatz-API-Schlüssel prüfen und mit benannter Adresse neu verbinden. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Kopieren Sie vor dem Löschen der Zugangsdaten den aktuellen Endpunkt unter **Integrationen → WebDAV**. Notieren Sie die gewünschte Workspace-ID. Hostweit gespeicherte Zugangsdaten können andere Mounts mit derselben Anmeldung bei `api.dosya.dev` betreffen. Entfernen Sie nur den engsten passenden Eintrag und halten Sie die Daten zum erneuten Verbinden dieser Mounts bereit.

## Schritte

1. Beenden Sie aktive Übertragungen. Schließen Sie Dateien auf dem Mount und trennen oder entfernen Sie das betroffene dosya-Volume. Eine authentifizierte Verbindung kann bis zum Schließen des Mounts offen bleiben.
2. Öffnen Sie den Zugangsdaten-Speicher des Clients. Auf macOS kann dies die **Schlüsselbundverwaltung** sein, unter Windows die **Anmeldeinformationsverwaltung**. Manche WebDAV-Apps speichern Passwörter im eigenen Verbindungsprofil.
3. Suchen Sie nach `api.dosya.dev`, WebDAV-Endpunkt oder gespeicherter Konto-E-Mail. Löschen Sie nur den alten Internet-/Netzwerkeintrag oder leeren Sie das Passwort im betreffenden Clientprofil. Entfernen Sie keine fremden Browser- oder Systemanmeldungen.
4. Prüfen Sie in dosya unter **Profil → API-Schlüssel**, ob der Ersatz-API-Schlüssel aktiv ist, **WebDAV** einschließt, den Workspace erreicht und zur eingegebenen E-Mail-Adresse gehört. Erstellen Sie einen neuen API-Schlüssel, wenn das vollständige alte Geheimnis fehlt.
5. Verbinden Sie sich mit der kopierten benannten URL neu. Nutzen Sie die Inhaber-E-Mail als Anmeldenamen und den vollständigen API-Schlüssel als Passwort. Lehnen Sie Abfragen nach Ihrem normalen dosya-Kontopasswort ab.
6. Öffnen Sie bei einem ungebundenen Mount **All**, bei einem ordnergebundenen Mount den erlaubten Ordner direkt als Stamm. Listen Sie darin einen bekannten Ordner auf. Laden Sie eine harmlose Datei herunter. Testen Sie Schreibzugriffe nur mit entbehrlichen Daten und wenn API-Schlüsselumfang und Rolle es erlauben. So unterscheiden Sie erfolgreiche Authentifizierung von einer späteren Berechtigungsablehnung.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht mit Get API Key, benannter Mount-URL und Browse nach dem Löschen gespeicherter Anmeldedaten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht mit Get API Key, benannter Mount-URL und Browse nach dem Löschen gespeicherter Anmeldedaten. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

401 nach dem Leeren des Speichers weist weiterhin auf fehlerhafte Basic-Eingaben hin: ungültiger Header, fehlendes Passwort mit `dos_`, ungültiger oder widerrufener API-Schlüssel, falsche Inhaber-E-Mail oder Website-Schlüssel für WordPress. Bei 403 war die Authentifizierung erfolgreich, aber Protokoll, Aktivzeit/IP, Workspace-Bindung, Mitgliedschaft oder Rolle führten zur Ablehnung. Fehler bei der serverseitigen Authentifizierungssuche ergeben 500 statt einer weiteren Passwortabfrage.

Wenn Sie den alten API-Schlüssel in dosya widerrufen, wird seine spätere Nutzung gestoppt, Gerätekopien bleiben jedoch bestehen. Lokales Löschen widerruft den API-Schlüssel nicht auf anderen Geräten. Nutzen Sie beide Schritte, wenn der Zugriff vollständig enden muss.

## Erwartetes Ergebnis

Der Client fragt die gewünschte E-Mail-/API-Schlüsselkombination ab und speichert sie. Der richtige Workspace-Mount öffnet sich, ein bekannter Lesezugriff gelingt. Verbleibende Ablehnungen betreffen WebDAV-Umfang, Workspace, Rolle, Bedingungen oder Inhalte statt eines verborgenen alten Passworts.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [WebDAV-Sperr- und Berechtigungsfehler beheben](/integrations/webdav-lock-permission-errors)
