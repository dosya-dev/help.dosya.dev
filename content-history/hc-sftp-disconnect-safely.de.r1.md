---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "de",
  "revision": 1,
  "title": "Einen SFTP-Client sicher trennen",
  "summary": "Beenden Sie alle SFTP-Warteschlangentransfers. Warten Sie auf die letzte CLOSE-Antwort, trennen Sie die Sitzung und entfernen oder widerrufen Sie den API-Schlüssel sicher.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx und apps/help/src/content/articles/sftp-connect.md geprüft. Es wurde keine Produktions-SFTP-Sitzung getrennt und kein Zugang widerrufen. Die begrenzte Quellkorrektur wurde am 2026-10-23 anhand von apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts und apps/api/src/lib/kv-cache.ts geprüft. SFTP-Cache-TTLs wurden von der separaten Ausbreitung der API-Autorisierung getrennt; einstellbare Listenverzögerung und möglicher Versionsersatz wurden präzisiert. Das Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP sicher trennen",
    "SFTP-Clients und zuverlässige Verbindungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
100 % in der Fortschrittsanzeige bedeutet noch keinen sicheren Abschluss. dosya speichert SFTP-Uploads erst beim Schließen des Dateizugriffs. Erst ein erfolgreiches CLOSE bestätigt die Cloud-Speicherung. Früheres Trennen kann dazu führen, dass keine Datei gespeichert wird. Ein unterbrochener Download kann eine unvollständige lokale Kopie hinterlassen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Vier Schritte: Warteschlangentransfers bis zum Abschluss abwarten, offene SFTP-Dateizugriffe schließen, gespeicherte Gerätezugangsdaten entfernen und den eigenen API-Schlüssel widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Warteschlangentransfers bis zum Abschluss abwarten, offene SFTP-Dateizugriffe schließen, gespeicherte Gerätezugangsdaten entfernen und den eigenen API-Schlüssel widerrufen. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Prüfen Sie vor dem Trennen, ob Uploads, Downloads oder nur fertige Einträge anstehen. Ein Upload kann bei CLOSE noch scheitern, wenn sich der Workspace-Zugriff geändert hat, Speicher oder Richtlinien die Datei ablehnen oder der Dienst einen API-Fehler liefert. Ein Download ist erst fertig, wenn der lokale Client die erwartete Bytezahl geschrieben hat.

## Schritte

1. Fügen Sie keine neue SFTP-Arbeit hinzu. Warten Sie, bis alle nötigen Transfers weder aktiv sind noch wiederholt werden. Bewahren Sie Fehler mit `close`, `read`, `write`, Status 2, 3 oder 4 auf.
2. Listen Sie nach Uploads das Ziel neu auf. Vergleichen Sie entfernten Namen und Größe mit der lokalen Quelle. Vergleichen Sie nach Downloads lokale Größe oder lokal berechnete Prüfsumme mit einer bekannten korrekten Kopie.
3. Schließen Sie entfernte Editoren und Dateizugriffe vor Sitzungsende. Nutzen Sie in OpenSSH `bye`, in grafischen Clients die normale Trennaktion statt Prozessabbruch.
4. Prüfen Sie leere Warteschlange und keine aktive dosya-Sitzung. Bei automatischem Neuverbinden schalten Sie die Hintergrundsynchronisierung dieser gespeicherten Verbindung ab oder entfernen sie aus der Client-Startliste.
5. Entfernen Sie das gespeicherte Passwort `dos_…` aus der privaten Clientablage, wenn dieser Computer keinen Zugriff mehr braucht. Das macht Kopien desselben API-Schlüssels anderswo nicht ungültig.
6. Soll Zugriff enden, öffnen Sie **Profil → API-Schlüssel**, wählen Sie den eigenen API-Schlüssel und **Widerrufen**. Die Bestätigung ist **Schlüssel widerrufen**. SFTP speichert erfolgreiche Anmeldungen bis zu 60 Sekunden, API-Autorisierung nutzt separate Caches. Verbinden Sie nach wirksamer Invalidierung neu und prüfen Sie die Ablehnung einer harmlosen Aktion. 60 Sekunden sind keine Gesamtgrenze für den Widerruf.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="dosya-SFTP-Übersicht mit Get API Key, Connect on port 2222 und Transfer vor dem Beenden einer Clientsitzung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-SFTP-Übersicht mit Get API Key, Connect on port 2222 und Transfer vor dem Beenden einer Clientsitzung. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Widerruf verhindert spätere Aktionen, löscht aber keine übertragenen Dateien. Sitzungsende macht auch keine Cloud-Änderung mit bereits erfolgreichem CLOSE rückgängig. Prüfen Sie das Ziel vor einer nötigen Bereinigung.

Bewahren Sie bei hängender Warteschlange Aktion und begrenzte Servermeldung auf. dosya bildet API 403 auf **Permission denied**, API 404 auf **No such file** und andere Fehler auf Status 4 ab. API-Schlüsselähnlicher Text wird geschwärzt. Meldungen haben höchstens 180 Zeichen.

## Erwartetes Ergebnis

Es gibt keine offenen Dateizugriffe oder anstehenden Transfers. Nötige Dateien haben geprüfte vollständige Bytes, die Sitzung ist geschlossen. Lokal entfernte Zugangsdaten fehlen auf diesem Gerät. Widerrufene API-Schlüssel werden nach wirksamer Cache-Invalidierung bei neuer Verbindung oder authentifizierter Aktion abgelehnt.

## Weitere Anleitungen

- [Einen SFTP-Client verbinden](/integrations/sftp-connect)
- [SFTP-Fehler beheben](/troubleshooting/sftp)
