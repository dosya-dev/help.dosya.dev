---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "de",
  "revision": 1,
  "title": "Einen SFTP-Authentifizierungsfehler beheben",
  "summary": "Beheben Sie dosya-SFTP-Passwortfehler. Prüfen Sie genaue E-Mail, API-Schlüssel-Beschränkungen, vorübergehende IP-Sperren und die zwingende Passwortauthentifizierung.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts und apps/ftp-server/src/config.ts geprüft. Es wurde keine Produktionsauthentifizierung versucht.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP Authentifizierungsfehler beheben",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
dosya SFTP akzeptiert nur Passwortauthentifizierung. Der Anmeldename muss genau der E-Mail-Adresse des Inhabers entsprechen. Das Passwort ist der vollständige API-Schlüssel `dos_`. Kontopasswort, privater SSH-Schlüssel, Anmeldung mit öffentlichem SSH-Schlüssel, Workspace-Name oder E-Mail eines anderen Mitglieds werden abgelehnt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Vier Schritte: SFTP-Passwortanmeldung prüfen, genaue Inhaber-E-Mail verwenden, unvereinbare Beschränkungen entfernen und eine 15-Minuten-Sperre abwarten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: SFTP-Passwortanmeldung prüfen, genaue Inhaber-E-Mail verwenden, unvereinbare Beschränkungen entfernen und eine 15-Minuten-Sperre abwarten. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Trennen Sie Anmeldefehler von späteren Pfadablehnungen. Anmeldung kann gelingen, während ein Workspace wegen fehlendem SFTP-Rollenzugriff verborgen bleibt oder **Permission denied** liefert. Ein anderer Client umgeht keine Workspace-Prüfung.

## Schritte

1. Prüfen Sie SFTP unter `sftp.dosya.dev`, Port `2222`, Passwortauthentifizierung und keine ausschließliche Anmeldung mit öffentlichem SSH-Schlüssel. Port 22 und FTP gehören nicht zu diesem Dienst.
2. Finden Sie den API-Schlüssel unter **Profil → API-Schlüssel** nach Name oder sichtbarem Präfix. Er darf weder abgelaufen noch widerrufen sein. Geben Sie die Inhaber-E-Mail mit genau derselben Groß-/Kleinschreibung wie in dosya ein.
3. Prüfen Sie Beschränkungen: **Protokolle** muss SFTP erlauben. **Ordner**-Anker oder ausgefüllte **Erlaubte IP-Bereiche** sind unvereinbar. Eine Workspace-Bindung muss den gewünschten Workspace nennen.
4. Prüfen Sie aktive Zeiten und Nutzungsbedingungen. Das Geheimnis muss der volle einmal sichtbare Wert `dos_…` sein, nicht das später verdeckte Präfix. Schreiben Sie API-Schlüssel nie in Terminalargumente oder Diagnoseprotokolle.
5. Stoppen Sie wiederholtes Raten nach mehreren Fehlern. Fünf abgelehnte Versuche einer Adresse in einer Minute sperren sie für 15 Minuten. Korrigieren Sie das Profil und warten Sie die volle Frist ab.
6. Verbinden Sie einmal erneut. Nach Erfolg nutzen Sie `ls` und betreten den Workspace. Nach erneutem Fehler notieren Sie Zeit und Zeitüberschreitung oder Passwortablehnung. Widerrufen und ersetzen Sie den eigenen API-Schlüssel, statt weiterzuraten.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Seite: Get API Key und danach der Befehl mit E-Mail und Host auf Port 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Seite: Get API Key und danach der Befehl mit E-Mail und Host auf Port 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Server beendet Authentifizierungsversuche nach 30 Sekunden ohne Abschluss. Backend-Zeitüberschreitungen oder 5xx können die Sitzung ebenfalls ablehnen. Sie zählen nicht als falsche Zugangsdatenversuche. Späterer Versuch kann gelingen. API 401 und unvereinbare API-Schlüssel mit 403 zählen zur Adresssperre.

Nach Anmeldung bedeutet **access to that workspace is not permitted for this credential** fehlende Mitgliedschaft oder `access_sftp`. Bitten Sie Inhaber oder Admin um Rollenprüfung, statt einen anderen API-Schlüssel auszuweiten.

## Erwartetes Ergebnis

Eine korrigierte Verbindung authentifiziert mit genauer E-Mail und API-Schlüssel und listet nur durch API-Schlüssel und Rolle erlaubte Workspaces. Bleibt Authentifizierung unmöglich, unterscheiden die gesicherten Angaben Zugangsdatenablehnung, vorübergehende Sperre und Dienst-Zeitüberschreitung, ohne das Geheimnis offenzulegen.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
