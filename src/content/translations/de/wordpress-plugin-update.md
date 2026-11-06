---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "de",
  "revision": 1,
  "title": "dosya-WordPress-Plugin aktualisieren",
  "summary": "Aktualisieren Sie das dosya-WordPress-Plugin sicher. Prüfen Sie das Datenbankupgrade, den erhaltenen Zeitplan und die Workspace-Verbindung mit einer Testsicherung.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt und apps/web/src/pages/integrations/wordpress.tsx im Quellcode geprüft. Produktivverhalten für „dosya-WordPress-Plugin aktualisieren“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Plugin aktualisieren",
    "Fehlerbehebung bei WordPress-Sicherungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
Die aktuelle Repository-Version nennt sich dosya Backup 0.3.0. Bei einem Versionswechsel installiert oder aktualisiert das Plugin seine Auftragstabelle und behält die Einstellungen bei. Wurden noch nie Einstellungen gespeichert, bleibt die automatische Planung aus, statt unerwartet tägliche Sicherungen zu aktivieren.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen das Festhalten der Einstellungen und Verbindung, die offizielle Installation, die Prüfung von Zeitplan und Workspace sowie eine Datenbank-Testsicherung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen das Festhalten der Einstellungen und Verbindung, die offizielle Installation, die Prüfung von Zeitplan und Workspace sowie eine Datenbank-Testsicherung. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie vor dem Update **dosya Backup → Schedule**. Halten Sie Zeitplan, Uhrzeit, lokale Aufbewahrungsanzahl, Ausschlüsse, Sicherheitskopie und E-Mail-Auswahl fest. Notieren Sie Workspace und Ordner aus dem Tab **dosya**.
2. Prüfen Sie weiterhin WordPress 6.0+, PHP 7.4+, 64-Bit-PHP und MySQL oder MariaDB. Erstellen Sie vor einer Codeänderung eine nutzbare Website-Sicherung.
3. Nutzen Sie **Plugins → Add New → Upload Plugin** mit der offiziellen `dosya-backup.zip`. Wird dasselbe Installationsarchiv angeboten, geht auch die normale WordPress-Updatefunktion. Löschen Sie für ein Update keine Plugin-Daten.
4. Unterscheiden Sie Aktivierung und spätere Versionsmigration. Bei Aktivierungsfehlern wie einer nicht unterstützten PHP-Architektur bei `PHP_INT_SIZE < 8`, einer ungeeigneten Datenbank oder einer fehlerhaften Auftragstabelleninstallation wird das Plugin deaktiviert und die Ausführung mit `wp_die` abgebrochen. Bei der gewöhnlichen Initialisierung über `plugins_loaded` wird ein Fehler bei der Tabellenmigration hingegen als Initialisierungsfehler erfasst. Das Plugin bleibt für diese Anfrage untätig.
5. Öffnen Sie **dosya Backup** erneut. Prüfen Sie Zeitplan und Verbindungsdaten. Verbinden Sie bei **Connection to dosya lost** neu, statt den Website-Schlüssel einzufügen oder zu kopieren.
6. Führen Sie eine manuelle Datenbanksicherung aus. Prüfen Sie die abschließende Kennzeichnung und das Protokoll. Der Test prüft Auftragstabellenzugriff, Archiverstellung und bestehende Cloud-Zugangsdaten mit begrenzter Datenmenge.

Die Deaktivierung entfernt geplante und eingereihte Action-Scheduler-Hooks. Lassen Sie das Plugin daher nicht inaktiv, wenn automatische Sicherungen erwartet werden. Das Update prüft keine Wiederherstellbarkeit alter Sicherungen. Bewahren Sie die vor dem Update erstellte Kopie auf.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „dosya-WordPress-Plugin aktualisieren“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „dosya-WordPress-Plugin aktualisieren“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das aktualisierte Plugin lädt, behält die vorgesehene Konfiguration und schließt eine kontrollierte Sicherung ab. Eine Versionsmigration speichert die neue Plugin-Datenbankversion erst nach erfolgreicher Auftragstabelleninstallation.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Sicherungen verwalten](/integrations/wordpress-backups)
