---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "de",
  "revision": 1,
  "title": "WebDAV-Sperr- und Berechtigungsfehler beheben",
  "summary": "Unterscheiden Sie WebDAV-Ablehnungen mit 403, Vorbedingungskonflikte mit 412 und Inhaltssperren mit 423. Wiederholen Sie erst nach Behebung der gemeldeten Ursache.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/backup-lock.ts quellengeprüft. Produktionsfehler nicht nachgestellt.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV-Sperr- und Berechtigungsfehler",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
WebDAV-Clients fassen verschiedene Serverantworten oft als „Zugriff verweigert“ oder „Datei gesperrt“ zusammen. Sichern Sie HTTP-Code und Inhalt vor Zugangsdatenänderung. dosya nutzt 403 für Berechtigungs-/Richtlinienablehnung, 412 für nicht erfüllte Zustandsvorbedingung, 423 für gesperrten Inhalt und 429 für Anfrage- oder Nutzungslimits.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="Vier Schritte: WebDAV-Status erfassen, benannte 403-Berechtigung korrigieren, geänderte 412-Vorbedingung abgleichen und 423-Produktsperre lösen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: WebDAV-Status erfassen, benannte 403-Berechtigung korrigieren, geänderte 412-Vorbedingung abgleichen und 423-Produktsperre lösen. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

dosya meldet WebDAV-Sperren der Klasse 2 für Clientkompatibilität. Ein normales LOCK erhält ein undurchsichtiges Token mit einer Stunde Gültigkeit. Es ist keine bleibende dosya-Inhaltssperre. Echte 423-Antworten kommen von Datei-/Ordnersperren, gesperrten übergeordneten Ordnern, versiegeltem Vault-Ziel oder gesperrter WordPress-Sicherung.

## Schritte

1. Stoppen Sie automatische Wiederholungen. Notieren Sie Verb, Quell- und Zielpfad, HTTP-Code, Antworttext, Zeit und Clientversion. Entfernen Sie Autorisierungsheader und Geheimnisse mit `dos_…` vor dem Sichern des Protokolls.
2. Lesen Sie bei 403 den Inhalt. API-Schlüsselumfang, WebDAV-Auswahl, IP-/Aktivzeitbedingungen von API-Schlüssel oder Rolle, Workspace-Bindung, Mitgliedschaft, Rollen-WebDAV-Zugriff, Aktionsberechtigung, virtuelle Zielansicht, Endungsrichtlinie und Ordneranker brauchen verschiedene Korrekturen.
3. Aktualisieren Sie bei 412 **Precondition Failed** das Ziel. Vergleichen Sie es mit dem lokalen Element. `If-Match` lehnt Überschreiben nach ETag-Änderung ab. `If-None-Match: *` oder `Overwrite: F` lehnt Ersetzen eines nun belegten Namens ab.
4. Prüfen Sie bei 423 **Locked** Ziel und sämtliche übergeordneten Zielordner in dosya. Entsperren Sie über die zuständige Datei-, Ordner-, Vault- oder Sicherungssteuerung. Wiederholtes WebDAV-UNLOCK umgeht keine Produktsperre.
5. Pausieren Sie bei 429 parallele Arbeit und beachten Sie `Retry-After`. dosya begrenzt je IP auf 1.200 Anfragen/Minute, je Person auf 600 Anfragen/Minute. Explizite API-Schlüssel-/Rollennutzungsgrenzen gelten zusätzlich.
6. Wiederholen Sie nach geänderter Ursache eine nicht destruktive Aktion. Aktualisieren Sie den enthaltenden Ordner. Bleibt derselbe Status, sichern Sie Belege und eskalieren Sie ohne Ausweitung unbeteiligter Berechtigungen.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Übersicht mit Get API Key, Connect und Browse für die Nutzung als Netzlaufwerk." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Übersicht mit Get API Key, Connect und Browse für die Nutzung als Netzlaufwerk. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein nur lesender API-Schlüssel ergibt vor dem Schreiben 403. MOVE braucht Vollzugriff sowie Umbenennungsberechtigung bei Namensänderung, Upload-Berechtigung bei Elternordnerwechsel und Löschberechtigung beim Überschreiben eines bestehenden Ziels. Gesperrte Quelle oder Ziel ergeben 423. Ein parallel geändertes Ziel kann 409 mit Wiederholungshinweis statt 412 ergeben.

Löschen und erneutes Erstellen des Mounts ist keine erste Abhilfe. Dabei können nützliche Statusangaben verloren gehen. Es ändert weder serverseitige Rolle, Sperre, API-Schlüsselumfang noch Inhaltsvorbedingung.

## Erwartetes Ergebnis

Der Client wiederholt erst nach Behebung der zum Status passenden Ursache: 403 nach Berechtigungs-/Richtlinienkorrektur, 412 nach Zustandsabgleich, 423 nach berechtigtem Entsperren oder 429 nach der Wartezeit. Erweitern Sie keine Zugriffsgrenze nur, um die Meldung zu unterdrücken.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [dosya mit Cyberduck verbinden](/integrations/webdav-cyberduck)
