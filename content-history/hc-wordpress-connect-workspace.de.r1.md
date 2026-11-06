---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "de",
  "revision": 1,
  "title": "WordPress-Website mit einem dosya-Workspace verbinden",
  "summary": "Genehmigen Sie eine WordPress-Website für einen dosya-Workspace. Prüfen Sie den beschränkten Website-Schlüssel, den Ordner sowie Aufbewahrung und Schutz.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php und apps/wordpress/readme.txt im Quellcode geprüft. Produktivverhalten für „WordPress-Website mit einem dosya-Workspace verbinden“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress mit Workspace verbinden",
    "WordPress-Sicherungen verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
Die Verbindung gibt einer WordPress-Installation einen eigenen `wp_site`-Schlüssel, der auf einen neuen Website-Ordner beschränkt ist. Das Plugin erhält keinen allgemeinen Workspace-Zugriff.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen den Start über Connect to dosya, die Auswahl aus allen Workspace-Mitgliedschaften mit Berechtigungsprüfung bei Zulassen, die Ordnerfreigabe und die Verbindungsdaten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen den Start über Connect to dosya, die Auswahl aus allen Workspace-Mitgliedschaften mit Berechtigungsprüfung bei Zulassen, die Ordnerfreigabe und die Verbindungsdaten. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie WordPress ab 6.0, PHP ab 7.4, eine MySQL- oder MariaDB-Verbindung und 64-Bit-PHP. Melden Sie sich mit dem dosya-Konto an, das Mitglied im Ziel-Workspace ist.
2. Öffnen Sie in wp-admin **dosya Backup → dosya** und wählen Sie **Connect to dosya**. WordPress hält die Browser-Freigabeanfrage 15 Minuten vor.
3. Wählen Sie unter **Sicherungen im Workspace speichern** den vorgesehenen Workspace. Die Auswahl listet alle Workspaces, in denen Sie Mitglied sind. Vorausgewählt ist der aktive Workspace, sofern vorhanden, sonst der erste Eintrag. Sie filtert nicht vorab nach Sicherungsberechtigungen.
4. Lesen Sie die Freigabe und wählen Sie einmal **Zulassen**. Bei der Genehmigung werden `create_folders` und `upload_files` gesondert geprüft. Reichen die Rollenberechtigungen nicht aus, erscheint **You don't have permission to back up a site into this workspace**. Es entsteht keine Verbindung. Ein genehmigter Website-Schlüssel bleibt auf den neuen Website-Ordner unter `WordPress Backups` begrenzt.
5. Kehren Sie innerhalb des Austauschfensters zu wp-admin zurück. Der Freigabecode gilt einmalig für 5 Minuten. Ist der Code abgelaufen, erscheint **This connect link expired or was already used. Start again.**
6. Prüfen Sie **Connected to dosya**. Halten Sie **Folder**, **Retention** und **Protection** fest. Starten Sie dann eine manuelle Sicherung und warten Sie auf eine Kennzeichnung für externe Speicherung.

Die Website übermittelt Adresse, Namen und Sicherungsdaten an dosya. Ist PHP sodium nicht verfügbar, warnt das Plugin, dass der Website-Schlüssel unverschlüsselt in der WordPress-Datenbank liegt.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „WordPress-Website mit einem dosya-Workspace verbinden“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „WordPress-Website mit einem dosya-Workspace verbinden“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Website hat eigene beschränkte Zugangsdaten und einen eindeutigen Ordner unter `WordPress Backups`. Der Tab dosya nennt Konto und Workspace. Neue Verbindungen starten mit 7 Tagen Aufbewahrung und 24 Stunden Schutz. Die angezeigten Werte gelten, auch wenn die Tarifseite höhere Obergrenzen nennt.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
