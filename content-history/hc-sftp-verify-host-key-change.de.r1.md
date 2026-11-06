---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "de",
  "revision": 1,
  "title": "Einen SFTP-Hostschlüsselwechsel prüfen",
  "summary": "Prüfen Sie einen geänderten SFTP-Hostschlüssel über einen vertrauenswürdigen dosya-Kanal. Ersetzen Sie den gespeicherten Eintrag erst nach genauer Übereinstimmung und verbinden Sie neu.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts und apps/help/src/content/articles/sftp-connect.md geprüft. Der Produktions-Fingerabdruck und ein echter Schlüsselwechsel wurden nicht geprüft.",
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
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** bedeutet eine Abweichung vom gespeicherten Hostschlüssel dieses Hosts und Ports. Ursache können legitimer Wechsel, veralteter Alias, falscher Server oder Abfangen der Verbindung sein. Löschen Sie den Eintrag erst, wenn ein vertrauenswürdiger Vergleich den Wechsel erklärt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Vier Schritte: Sitzung mit geändertem Hostschlüssel abbrechen, Produktions-Fingerabdruck separat anfordern, jedes Zeichen vergleichen und nur den geprüften Eintrag ersetzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Sitzung mit geändertem Hostschlüssel abbrechen, Produktions-Fingerabdruck separat anfordern, jedes Zeichen vergleichen und nur den geprüften Eintrag ersetzen. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Dokumentiertes dosya-Ziel ist `sftp.dosya.dev` auf Port `2222`. Bei Sonderports speichern Clients oft Hostname und Port gemeinsam. Prüfen Sie den betroffenen Eintrag. Das Repository enthält Server-Startkonfiguration, aber keinen zertifizierten Produktions-Fingerabdruck.

## Schritte

1. Brechen Sie ab, bevor Sie den API-Schlüssel als Passwort für Ihre Konto-E-Mail senden. Sichern Sie Warntext, präsentierten Algorithmus und Fingerabdruck, Hostnamen, Port, Clientversion und Zeit.
2. Prüfen Sie Aliasse, rohe IPs, Proxys und Port 22 im gespeicherten Ziel. Korrigieren Sie falsche Endpunkte, statt Vertrauen für den falschen Host zu ändern.
3. Fordern Sie den aktuellen Produktions-Fingerabdruck über einen von SFTP getrennten vertrauenswürdigen Support- oder Admin-Kanal an. Fragen Sie nach geplantem Wechsel und erwartetem Schlüsseltyp.
4. Vergleichen Sie jedes Zeichen. Ein anderer Algorithmus oder ein abweichendes Zeichen lässt die Prüfung scheitern. Behalten Sie alten Vertrauenseintrag und geschlossene Verbindung.
5. Ersetzen oder entfernen Sie erst nach genauer Übereinstimmung den einzelnen Eintrag für `sftp.dosya.dev:2222` in der Hostschlüsselverwaltung des Clients. Leeren Sie nicht die gesamte Hostdatenbank. Aktivieren Sie kein automatisches Vertrauen.
6. Verbinden Sie erneut und prüfen Sie den bestätigten Hostschlüssel in der Abfrage. Authentifizieren Sie mit dem eigenen API-Schlüssel und listen Sie den Workspace nur lesend auf. Melden Sie einen zweiten Wechsel sofort.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit dokumentiertem Endpunkt auf Port 2222, vor Änderung eines gespeicherten Hostschlüssels zu prüfen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit dokumentiertem Endpunkt auf Port 2222, vor Änderung eines gespeicherten Hostschlüssels zu prüfen. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine Änderung am SSH-Hostschlüsseleintrag betrifft weder Gültigkeit noch Zugriffsumfang des API-Schlüssels, Workspace-Bindung oder Rollenberechtigungen. Umgekehrt ändert der Widerruf eines API-Schlüssels keinen SSH-Vertrauenseintrag. Das sind unabhängige Identitätsprüfungen.

Senden Sie das Geheimnis `dos_…`, die vollständige Clientkonfiguration oder private Hostdatenbank nicht an den Support. Alte und neue öffentliche Fingerabdrücke, Algorithmus, Endpunkt, Zeitstempel und Clientname reichen für die Entscheidung.

## Erwartetes Ergebnis

Der gespeicherte Eintrag ändert sich erst bei Übereinstimmung mit einem separat bestätigten dosya-Fingerabdruck. Die nächste Verbindung erreicht `sftp.dosya.dev:2222`, zeigt diesen geprüften Hostschlüssel und listet den Workspace harmlos auf.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
