---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "de",
  "revision": 1,
  "title": "Eine SFTP-Hostschlüsselwarnung prüfen",
  "summary": "Stoppen Sie bei einer SFTP-Hostschlüssel-Abfrage. Prüfen Sie den Hostschlüssel-Fingerabdruck über einen vertrauenswürdigen dosya-Kanal, ohne SSH-Identitätsprüfungen zu umgehen.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md und apps/status/src/probes/sftp.ts geprüft. Lokal waren weder ein zertifizierter Produktions-Fingerabdruck noch eine echte Hostschlüssel-Abfrage verfügbar.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP Hostschlüsselwarnung",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d918ae14151998b6d8bec0d6023d37ed9aa92e85406bcd9dc27685deb539f482"
}
---
Eine SSH-Hostschlüsselwarnung betrifft die Serveridentität, nicht dosya-Passwort oder API-Schlüssel. Stoppen Sie vor der Authentifizierung bei unerwarteter Abfrage, anderem Host/Port oder geändertem gespeicherten Hostschlüssel. Austausch der Zugangsdaten `dos_…` behebt keine Hostschlüssel-Abweichung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Vier Schritte: Hostschlüssel-Abfrage abbrechen, dosya-Endpunkt prüfen, Fingerabdruck separat aus vertrauenswürdiger Quelle beziehen und nur bei genauer Übereinstimmung akzeptieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Hostschlüssel-Abfrage abbrechen, dosya-Endpunkt prüfen, Fingerabdruck separat aus vertrauenswürdiger Quelle beziehen und nur bei genauer Übereinstimmung akzeptieren. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Produktionsziel der App ist `sftp.dosya.dev` auf Port `2222`. Der Server lädt seinen Hostschlüssel beim Start. Dieses Repository enthält aber keinen zertifizierten Produktions-Fingerabdruck zur sicheren Veröffentlichung hier. `ssh-keyscan` sammelt den auf demselben Netzwerkweg präsentierten Hostschlüssel. Das allein beweist keine Zugehörigkeit zu dosya.

## Schritte

1. Brechen Sie ohne Akzeptieren und ohne API-Schlüssel-Passwort ab. Notieren Sie genauen Hostnamen, Port, Algorithmus, Fingerabdruck, Clientnamen und Abfragezeit.
2. Prüfen Sie `sftp.dosya.dev:2222` als gespeichertes Ziel. Port 22, rohe IP, Proxy-Hostname, FTP oder FTPS sind nicht der dokumentierte dosya-SFTP-Endpunkt.
3. Unterscheiden Sie Erstverbindung, neues Gerät ohne Vertrauenseintrag und **REMOTE HOST IDENTIFICATION HAS CHANGED!** bei bestehendem Eintrag. Ein geänderter Hostschlüssel ist riskanter.
4. Beziehen Sie den aktuellen Fingerabdruck separat über einen vertrauenswürdigen dosya-Support- oder Admin-Kanal. Vergleichen Sie jedes Zeichen und den Schlüsseltyp. Die Abfrage selbst ist keine unabhängige Bestätigung.
5. Akzeptieren Sie bei Übereinstimmung im ursprünglichen Client und fahren Sie mit Passwortanmeldung fort. Bei Abweichung oder fehlendem vertrauenswürdigen Wert bleibt die Verbindung geschlossen. Senden Sie die nicht geheimen Angaben an den Support.
6. Verbinden Sie sich mit genauer Konto-E-Mail und eigenem API-Schlüssel. Listen Sie den gewünschten Workspace auf und testen Sie nur lesend. Aktivieren Sie nie ein ständiges „jeden Hostschlüssel akzeptieren“ oder `StrictHostKeyChecking=no` als Umgehung.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Terminalbefehl für Port 2222. Hostname und Port müssen zur Hostschlüssel-Abfrage passen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Terminalbefehl für Port 2222. Hostname und Port müssen zur Hostschlüssel-Abfrage passen. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine Erstabfrage kann mangels gespeichertem Vertrauenseintrag normal sein. Auch ein legitimer Serverwechsel kann eine Änderungswarnung auslösen. Wer den alten Eintrag vor unabhängiger Prüfung löscht, hebt damit seinen Schutz auf. Netzwerkabfangen und ein falscher gespeicherter Host zeigen dasselbe Symptom. Die Abfrage allein unterscheidet das nicht.

Senden Sie API-Schlüssel, die gespeicherte Hostdatenbank oder vollständige Debugprotokolle nicht in öffentliche Supportmeldungen. Host, Port, Algorithmus, Fingerabdruck, Zeitstempel und Clientversion reichen zur Identitätsprüfung.

## Erwartetes Ergebnis

Der Client speichert den Hostschlüssel erst nach Übereinstimmung mit dem unabhängig gelieferten Fingerabdruck. Danach authentifiziert er sich bei `sftp.dosya.dev:2222`. Bei Abweichung bleiben die Sitzung geschlossen und die Zugangsdaten ungesendet.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP mit beschränktem API-Schlüssel verbinden](/integrations/sftp-restricted-key)
