---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "de",
  "revision": 1,
  "title": "Geschützte WordPress-Sicherungen verstehen",
  "summary": "Lesen Sie die genaue Sperrfrist einer WordPress-Sicherung. Erfahren Sie, welcher Website-Schlüssel beschränkt ist und warum geschützte Cloud-Daten noch nicht gelöscht werden dürfen.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php und apps/api/src/pages/api/wp/connect/exchange.ts im Quellcode geprüft. Produktivverhalten für „Geschützte WordPress-Sicherungen verstehen“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "Schutzfrist für WordPress-Sicherungen",
    "WordPress-Sicherungsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Jede abgeschlossene Cloud-Sicherung aus WordPress erhält einen Wert für `locked_until`. Liegt er in der Zukunft, kann der Website-Schlüssel die Kopie weder löschen noch ändern. Die Sicherungszeile zeigt **🔒 until …**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die gespeicherte Zeile, ihre dosya-Kennzeichnung, die Unterscheidung zwischen der Sperrfrist des Cloud-Ordners und den weitergeltenden Routenbeschränkungen des Website-Schlüssels sowie das gesonderte lokale Löschen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die gespeicherte Zeile, ihre dosya-Kennzeichnung, die Unterscheidung zwischen der Sperrfrist des Cloud-Ordners und den weitergeltenden Routenbeschränkungen des Website-Schlüssels sowie das gesonderte lokale Löschen. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in wp-admin **dosya Backup → Backups**. Suchen Sie die Cloud-Zeile anhand von Erstellungszeit und Notiz.
2. Prüfen Sie die externe Speicherung: Es muss **dosya · not verified** oder **dosya · verified** erscheinen. Eine Zeile mit **local** hat keine dosya-Schutzfrist.
3. Lesen Sie **🔒 until …** und den Tooltip. Die Frist verwendet die WordPress-Website-Zeitzone und nennt nur das Ende der Aufbewahrungssperre des Cloud-Sicherungsordners. Routenbeschränkungen des Website-Schlüssels gelten danach weiter. Das Fristende gewährt keine Änderungs- oder Löschroute.
4. Die Frist ist eine dosya-Cloud-Regel. Sie sperrt nicht das separate Archiv auf dem WordPress-Server und trifft keine Aussage zu Ordnern früherer referenzierter Sicherungen.
5. Liegt die Frist noch in der Zukunft, lassen Sie die Kopie bestehen. Beim Trennen der Website wird der Website-Schlüssel widerrufen; gespeicherte Sicherungen bleiben erhalten. Bestehende Sperrfristen verkürzen sich dadurch nicht.
6. Unterscheiden Sie **Delete** in wp-admin von der Cloud-Sperre. Diese Aktion entfernt den lokalen Sicherungsordner und prüft nur neuere lokale Abhängigkeiten. Sie wartet weder auf die Sperrfrist noch löscht sie den geschützten Cloud-Ordner.

Neue Verbindungen beginnen derzeit mit 24 Stunden Schutz. Das Tarifmodell sieht höhere Obergrenzen für die Schutzdauer vor. Maßgeblich für diese Verbindung sind aber die Frist in der Sicherungszeile und die Angabe **Protection** im Tab dosya.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Geschützte WordPress-Sicherungen verstehen“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Geschützte WordPress-Sicherungen verstehen“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Zeile nennt die genaue Frist der Aufbewahrungssperre des Cloud-Sicherungsordners. Der Website-Schlüssel kann diesen Cloud-Ordner nicht vorzeitig ändern. Lokales Löschen in wp-admin ist eine separate Aktion mit Prüfung lokaler inkrementeller Abhängigkeiten und gilt unabhängig von der Cloud-Schutzfrist.

## Weitere Anleitungen

- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Sicherungsstatus prüfen](/integrations/wordpress-review-backup-status)