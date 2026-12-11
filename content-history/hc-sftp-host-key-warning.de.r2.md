---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "de",
  "revision": 2,
  "title": "Eine SFTP-Hostschlüsselwarnung prüfen",
  "summary": "Stoppen Sie bei einer SFTP-Hostschlüssel-Abfrage. Vergleichen Sie den Hostschlüssel-Fingerabdruck mit dem von uns veröffentlichten Wert und verbinden Sie sich, ohne SSH-Identitätsprüfungen zu umgehen.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md und apps/status/src/probes/sftp.ts geprüft. Eine echte Hostschlüssel-Abfrage in einem Client wurde nicht getestet. Der Produktions-Hostschlüssel-Fingerabdruck (sftp.dosya.dev Port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) wurde am 2026-12-11 per ssh-keyscan am Produktions-Gateway geprüft und stimmt mit der Schlüsseldatei auf dem Gateway überein.",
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
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
Eine SSH-Hostschlüsselwarnung betrifft die Serveridentität, nicht dosya-Passwort oder API-Schlüssel. Stoppen Sie vor der Authentifizierung bei unerwarteter Abfrage, anderem Host/Port oder geändertem gespeicherten Hostschlüssel. Austausch der Zugangsdaten `dos_…` behebt keine Hostschlüssel-Abweichung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Vier Schritte: Hostschlüssel-Abfrage abbrechen, dosya-Endpunkt prüfen, Fingerabdruck mit dem veröffentlichten Wert vergleichen und nur bei genauer Übereinstimmung akzeptieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Hostschlüssel-Abfrage abbrechen, dosya-Endpunkt prüfen, Fingerabdruck mit dem veröffentlichten Wert vergleichen und nur bei genauer Übereinstimmung akzeptieren. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Produktionsziel der App ist `sftp.dosya.dev` auf Port `2222`. Der Hostschlüssel dieses Ziels ist ein ED25519-Schlüssel mit dem Fingerabdruck `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Wir veröffentlichen diesen Wert im Hilfecenter über HTTPS und in unserem Sicherheits-Whitepaper, also über einen von der SSH-Verbindung getrennten Kanal. Der Befehl `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` gibt den Hostschlüssel aus, der auf Ihrem Netzwerkweg ankommt. Das allein beweist nicht, dass er zu dosya gehört. Erst der Vergleich mit dem veröffentlichten Wert belegt das.

## Schritte

1. Brechen Sie ohne Akzeptieren und ohne API-Schlüssel-Passwort ab. Notieren Sie genauen Hostnamen, Port, Algorithmus, Fingerabdruck, Clientnamen und Abfragezeit.
2. Prüfen Sie `sftp.dosya.dev:2222` als gespeichertes Ziel. Port 22, rohe IP, Proxy-Hostname, FTP oder FTPS sind nicht der dokumentierte dosya-SFTP-Endpunkt.
3. Unterscheiden Sie Erstverbindung, neues Gerät ohne Vertrauenseintrag und **REMOTE HOST IDENTIFICATION HAS CHANGED!** bei bestehendem Eintrag. Ein geänderter Hostschlüssel ist riskanter.
4. Vergleichen Sie jedes Zeichen des angezeigten Fingerabdrucks und den Schlüsseltyp mit dem oben veröffentlichten Wert. OpenSSH zeigt ihn genau in dieser Form mit `SHA256:` am Anfang. Die Abfrage selbst ist keine unabhängige Bestätigung.
5. Akzeptieren Sie bei Übereinstimmung im ursprünglichen Client und fahren Sie mit Passwortanmeldung fort. Weichen die Werte ab, verbinden Sie sich nicht und senden Sie den API-Schlüssel nicht. Schreiben Sie eine E-Mail an security@dosya.dev mit dem angezeigten Fingerabdruck, der Uhrzeit und dem verwendeten Netzwerk. Falls wir den Hostschlüssel einmal ändern, kündigen das Hilfecenter und das Whitepaper dies vorab an.
6. Verbinden Sie sich mit genauer Konto-E-Mail und eigenem API-Schlüssel. Listen Sie den gewünschten Workspace auf und testen Sie nur lesend. Aktivieren Sie nie ein ständiges „jeden Hostschlüssel akzeptieren“ oder `StrictHostKeyChecking=no` als Umgehung.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Terminalbefehl für Port 2222. Hostname und Port müssen zur Hostschlüssel-Abfrage passen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Terminalbefehl für Port 2222. Hostname und Port müssen zur Hostschlüssel-Abfrage passen. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine Erstabfrage kann mangels gespeichertem Vertrauenseintrag normal sein. Auch ein legitimer Serverwechsel kann eine Änderungswarnung auslösen. Wer den alten Eintrag vor unabhängiger Prüfung löscht, hebt damit seinen Schutz auf. Netzwerkabfangen und ein falscher gespeicherter Host zeigen dasselbe Symptom. Die Abfrage allein unterscheidet das nicht.

Fügen Sie einer Meldung keine API-Schlüssel, keine gespeicherte Hostdatenbank und keine vollständigen Debugprotokolle bei. Host, Port, Algorithmus, Fingerabdruck, Zeitstempel, Netzwerk und Clientversion reichen zur Identitätsprüfung.

## Erwartetes Ergebnis

Der Client speichert den Hostschlüssel erst, wenn der angezeigte Fingerabdruck mit dem in diesem Hilfecenter veröffentlichten Wert übereinstimmt. Danach authentifiziert er sich bei `sftp.dosya.dev:2222`. Bei Abweichung bleiben die Sitzung geschlossen und die Zugangsdaten ungesendet.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP mit beschränktem API-Schlüssel verbinden](/integrations/sftp-restricted-key)
