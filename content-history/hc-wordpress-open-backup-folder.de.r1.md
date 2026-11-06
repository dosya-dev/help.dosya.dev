---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "de",
  "revision": 1,
  "title": "Sicherungsordner einer WordPress-Website öffnen",
  "summary": "Öffnen Sie den dosya-Ordner der richtigen WordPress-Website. Prüfen Sie Pfad und Sicherungsdateien und klären Sie eine fehlende Ordneraktion sicher.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Keinen Produktionsordner und keine Sicherung geändert. Aussagen anhand von apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/api/src/lib/wp/names.ts; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php. Bilder sind Aufgabenabläufe und Übersichtsgrafiken, keine aktuellen Speicherdaten.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Sicherungsordner öffnen",
    "WordPress-Sicherungen verwalten",
    "WordPress-Sicherungsordner",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Jede genehmigte WordPress-Verbindung erhält einen eigenen Ordner unter `WordPress Backups`. Öffnen Sie ihn aus der Website-Zeile, damit Sie bei ähnlich benannten Websites nicht den falschen Sicherungssatz öffnen.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Öffnen des Sicherungsordners aus der geprüften WordPress-Website-Zeile in der dosya-Ansicht Dateien." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie zuerst Website-Namen und Host. **Open folder** führt direkt zum Stammordner dieser Verbindung. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie mit dem dosya-Konto, das die Website ursprünglich genehmigt hat, **Integrationen → WordPress**.
2. Vergleichen Sie unter **Ihre WordPress-Websites** den fetten Website-Namen und den kleineren Host. So unterscheiden Sie Produktion, Test- und Kloninstallationen.
3. Wählen Sie **Ordner öffnen** in dieser Zeile. Die Aktion erscheint nur bei vorhandenem `root_folder_id` im Verbindungsdatensatz. Sie öffnet dosya **Dateien** mit dem ausgewählten Ordner.
4. Prüfen Sie Pfadnavigation und Ordnernamen. Die Verbindung erstellt `WordPress Backups/<site name> (<host>)`. Bei Namenskonflikt folgt `(2)`, `(3)` oder ein späterer freier Zusatz. Der Ordner einer anderen Website wird nicht wiederverwendet.
5. Prüfen Sie die gewöhnlichen Dateien an diesem Speicherort. Vergleichen Sie Sicherungszeiten und Größen mit dem WordPress-Tab **Backups**, bevor Sie einen Satz herunterladen oder wiederherstellen.
6. Dasselbe Ziel erreichen Sie in wp-admin unter **dosya Backup → dosya** mit **Open in dosya ↗**. Die Angabe **Folder** muss zum Ziel in der Weboberfläche passen.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress-Integrationsübersicht als Ausgangspunkt für die Ordneraktion einer verbundenen Website." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Starten Sie in der WordPress-Integrationsübersicht. Öffnen Sie den Ordner aus der Zeile, statt nach einem möglicherweise mehrfach vergebenen Website-Titel zu suchen. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

dosya **Dateien** öffnet den Stammordner der gewählten WordPress-Website. Der sichtbare Pfad entspricht der geprüften Verbindung. Beim Öffnen werden nur Daten gelesen. Dabei wird keine Sicherung gestartet, WordPress nicht wiederhergestellt und die Aufbewahrung nicht geändert.

## Fehlende oder falsche Ordneraktion

- Fehlt **Ordner öffnen**, bekam die Website-Liste keine Stammordner-ID. Laden Sie neu. Prüfen Sie dann **dosya Backup → dosya** in wp-admin auf **The site's folder in dosya no longer exists. Connect the site again.**
- Bei Anmeldung als anderes Workspace-Mitglied fehlt die Website möglicherweise. Die Seite zeigt Websites des dosya-Kontos, das sie verbunden hat.
- Wurde der Ordner gelöscht, werden beim erneuten Verbinden ein Website-Schlüssel und ein eindeutig benannter Ordner neu erstellt. Entfernte Sicherungsdateien werden dabei nicht rekonstruiert.
- Ist Host oder Website-Name unerwartet, laden Sie nichts herunter und stellen Sie nichts wieder her. Klären Sie zuerst eine mögliche Klonwarnung in der Website-Tabelle.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
