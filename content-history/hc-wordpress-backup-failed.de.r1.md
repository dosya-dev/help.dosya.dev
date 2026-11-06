---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "de",
  "revision": 1,
  "title": "Fehler bei WordPress-Sicherungen beheben",
  "summary": "Lesen Sie den Fehlertext zur WordPress-Sicherung. Prüfen Sie, ob trotz Cloud-Uploadfehler eine lokale Kopie vorliegt. Beheben Sie die Ursache und sichern Sie erneut mit demselben Umfang.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Remote/RemoteStage.php und apps/wordpress/assets/js/api.js im Quellcode geprüft. Produktivverhalten für „Fehler bei WordPress-Sicherungen beheben“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Sicherungsfehler",
    "Fehlerbehebung bei WordPress-Sicherungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
Ein Lauf kann abbrechen, bevor eine nutzbare Sicherung vorliegt, oder nur beim Senden des fertigen lokalen Archivs an dosya scheitern. Statuskarte und Zeilenkennzeichnungen unter **Backups** unterscheiden diese Fälle. Halten Sie den Fehlertext vor dem nächsten Versuch fest.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die Fehlermeldung, die Einordnung über View log, die Ursachenbehebung unter Erhalt der letzten guten Sicherung und einen Wiederholungsversuch mit gleichem Umfang bis zum Abschluss." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die Fehlermeldung, die Einordnung über View log, die Ursachenbehebung unter Erhalt der letzten guten Sicherung und einen Wiederholungsversuch mit gleichem Umfang bis zum Abschluss. <a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in WordPress wp-admin **dosya Backup → Backups**. Sie müssen eine Einzelinstallation oder das Multisite-Netzwerk verwalten. Andere Rollen dürfen Aufträge weder ausführen noch prüfen.
2. Lesen Sie die Statusüberschrift und **View log**. Notieren Sie Sicherungszeit, gewählten Sicherungsumfang und genauen Fehler. Für **Failed · …** liegt kein wiederherstellbares Archiv vor. Bei **dosya · upload failed** besteht das lokale Archiv, nur die externe Kopie misslang.
3. Beheben Sie die Ursache vor einem neuen Lauf. Geben Sie bei Archivfehlern lokalen Speicher frei, stellen Sie bei dosya-Fehlern ausgehendes HTTPS wieder her oder verbinden Sie bei **Connection to dosya lost** oder **This site was disconnected from dosya.dev** im Tab dosya neu.
4. Prüfen Sie bei fast vollem Speicher zuerst Ausschlüsse oder Kapazität. Das Plugin warnt ab 90 % Nutzung. Bei vollem Speicher wird der nächste Upload übersprungen und die Sicherung bleibt nur auf diesem Server.
5. Wählen Sie einmal **Retry now**. Über die Statuskarte wiederholen Sie den Lauf mit dessen bisherigem Umfang `full`, `db` oder `files`. Der gewünschte Inhalt wird nicht unbemerkt geändert.
6. Lassen Sie die Seite während des Fortschritts offen. Anfragen erfolgen etwa alle 300 ms, bei belegtem Auftrag alle 3 Sekunden. Nach Verbindungsabbruch wird nach 1, 3 und 10 Sekunden erneut versucht, bevor ein Fehler erscheint.

Löschen Sie bei der Fehlersuche nicht die letzte gute Sicherung. Unvollständige Arbeitsordner können nach mehr als 24 Stunden bereinigt werden. Für abgeschlossene lokale Sicherungen gilt separat **Keep on this server**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Fehler bei WordPress-Sicherungen beheben“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Fehler bei WordPress-Sicherungen beheben“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die neue Zeile endet mit **local**, **dosya · not verified** oder **dosya · verified** statt einer Fehlerkennzeichnung. Bei einem reinen Uploadfehler bleibt die lokale Sicherung herunterladbar und wiederherstellbar. Versuchen Sie es erneut, sobald die Verbindung wiederhergestellt ist. Eine spätere erfolgreiche Sicherung entfernt den dauerhaften Sicherungsfehlerstatus.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Sicherungen verwalten](/integrations/wordpress-backups)
