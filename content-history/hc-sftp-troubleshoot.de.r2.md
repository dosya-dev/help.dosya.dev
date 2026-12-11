---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "de",
  "revision": 2,
  "title": "Fehler bei SFTP-Verbindungen und -Transfers mit dosya beheben",
  "summary": "Beheben Sie SFTP-Fehler bei Hostschlüssel, Passwort, Zugangsbeschränkung, Rolle, Pfad, Upload-Abschluss, Größe, Kontingent, Anfragelimit oder Unterbrechung.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/sftp.ban.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/finalize-session.ts quellengeprüft. Keine Live-SFTP-Sitzung verifiziert. Der Produktions-Hostschlüssel-Fingerabdruck (sftp.dosya.dev Port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) wurde am 2026-12-11 per ssh-keyscan am Produktions-Gateway geprüft und stimmt mit der Schlüsseldatei auf dem Gateway überein. Begrenzte Quellkorrektur am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts und apps/api/src/lib/kv-cache.ts: SFTP-Cache-Laufzeiten von getrennten API-Autorisierungscaches unterschieden. Konfigurierbare Listenverzögerung und Versionsersatz präzisiert. Datum und Screenshots der vollständigen Prüfung behalten ihren ursprünglichen Umfang. Keine Produktionsaktion.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "dosya-SFTP-Anmeldung gescheitert",
    "SFTP-Berechtigung verweigert",
    "SFTP-Abschluss gescheitert",
    "SFTP-Hostschlüssel geändert"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Bestimmen Sie die Fehlerstufe: vor der Anmeldung, beim Auflisten der Inhalte eines Workspaces, während der Datenübertragung oder beim Schließen der Datei. dosya speichert SFTP-Uploads bei **CLOSE**. 100 % im Client beweisen daher nicht, dass die Cloud-Datei angenommen wurde.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="SFTP-Wiederherstellung: SSH-Host prüfen, per Passwort anmelden, Workspace auflisten, Probe übertragen, CLOSE-Antwort und Cloud-Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Ordnerliste belegt Anmeldung und Pfadzugriff. Ein Upload ist erst fertig, wenn CLOSE gelingt und die heruntergeladenen Cloud-Bytes übereinstimmen. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

| Einstellung | dosya-Wert |
| --- | --- |
| Protokoll | SFTP / Dateiübertragungsprotokoll über SSH |
| Host | `sftp.dosya.dev` |
| Port | `2222` |
| Benutzername | Konto-E-Mail des API-Schlüsselinhabers mit gleicher Groß-/Kleinschreibung |
| Authentifizierung | Passwort |
| Passwort | Vollständiger `dos_…`-API-Schlüssel |
| Startordner | `/` |

Das Gateway akzeptiert weder dosya-Kontopasswort, OAuth-/MCP-Token, öffentliche SSH-Zugangsschlüssel, FTP noch FTPS. Es bietet keine interaktive Shell. In OpenSSH wählt großes `-P 2222` den Port. Kleines `-p` bedeutet etwas anderes.

Erstellen Sie eigene Zugangsdaten unter **Profil → API-Schlüssel**. Sie müssen **SFTP** erlauben und bei Workspace-Bindung einen zugänglichen Workspace wählen. Nutzen Sie **Nur lesbar** zum Auflisten/Herunterladen, **Vollzugriff** zum Schreiben. **Nur Upload** kann die für viele Clients nötigen Listen nicht abrufen. Ordneranker und erlaubte-IP-Beschränkungen lehnt das Gateway ab. Binden Sie stattdessen einen Workspace. Gültigkeit, aktive Stunden und ausdrückliche Nutzungslimits gelten weiter.

## Hostidentität getrennt vom Passwort prüfen

Vergleichen Sie beim ersten Verbinden Hostname, Port, Schlüsseltyp und Fingerabdruck mit dem von uns veröffentlichten Wert: `sftp.dosya.dev` auf Port `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Prüfen Sie ihn Zeichen für Zeichen, bevor Sie ihn akzeptieren. Weicht er ab, verbinden Sie sich nicht und senden Sie den API-Schlüssel nicht. Schreiben Sie eine E-Mail an security@dosya.dev mit dem angezeigten Fingerabdruck, der Uhrzeit und dem verwendeten Netzwerk.

Bei **REMOTE HOST IDENTIFICATION HAS CHANGED!** stoppen Sie. Vergleichen Sie den neuen Fingerabdruck mit dem veröffentlichten Wert, bevor Sie `known_hosts` ändern. Jeden Wechsel des Hostschlüssels kündigen wir vorab im Hilfecenter und im Sicherheits-Whitepaper an. Neue API-Schlüssel beheben keine Hostschlüssel-Abweichung. Deaktivierte Prüfung entfernt den Schutz der Warnung.

## Anmeldefehler beheben

Prüfen Sie genaue E-Mail, ganze Zugangsdaten, SFTP-Protokoll, Workspace-Bindung und Gültigkeit. Fünf falsche Passwortversuche von einer Quelladresse im Erfassungsfenster können sie für 15 Minuten sperren. Raten Sie nicht weiter. Korrigieren Sie Zugangsdaten und warten Sie die Sperre vor einem Versuch ab.

Unauthentifizierte Verbindungen enden standardmäßig nach 30 Sekunden. Vorübergehende API-Prüffehler zählen nicht als falsches Passwort. Notieren Sie die Client-Zeit und testen Sie einmal erneut, statt bekannte gültige Zugangsdaten sofort zu ersetzen.

Erfolgreiche SFTP-Anmeldungen und Rollenberechtigungen bleiben jeweils bis zu 60 Sekunden im Cache. Für die API-Autorisierung gelten eigene Caches. Daraus lässt sich keine allgemeine Aussage zur Widerrufswirkung ableiten. Prüfen Sie nach einem Widerruf oder Rollenwechsel mit einer neuen Verbindung und einer harmlosen Aktion, ob die Ablehnung greift, sobald die Invalidierung wirksam ist. Ein offener Kanal beweist nicht, dass spätere Aktionen noch gespeichert werden können.

## Pfad- und Berechtigungsmeldungen verstehen

- **SFTP ist für Ihre Rolle nicht verfügbar.**: Der aktiven Workspace-Rolle fehlt `access_sftp`. Bitten Sie Inhaber/Admin um Rollenänderung.
- **access to that workspace is not permitted for this credential** (Status 3): Mitgliedschaft, Workspace-Bindung oder Rolle deckt den Pfad nicht ab.
- **no such file or directory** (Status 2): Schreibfehler im gelisteten Namen oder unsichtbare Ressource. Beginnen Sie bei `/` und nutzen Sie dort angezeigten Workspace-Namen oder Slug.
- **the parent directory does not exist or is not writable by this credential**: Vorhandenes Ziel und Erstellen-/Upload-Berechtigung nötig.
- **this server supports open for reading or writing, not append or read-write**: Der Client wählt nicht unterstütztes Anhängen/Fortsetzen.

Das Wurzelverzeichnis listet die erlaubten Workspaces auf, enthält aber nicht die WebDAV-Sammlung **All**. Workspaces lassen sich nicht per SFTP erstellen. `chmod` und `chown` werden bestätigt, ohne die dosya-Berechtigungen zu ändern. Symbolische Links werden nicht unterstützt.

## Upload-Abschluss prüfen

Die aktuelle Bereitstellungsgrenze beträgt **352 MiB (369.098.752 Bytes)** je SFTP-Upload. Eine Bereitstellung kann weniger vorgeben. Workspace-Dateirichtlinie, verfügbarer Cloud-Speicher, Zugangsdaten- oder Rollenlimits können kleinere Dateien ablehnen.

| Transferergebnis | Maßnahme |
| --- | --- |
| **write past the 352 MB per-file limit** (oder anderer Wert) | Geeignete dosya-Uploadmethode für die ganze Datei wählen. Andere Schreibposition umgeht die Grenze nicht. |
| **close failed: API 403 …** | Berechtigungs-/Richtliniengrund lesen. Erfolgreiches WRITE allein belegt keine Cloud-Speicherung. |
| **close failed: API 429 (rate limited - back off and retry) …** | Paralleltransfers stoppen, warten und ganze Datei nach freiem Kontingent oder Platz erneut senden. |
| **access to this workspace was revoked while the upload was in flight** | Berechtigte Mitgliedschaft/Rolle herstellen oder erlaubtes anderes Ziel wählen. Teil-Handle nicht fortsetzen. |
| Allgemeines `SSH_FX_FAILURE` | Operation und begrenzte Servermeldung sichern. API 403 wird Berechtigung verweigert, 404 Datei fehlt, sonstige Fehler Status 4. |

Uploads werden in der SFTP-Sitzung gepuffert und beim Schließen gespeichert. Leere Uploads erzeugen derzeit keine Datei. Nach Sitzungsende sind unterbrochene Schreibvorgänge serverseitig nicht fortsetzbar. Vermeiden Sie **Resume**, **Append**, `reput` und `put -a`. Beginnen Sie bei Offset null, möglichst mit neuem Testnamen. Beim erneuten Öffnen werden bereits übertragene Anfangsdaten nicht geladen.

Ein vorhandener Pfad kann beim Ersetzen eine dosya-Dateiversion und neue aktuelle Bytes erhalten. `rm` und Ordnerlöschen verschieben zulässige Inhalte in den Papierkorb und widerrufen Freigabelinks. Aufbewahrung: sieben Tage bei Free-Inhabern, 30 bei anderen Tarifen. Endgültiges Leeren lässt sich nicht rückgängig machen.

## Erwartetes Ergebnis

1. Verbinden Sie sich. Führen Sie `pwd` und `ls` bei `/` aus.
2. Öffnen Sie den zurückgegebenen Workspace-Namen und listen Sie einen Ordner.
3. Laden Sie eine harmlose bekannte Datei herunter. Vergleichen Sie die Bytes lokal.
4. Laden Sie, falls erlaubt, eine nicht leere eindeutig benannte Probe hoch. Warten Sie den endgültigen Abschluss ab.
5. Laden Sie dosya **Dateien** neu. Prüfen Sie Name, Größe und nach Download den SHA-256-Wert.

Ordneränderungen anderer Protokolle können bis Ende des konfigurierten Ordnercaches verzögert erscheinen. Standard sind 10 Sekunden. Warten Sie die jeweilige Frist ab und listen Sie erneut vor Meldung einer alten Ansicht.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-API-Schlüsseldialog: SFTP-Berechtigung, Workspace-Bindung, Umfang, Gültigkeit und unzulässige Ordner-/IP-Beschränkungen prüfen." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie genau die als SFTP-Passwort verwendeten Zugangsdaten. Gültige Geheimnisse können dennoch an Umfang oder Zugriffsgrenzen scheitern. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Nennen Sie dem Support Client und Version, Host und Port, Operation, Workspace und Pfad mit geschwärzten Privatnamen, Status und Meldung, Dateigröße, Zeit und Zeitzone sowie die Fehlerstufe: Anmeldung, WRITE oder CLOSE. Hängen Sie niemals API-Schlüssel, Passworteingaben oder private Dateiinhalte an.

## Weitere Anleitungen

- [SFTP verbinden](/integrations/sftp-connect)
- [API-Schlüssel widerrufen](/developers/revoke-api-key)
