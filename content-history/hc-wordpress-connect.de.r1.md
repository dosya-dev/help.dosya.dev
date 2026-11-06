---
{
  "articleId": "hc-wordpress-connect",
  "locale": "de",
  "revision": 1,
  "title": "WordPress-Website verbinden",
  "summary": "Verbinden Sie dosya Backup in wp-admin. Wählen Sie einen zulässigen Workspace, genehmigen Sie die Website und prüfen Sie Website-Schlüssel, Ordner und Status.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Keine Produktionswebsite verbunden. Aussagen anhand von apps/wordpress/README.md; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/web/src/pages/connect/wordpress.tsx; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/web/src/pages/connect/wordpress.test.tsx. Ablaufdiagramme zeigen geprüfte Bedienelemente und Ergebnisse, keine Produktionsaufnahme.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "WordPress-Sicherung",
    "WordPress verbinden",
    "WordPress-Integration",
    "Datei hochladen"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
Starten Sie die Verbindung im WordPress-Plugin dosya Backup. Wählen Sie das Ziel für externe Kopien und genehmigen Sie eigene Zugangsdaten für diese Website. Das WordPress-Administratorpasswort wird dabei nie abgefragt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="WordPress-Verbindungsablauf vom Tab dosya über die Workspace-Freigabe bis zum Status Connected to dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Starten Sie auf Ihrer Website auf der Seite des Plugins dosya Backup. Genehmigen Sie den angezeigten Host und Workspace im Browser und kehren Sie zur Verbindungskarte zurück. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Verbinden

- Das Plugin benötigt WordPress ab 6.0, PHP ab 7.4, 64-Bit-PHP und MySQL oder MariaDB über `mysqli`. Die PHP-ZIP-Erweiterung ist nicht nötig.
- Verwenden Sie bei Einzelinstallationen eine Rolle mit `manage_options`, bei Multisite einen Netzwerkadministrator mit `manage_network_options`.
- Das genehmigende dosya-Konto muss Mitglied ohne Ordnerbeschränkung im Workspace sein und `create_folders` sowie `upload_files` besitzen. Bei Ordnerbeschränkung kann kein Website-Ordner im Workspace-Stamm erstellt werden.
- Tarife begrenzen Website-Anzahl, Aufbewahrung und Schutz: Free 1 Website / 7 Tage / 24 Stunden; Starter 3 / 30 / 72; Plus 10 / 90 / 168; Pro 25 / 180 / 336; Business unbegrenzt / 365 / 720. Diese Grenzen sind keine automatisch gesetzten Verbindungswerte. Neue Verbindungen starten derzeit mit 7 Tagen Aufbewahrung und 24 Stunden Schutz, begrenzt durch den wirksamen Tarif. Tatsächliche Werte stehen unter **Retention** und **Protection**.

## Schritte

1. Öffnen Sie in wp-admin **dosya Backup** und den Tab **dosya**. Wählen Sie **Connect to dosya**.
2. Melden Sie sich bei Aufforderung in diesem Browser bei dosya an. Nutzen Sie keine gespeicherte Verbindungs-URL. WordPress hält die Anfrage 15 Minuten vor, der einmalige Freigabecode gilt 5 Minuten.
3. Vergleichen Sie unter **Verbindung von _host_ mit dosya** Namen und Host mit der ursprünglichen WordPress-Installation.
4. Wählen Sie unter **Sicherungen im Workspace speichern** den vorgesehenen Workspace. Die Seite nennt Website-Anzahl, Aufbewahrungstage und Unveränderbarkeitsdauer in Stunden für den Tarif.
5. Wählen Sie **Zulassen**. dosya erstellt `WordPress Backups/<site name> (<host>)`. Bei vorhandenem Namen folgt `(2)`, `(3)` oder ein anderer freier Zusatz.
6. Prüfen Sie nach der Rückkehr zu wp-admin **Connected to dosya**. Kontrollieren Sie Konto, Workspace, **Folder**, **Retention** und **Protection**, bevor Sie sichern.

Der Website-Schlüssel darf in den Sicherungsordner dieser Website schreiben und ihre Sicherungen registrieren. Er darf weder den übrigen Workspace durchsuchen noch eine Sicherung überschreiben oder eine geschützte Kopie löschen.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Seite als Gegenbeispiel: WordPress erstellt den Website-Schlüssel über Zulassen, nicht durch Einfügen eines API-Schlüssels." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Andere Integrationen nutzen API-Schlüssel. WordPress verwendet die eigene Freigabe **Connect to dosya**. Geben Sie im Plugin keinen manuell erstellten API-Schlüssel mit vollem Zugriff ein. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die wp-admin-Karte zeigt **Connected to dosya**, Workspace und Website-Ordner. Sie bietet **Open in dosya ↗** und **Disconnect**. Eine erste Sicherung kann nun auf dem Server bleiben und als zweite Kopie in den angezeigten Ordner hochgeladen werden.

## Verbindungsprobleme

- **Die Obergrenze Ihres Tarifs für verbundene Websites ist erreicht.** Trennen Sie eine ungenutzte Website oder wählen Sie einen Tarif mit höherer Obergrenze.
- **You don't have permission to back up a site into this workspace.** Bitten Sie die Workspace-Verwaltung um Berechtigungen zum Erstellen von Ordnern und Hochladen von Dateien oder wählen Sie einen Workspace mit diesen Berechtigungen.
- **This connect link expired or was already used. Start again.** Starten Sie im Plugin-Tab **dosya** eine neue Anfrage.
- **This connect link does not match the request this site started. Start again.** Nutzen Sie dieselbe wp-admin-Sitzung und deren neuesten Browsertab. Der Status ist an eine Anfrage gebunden.
- **The site's folder in dosya no longer exists. Connect the site again.** Eine erneute Freigabe erstellt Ordner und Website-Schlüssel neu. Sie stellt den gelöschten Ordner nicht wieder her.
- **Connecting was cancelled. Nothing was changed.** Starten Sie erst neu, wenn Sie Website und Workspace genehmigen möchten.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Support kontaktieren](/troubleshooting/contact-support)
