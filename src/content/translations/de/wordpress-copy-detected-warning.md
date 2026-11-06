---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "de",
  "revision": 1,
  "title": "Auf erkannte WordPress-Kopie reagieren",
  "summary": "Reagieren Sie auf die Warnung vor einer WordPress-Kopie. Bestimmen Sie den Klon, stoppen Sie neue Sicherungen und verbinden Sie die Installation, die weiterarbeiten soll.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx und apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php im Quellcode geprüft. Produktivverhalten für „Auf erkannte WordPress-Kopie reagieren“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress-Kopie-Warnung",
    "WordPress-Sicherungsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosya erkennt eine WordPress-Installation an einem gespeicherten Installationsfingerabdruck. Melden dieselben Zugangsdaten eine andere Website- oder Startseiten-URL, wird die Verbindung als **Kopie erkannt, Website prüfen** markiert. So schreibt ein Klon nicht unbemerkt in die Sicherungskette des Originals.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die Warnung vor einer Kopie, die Unterscheidung von Original und Klon, das Trennen kopierter Zugangsdaten und einen eigenen Ordner für die vorgesehene Website." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die Warnung vor einer Kopie, die Unterscheidung von Original und Klon, das Trennen kopierter Zugangsdaten und einen eigenen Ordner für die vorgesehene Website. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in dosya **Integrationen → WordPress** und die mit **Kopie erkannt, Website prüfen** markierte Zeile. Halten Sie Website-Namen, URL, Workspace und letzte Sicherung fest, bevor Sie eine Installation ändern.
2. Klären Sie, ob eine geplante Migration, ein Testklon oder eine unerwartete Datenbankkopie die URL geändert hat. Lassen Sie nicht beide Installationen denselben Website-Schlüssel behalten.
3. Pausieren Sie geplante Sicherungen auf der Kopie, die die Verbindung nicht verwenden soll. Eine als möglicher Klon erkannte Website darf Status melden und eine laufende Sicherung beenden. Jede neue Sicherungsregistrierung weist die API ab.
4. Öffnen Sie auf der Installation, die Sie weiter nutzen möchten, **dosya Backup → dosya**. Trennen Sie die kopierten Zugangsdaten, sofern sie lesbar bleiben. Gespeicherte dosya-Sicherungen bleiben erhalten.
5. Wählen Sie **Connect again** und genehmigen Sie den vorgesehenen Workspace. Die Verbindung erstellt neue beschränkte Zugangsdaten. Dabei kann ein neuer Ordner mit Namenszusatz entstehen. Die alte Sicherungskette wird nicht zusammengeführt.
6. Führen Sie auf der vorgesehenen Installation eine manuelle Sicherung aus. Prüfen Sie die neue Website-Zeile und den Ordner. Entscheiden Sie erst nach Prüfung der neuen Kopie gesondert, ob Sie die alte Website-Verbindung beibehalten oder trennen.

Die Warnung vor Kopien schützt die eindeutige Zuordnung der Zugangsdaten. Sie beweist keine Kompromittierung. Halten Sie bei unerwarteter Kopie beide URLs und die letzten erfolgreichen Zeitstempel fest.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Auf erkannte WordPress-Kopie reagieren“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Auf erkannte WordPress-Kopie reagieren“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nur die vorgesehene WordPress-Installation kann mit ihren neuen Zugangsdaten neue Sicherungen registrieren. Alte Cloud-Sicherungen bleiben im bisherigen Ordner. Die neue Verbindung beginnt eine eigene Sicherungskette, statt Klondaten unbemerkt dem alten Datensatz zuzuordnen.

## Weitere Anleitungen

- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
- [Sicherungsstatus prüfen](/integrations/wordpress-review-backup-status)
