---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "de",
  "revision": 1,
  "title": "Aufbewahrung von WordPress-Sicherungen verstehen",
  "summary": "Vergleichen Sie die lokale Sicherungsanzahl mit dem Cloud-Gültigkeitsdatum. Erhalten Sie inkrementelle Abhängigkeiten und klären Sie, welche WordPress-Kopie verfügbar bleibt.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts und apps/api/src/pages/api/wp/connect/exchange.ts im Quellcode geprüft. Produktivverhalten für „Aufbewahrung von WordPress-Sicherungen verstehen“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "Aufbewahrung von WordPress-Sicherungen",
    "WordPress-Sicherungsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPress bewahrt lokale Sicherungen nach Anzahl und Cloud-Sicherungen bis zu einem Gültigkeitszeitpunkt auf. Beide Regeln sind unabhängig: Eine lokale Bereinigung bedeutet nicht, dass die Aufbewahrung in dosya endet. Das Ende dieser Frist ändert die lokale Anzahl nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen lokale Aufbewahrungsanzahl, Cloud-Aufbewahrung der verbundenen Website, Bereinigung nach erfolgreicher Sicherung und Bedingungen für eine neue vollständige Kette." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen lokale Aufbewahrungsanzahl, Cloud-Aufbewahrung der verbundenen Website, Bereinigung nach erfolgreicher Sicherung und Bedingungen für eine neue vollständige Kette. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **dosya Backup → Schedule** und prüfen Sie **Keep on this server**. Lokal sind 1 bis 30 Sicherungen zulässig. Der Standardwert bei einer Neuinstallation ist 3.
2. Lesen Sie im Tab **dosya** die Angabe **Retention** der verbundenen Website. Neue Verbindungen starten derzeit mit 7 Tagen, auch bei höherer Kontotarifobergrenze.
3. Vergleichen Sie unter **Backups** jede Erstellungszeit mit beiden Regeln. Der Cloud-Abschluss setzt `expires_at` anhand der gespeicherten Aufbewahrungstage der Website.
4. Erwarten Sie lokale Bereinigung erst nach erfolgreicher Sicherung. Der lokale Speicher bereinigt danach und behält ältere Sicherungen, auf die eine aufbewahrte inkrementelle Sicherung verweist.
5. Löschen Sie eine ältere vollständige Basis nicht allein, weil sie aufgrund ihres Alters nicht mehr zur eingestellten Anzahl gehört. Die Oberfläche verweigert das Löschen, wenn neuere Sicherungen davon abhängen, und nennt deren Anzahl.
6. Eine spätere Zeile für eine vollständige Sicherung bedeutet einen automatischen Neustart der Sicherungskette. Das Plugin erstellt eine vollständige Sicherung, wenn ein nutzbares vorheriges Cloud-Manifest fehlt, die Basiskette mindestens 30 Tage alt ist, die frühere Liste nicht erreichbar ist, lokale Archivvolumes fehlen oder die Referenzobergrenze überschritten wird. wp-admin bietet keine Aktion zum Erzwingen einer vollständigen Sicherung.

Die lokale Einstellung entfernt ältere abgeschlossene Sicherungen erst nach einem erfolgreichen Lauf. Die Quellprüfung bestätigte die API-Zuweisung von `expires_at`, aber keine Garantie im lokal geprüften Code für das Löschen im Produktivbetrieb genau zu dieser Sekunde.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zur Aufbewahrung von WordPress-Sicherungen: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Aufbewahrung von WordPress-Sicherungen: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Sie erkennen, für welche Kopien die lokale Anzahl maßgeblich ist und welche ein Cloud-Gültigkeitsdatum tragen. Nötige inkrementelle Basissicherungen bleiben lokal erhalten, solange darauf verwiesen wird. Der Cloud-Datensatz nennt die Frist, ohne eine genaue Minute für das physische Löschen zu versprechen.

## Weitere Anleitungen

- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Sicherungsstatus prüfen](/integrations/wordpress-review-backup-status)
