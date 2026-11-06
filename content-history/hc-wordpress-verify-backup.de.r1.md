---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "de",
  "revision": 1,
  "title": "Abgeschlossene WordPress-Sicherung prüfen",
  "summary": "Prüfen Sie den lokalen Abschluss einer WordPress-Sicherung. Unterscheiden Sie Upload und Cloud-Verifizierung. Prüfen Sie bei Bedarf die Integrität lokaler Archivvolumes.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts und apps/wordpress/src/Wp/Admin/ListPayload.php im Quellcode geprüft. Produktivverhalten für „Abgeschlossene WordPress-Sicherung prüfen“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress-Sicherung prüfen",
    "WordPress-Sicherungsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Ein abgeschlossenes Archiv, ein erfolgreicher Upload und die Cloud-Verifizierung sind drei verschiedene Zustände. Prüfen Sie zuerst verfügbare Zeilenaktionen und Speicherkennzeichnung. Nutzen Sie WP-CLI, wenn Sie die Bytes lokaler Archivvolumes validieren müssen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die Zeile einer abgeschlossenen Sicherung, Cloud-Kennzeichnungen, die Prüfung jedes lokalen Archivvolumes mit wp dosya verify und einen Wiederherstellungstest auf einer entbehrlichen Website." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die Zeile einer abgeschlossenen Sicherung, Cloud-Kennzeichnungen, die Prüfung jedes lokalen Archivvolumes mit wp dosya verify und einen Wiederherstellungstest auf einer entbehrlichen Website. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **dosya Backup → Backups**. Suchen Sie die Zeile anhand von Erstellungszeit, Notiz, Typ und Inhalt. Eine Fehlerzeile bietet weder Restore noch Download und ist keine abgeschlossene Sicherung.
2. Prüfen Sie den lokalen Nachweis: Eine reguläre Zeile einer abgeschlossenen Sicherung nennt die Größe, bietet Downloads der Archivvolumes und **Restore**. **local** bedeutet, dass die Kopie nur auf diesem WordPress-Server liegt.
3. Lesen Sie die Cloud-Kennzeichnung. **dosya · uploading** steht für einen noch laufenden Upload. **dosya · not verified** bedeutet akzeptierten Uploadabschluss, aber keine Bestätigung aller Archivvolumes durch dosya. **dosya · verified** ist der Nachweis der Cloud-Verifizierung.
4. Führen Sie bei verfügbarem Kommandozeilenzugriff `wp dosya list` aus und kopieren Sie die genaue Sicherungs-ID. Starten Sie dann `wp dosya verify <backup-id>`. Dies liest jedes lokale Archivvolume und prüft SHA-256 und Archivstruktur.
5. **N volumes verified.** ist nur ein lokaler Integritätsnachweis. **Volume N is missing or damaged.** nennt das erste mangelhafte lokale Archivvolume. Die Cloud-Kennzeichnung ändert sich nicht.
6. Bewahren Sie für eine sichere Wiederherstellung die in der Zeile genannte Sicherung und ihre Abhängigkeiten auf. Testen Sie eine kontrollierte Wiederherstellung auf einer entbehrlichen Installation. Verifizierung beweist kein korrektes Verhalten der wiederhergestellten Anwendung.

Der Cloud-Abschluss validiert bis zu 2.000 Archivvolumes und 2.000 Referenzen. Er prüft aktive Dateien in den richtigen Ordnern und ihre Größen. Referenzen sind nur auf hochgeladene oder verifizierte Sicherungen derselben Website zulässig.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Abgeschlossene WordPress-Sicherung prüfen“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Abgeschlossene WordPress-Sicherung prüfen“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die lokale Zeile zeigt eine nutzbare abgeschlossene Sicherung und einen klaren Cloud-Status. Nach der WP-CLI-Prüfung ist die Integrität der lokalen Archivvolumes belegt. Sie wissen, ob die Kopie nur lokal liegt, hochgeladen ist und auf Verifizierung wartet oder bereits cloudseitig verifiziert ist.

## Weitere Anleitungen

- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Sicherungsstatus prüfen](/integrations/wordpress-review-backup-status)
