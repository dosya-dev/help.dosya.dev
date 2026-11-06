---
{
  "articleId": "hc-wordpress-backups",
  "locale": "de",
  "revision": 1,
  "title": "WordPress-Sicherungen verwalten",
  "summary": "Starten Sie WordPress-Sicherungen mit passendem Umfang. Prüfen Sie den Status lokaler und in dosya gespeicherter Kopien, Protokolle, Downloads und Aufbewahrung, bevor Sie Kopien löschen.",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Keine Sicherung, Wiederherstellung oder Löschung in Produktion ausgeführt. Aussagen anhand von apps/wordpress/src/Wp/Admin/templates/backups.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/ListAssembler.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/assets/js/backups.js; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Jobs/BackupJob.php; apps/wordpress/tests/e2e/remote.sh. Ablaufdiagramme zeigen im Quellcode bestätigtes Verhalten.",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "WordPress-Sicherungsverlauf",
    "WordPress trennen",
    "Website-Sicherung",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
Starten Sie im WordPress-Tab **Backups** einen Auftrag für Datenbank und Dateien, nur Datenbank oder nur Dateien. Unterscheiden Sie die Kopie auf Ihrem Server von der in dosya gespeicherten Kopie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="WordPress-Sicherungsverwaltung: Umfang auswählen, Fortschritt, Speicherkennzeichnungen, Protokolle und Prüfungen vor dem Löschen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie den Sicherungsumfang und warten Sie, bis der fortsetzbare Auftrag abgeschlossen ist, und prüfen Sie **Stored**, bevor Sie etwas herunterladen, wiederherstellen oder entfernen. <a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in wp-admin **dosya Backup**. Nur die Verwaltung einer Einzelinstallation (`manage_options`) oder Multisite-Netzwerkverwaltung (`manage_network_options`) kann diese Aktionen nutzen.
2. Lesen Sie unter **Backups** die Statuskarte vor einem weiteren Auftrag. **No backup yet**, **Backed up on this server**, **Uploading to dosya**, **Uploaded to dosya, not yet verified** und **Verified restorable** stehen für verschiedene Prüfpunkte.
3. Wählen Sie **Back up now** und unter **What to back up** **Database and files**, **Database only** oder **Files only**.
4. Füllen Sie bei Bedarf **Note (optional)** aus. Das Plugin behält höchstens 80 Zeichen und zeigt die Notiz unter der Erstellungszeit.
5. Wählen Sie **Start backup**. Jeweils nur eine Sicherung oder Wiederherstellung kann laufen. Während kurzer fortsetzbarer Schritte sind konkurrierende Starts deaktiviert.
6. Warten Sie auf die Ergebnismeldung. Suchen Sie die Zeile anhand von **Created** und **Type**. Die Tabelle nennt auch **Contents**, **Size** und **Stored**. Je Seite erscheinen 20 Zeilen mit **Newer backups** und **Older backups**.
7. **local** bedeutet nur auf diesem Server gespeichert. Verlassen Sie sich bevorzugt auf **dosya · verified** als externe Kopie. **dosya · not verified**, **dosya · uploading** und **dosya · upload failed** brauchen weitere Prüfung.
8. Öffnen Sie **More actions** für **Download manifest**, nummerierte Archivvolumes wie `v0001.dosya`, **View log** oder **Delete**. Für den Download einer inkrementellen Sicherung benötigen Sie die frühere Sicherungskette. Nutzen Sie für eine Migration eine vollständige Sicherung.

Die erste Cloud-Sicherung ist vollständig. Spätere Aufträge können inkrementelle Sicherungen erstellen, wenn die frühere hochgeladene Kette geeignet ist. Die Zeile zeigt `incremental, <size> new`. Ein Archivvolume ist standardmäßig 64 MiB groß. Zulässig sind 16 bis 256 MiB. Lokal werden 1–30 Sicherungen aufbewahrt. Unter **Schedule** stehen 3, 5 und 10 zur Auswahl, sofern kein anderer gespeicherter Wert vorliegt.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Zapier-API-Schlüsselseite als Hinweis: WordPress-Sicherungsaktionen liegen in wp-admin, nicht auf dieser Integrationsseite." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Verwalten Sie WordPress-Sicherungsdateien nicht über diese Zapier-Referenz. Öffnen Sie **dosya Backup → Backups** für Auftragsstatus, Downloads, Wiederherstellung und lokales Löschen. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Zeile einer abgeschlossenen Sicherung nennt Sicherungsumfang und Größe in Bytes. **Stored** zeigt, ob eine wiederherstellbare Kopie lokal vorliegt, noch übertragen wird oder von dosya verifiziert wurde. Die Fußzeile summiert alle auf diesem WordPress-Server aufbewahrten Sicherungen und Bytes.

## Fehler oder blockierte Aktionen beheben

- **Last backup failed: _cause_** lässt die letzte gute Sicherung sichtbar. Lesen Sie **View log**, beheben Sie die Ursache und wählen Sie **Retry now**. Beim erneuten Versuch bleibt der Sicherungsumfang des ursprünglichen Auftrags erhalten.
- **dosya connection lost, uploads paused** bedeutet, dass eine lokale Sicherung vorliegen kann. Die externe Übertragung benötigt **Connect again**.
- **A backup or restore is running.** Warten Sie auf das Ende, bevor Sie eine andere lokale Sicherung löschen.
- Die deaktivierte Aktion **Delete** nennt die Anzahl neuerer inkrementeller Sicherungen, die von dieser Basis abhängen. Entfernen Sie zuerst diese Abhängigkeiten. Das Löschen entfernt hier die Serverkopie. Die dosya-Kopie bleibt erhalten.
- Automatische Aufträge können später als eingestellt laufen, weil WP-Cron bei Website-Aufruf startet. **Backup overdue** erscheint erst nach 1,5 Zeitplanintervallen, wenn effektiv ein ganzer Lauf ausgefallen ist.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Speichernutzung verstehen](/uploading/storage-usage)
