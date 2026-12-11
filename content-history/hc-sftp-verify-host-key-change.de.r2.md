---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "de",
  "revision": 2,
  "title": "Einen SFTP-Hostschlüsselwechsel prüfen",
  "summary": "Vergleichen Sie einen geänderten SFTP-Hostschlüssel mit dem von uns veröffentlichten Fingerabdruck. Ersetzen Sie den gespeicherten Eintrag erst nach genauer Übereinstimmung und verbinden Sie neu.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts und apps/help/src/content/articles/sftp-connect.md geprüft. Ein echter Schlüsselwechsel wurde nicht getestet. Der Produktions-Hostschlüssel-Fingerabdruck (sftp.dosya.dev Port 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) wurde am 2026-12-11 per ssh-keyscan am Produktions-Gateway geprüft und stimmt mit der Schlüsseldatei auf dem Gateway überein.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP Hostschlüsselwechsel prüfen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** bedeutet eine Abweichung vom gespeicherten Hostschlüssel dieses Hosts und Ports. Ursache können legitimer Wechsel, veralteter Alias, falscher Server oder Abfangen der Verbindung sein. Löschen Sie den Eintrag erst, wenn der neue Fingerabdruck mit dem von uns veröffentlichten Wert übereinstimmt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Vier Schritte: Sitzung mit geändertem Hostschlüssel abbrechen, Endpunkt prüfen, jedes Zeichen mit dem veröffentlichten Fingerabdruck vergleichen und nur den geprüften Eintrag ersetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Sitzung mit geändertem Hostschlüssel abbrechen, Endpunkt prüfen, jedes Zeichen mit dem veröffentlichten Fingerabdruck vergleichen und nur den geprüften Eintrag ersetzen. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Das dokumentierte dosya-Ziel ist `sftp.dosya.dev` auf Port `2222` mit einem ED25519-Hostschlüssel, dessen Fingerabdruck `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` lautet. Wir veröffentlichen diesen Wert im Hilfecenter und in unserem Sicherheits-Whitepaper. Falls wir den Hostschlüssel einmal ändern, kündigen beide dies vorab an. Bei Sonderports speichern Clients oft Hostname und Port gemeinsam. Prüfen Sie den betroffenen Eintrag.

## Schritte

1. Brechen Sie ab, bevor Sie den API-Schlüssel als Passwort für Ihre Konto-E-Mail senden. Sichern Sie Warntext, präsentierten Algorithmus und Fingerabdruck, Hostnamen, Port, Clientversion und Zeit.
2. Prüfen Sie Aliasse, rohe IPs, Proxys und Port 22 im gespeicherten Ziel. Korrigieren Sie falsche Endpunkte, statt Vertrauen für den falschen Host zu ändern.
3. Vergleichen Sie den neuen Fingerabdruck Zeichen für Zeichen mit dem veröffentlichten Wert: ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Um den Hostschlüssel auszugeben, der auf Ihrem Netzwerkweg ankommt, führen Sie `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` aus. Der Scan allein beweist nichts, erst der Vergleich.
4. Weicht auch nur ein Zeichen oder der Schlüsseltyp vom veröffentlichten Wert ab, ist die Prüfung gescheitert. Behalten Sie alten Vertrauenseintrag und geschlossene Verbindung. Senden Sie den API-Schlüssel nicht. Schreiben Sie eine E-Mail an security@dosya.dev mit dem angezeigten Fingerabdruck, der Uhrzeit und dem verwendeten Netzwerk.
5. Erst wenn der neue Wert mit dem veröffentlichten Fingerabdruck übereinstimmt, ersetzen oder entfernen Sie den einzelnen Eintrag für `sftp.dosya.dev:2222` in der Hostschlüsselverwaltung des Clients. Leeren Sie nicht die gesamte Hostdatenbank. Aktivieren Sie kein automatisches Vertrauen.
6. Verbinden Sie erneut und prüfen Sie den bestätigten Hostschlüssel in der Abfrage. Authentifizieren Sie mit dem eigenen API-Schlüssel und listen Sie den Workspace nur lesend auf. Melden Sie einen zweiten Wechsel sofort.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit dokumentiertem Endpunkt auf Port 2222, vor Änderung eines gespeicherten Hostschlüssels zu prüfen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit dokumentiertem Endpunkt auf Port 2222, vor Änderung eines gespeicherten Hostschlüssels zu prüfen. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine Änderung am SSH-Hostschlüsseleintrag betrifft weder Gültigkeit noch Zugriffsumfang des API-Schlüssels, Workspace-Bindung oder Rollenberechtigungen. Umgekehrt ändert der Widerruf eines API-Schlüssels keinen SSH-Vertrauenseintrag. Das sind unabhängige Identitätsprüfungen.

Senden Sie das Geheimnis `dos_…`, die vollständige Clientkonfiguration oder private Hostdatenbank nicht an uns. Alte und neue öffentliche Fingerabdrücke, Algorithmus, Endpunkt, Zeitstempel, Netzwerk und Clientname reichen, um eine Abweichung zu untersuchen.

## Erwartetes Ergebnis

Der gespeicherte Eintrag ändert sich erst, wenn der neue Fingerabdruck mit dem in diesem Hilfecenter veröffentlichten Wert übereinstimmt. Die nächste Verbindung erreicht `sftp.dosya.dev:2222`, zeigt diesen geprüften Hostschlüssel und listet den Workspace harmlos auf.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
