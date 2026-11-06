---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "de",
  "revision": 1,
  "title": "dosya-WordPress-Sicherungs-Plugin installieren",
  "summary": "Installieren Sie dosya Backup aus der offiziellen ZIP-Datei. Prüfen Sie Zeitplan, Workspace-Verbindung und die erste Cloud-Sicherung, bevor Sie sich darauf verlassen.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Kein Produktionskonto verwendet und keinen nativen Client installiert. Produktaussagen anhand von src/lib/wordpress-integration.ts; src/pages/integration/wordpress.astro; apps/wordpress/dosya-backup.php; apps/wordpress/bin/build; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Wp/Scheduler.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/SiteKeyStore.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/backups.js; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/wp/site-auth.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php; apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/api/src/pages/api/wp/connect/exchange.ts; apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php. Externe Anleitung anhand von https://wordpress.org/documentation/article/manage-plugins/ und https://developer.wordpress.org/plugins/cron/ geprüft. Helle und dunkle Ablaufdiagramme zeigen dokumentierte Bedienelemente und Ergebnisse, keine aufgenommenen Oberflächen. Begrenzte Quellprüfung am 2026-10-23: apps/wordpress/src/Wp/SiteKeyStore.php::seal gibt ohne sodium_crypto_secretbox einen plain:-Wert zurück. apps/wordpress/src/Wp/Admin/templates/dosya.php zeigt die Warnung zum unverschlüsselten Website-Schlüssel. Die Beschreibung der Speicherung berücksichtigt diese Bedingung. Ursprüngliches Datum der vollständigen Prüfung beibehalten.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Plugin für Cloud-Sicherungen installieren",
    "dosya-backup.zip installieren",
    "Voraussetzungen WordPress 6.0 PHP 7.4",
    "WordPress mit dosya verbinden",
    "WordPress-Sicherung verifiziert",
    "WordPress-Sicherungszeitplan"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
Installieren Sie **dosya Backup 0.3.0** über die offizielle ZIP-Datei in WordPress. Verbinden Sie dann die Website mit dosya, wenn Sie Sicherungskopien außerhalb des Servers wünschen. Installation, Freigabe und erste Sicherung sind getrennte Prüfungen. Lokale Sicherungen erfordern kein dosya-Konto. Für Cloud-Uploads ist die Website-Verbindung nötig.

## Website und Download prüfen

Das Plugin benötigt **WordPress 6.0+**, **PHP 7.4+**, **64-Bit-PHP** und eine **MySQL- oder MariaDB-Verbindung über mysqli**. Verwenden Sie ein WordPress-Administratorkonto, das Plugins installieren und aktivieren darf. Bei Multisite erfolgen Installation und Verwaltung über die Netzwerkverwaltung. Die dosya-Verwaltungsseite benötigt dort `manage_network_options`, bei Einzelinstallationen `manage_options`. Sperrt Ihr Hostingdienst Plugin-Uploads, muss er diese Möglichkeit zuerst freigeben.

Laden Sie [dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip) herunter. Nutzen Sie dieses offizielle Installationsarchiv zur manuellen Installation, keinen ähnlich benannten Suchtreffer. Entpacken Sie die ZIP-Datei vor dem WordPress-Upload nicht. Ihr oberster Ordner heißt `dosya-backup` und enthält `dosya-backup.php` sowie die mitgelieferte Aufgabenplanung.

Eine neue Aktivierung schaltet Sicherungen **täglich um 03:00 Uhr** in der WordPress-Website-Zeitzone ein. Prüfen Sie **Schedule** umgehend, wenn Sie nur manuell sichern möchten. Standardmäßig bleiben **3 lokale Sicherungen** erhalten. Archivvolumes sind **64 MiB** groß. Sicherheitskopie vor Wiederherstellung und Fehler-E-Mails sind aktiv, Erfolgs-E-Mails aus. Die lokale Aufbewahrung erlaubt **1–30** Sicherungen, die Volumegröße **16–256 MiB**. Diese Einstellungen gelten unabhängig von der Cloud-Aufbewahrung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="WordPress-Sicherung einrichten: dosya-backup.zip hochladen und aktivieren, Schedule prüfen, dosya verbinden und erste Cloud-Sicherung verifizieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Aktivierung startet den Standardzeitplan. Prüfen Sie die Karte Connected to dosya getrennt vom Sicherungsstatus dosya · verified. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: installieren und aktivieren

1. Öffnen Sie in wp-admin **Plugins → Add New Plugin** (in einigen WordPress-Versionen **Add New**) und dann **Upload Plugin**.
2. Wählen Sie `dosya-backup.zip` und anschließend **Install Now**. Warten Sie auf das Installationsende und wählen Sie **Activate Plugin**. Verwenden Sie bei Multisite die entsprechende Netzwerkaktivierung.
3. Öffnen Sie das Verwaltungsmenü **dosya Backup**. Möchten Sie vor der ersten Sicherung eine Verbindung herstellen, prüfen Sie zuerst **Schedule** und schalten Sie automatische Sicherungen bis zum Abschluss der Einrichtung aus. Andernfalls kann vorher eine rein lokale Sicherung laufen.
4. Prüfen Sie die Version in der Plugin-Liste. Beheben Sie bei Aktivierungsproblemen die konkrete fehlende Voraussetzung, statt dasselbe Archiv erneut zu installieren.

Zwei Aktivierungsfehler lauten **dosya Backup needs 64-bit PHP.** und **dosya Backup needs a MySQL or MariaDB database connection.** Sie deaktivieren das Plugin. Bitten Sie Ihren Host, PHP-Architektur oder Datenbankkonfiguration zu korrigieren. Ersetzen Sie eine beschädigte oder unvollständige ZIP-Datei oder eine defekte Planungsabhängigkeit durch ein frisches offizielles Installationsarchiv.

## Website mit Cloud-Speicher verbinden

1. Öffnen Sie **dosya Backup → dosya** und **Connect to dosya**. Melden Sie sich auf der dosya-Seite im Browser an. Prüfen Sie Website-URL, Namen und Workspace.
2. Wählen Sie einen Workspace, in dem Sie als dosya-Mitglied **Ordner erstellen** und **Dateien hochladen** dürfen. Bei Ordnerbeschränkung kann kein Website-Ordner im Workspace-Stamm erstellt werden. Eine lokale oder private Website-Adresse ist für die Cloud-Verbindung ungültig.
3. Genehmigen Sie die Website und kehren Sie zu wp-admin zurück. Ein einmaliger, durch die PKCE-Challenge der Website geschützter Code dient zur Freigabe. Sie fügen keinen Konto-API-Schlüssel in WordPress ein. Ist PHP sodium verfügbar, verschlüsselt die Website ihre eigenen Zugangsdaten mit ihren Sicherheitsschlüsseln. Ohne sodium speichert das Plugin den Website-Schlüssel unverschlüsselt und warnt davor.
4. Prüfen Sie **Connected to dosya**, Konto, Workspace und **Folder** auf der Verbindungskarte. Über **Open in dosya ↗** können Sie das Ziel öffnen.

WordPress hält die Verbindungsanfrage **15 Minuten** vor. Nach der Freigabe gilt der einmalige Austauschcode **5 Minuten**. Starten Sie bei Unterbrechung erneut über **Connect to dosya**, statt den alten Rückruf wiederzuverwenden. dosya erhält Website-Adresse, Namen und erstellte Sicherungen. Diese können Datenbankinhalte und Website-Dateien enthalten. Richten Sie Ausschlüsse oder Verschlüsselung ein, bevor Sie Daten speichern, die Sie nicht hochladen möchten.

Jede Website erhält auf ihren Sicherungsordner begrenzte Zugangsdaten ohne Löschberechtigung. Der WordPress-Server bekommt damit keinen normalen kontoweiten REST-, WebDAV- oder S3-Zugriff. Sicherungen liegen unter **WordPress Backups** im genehmigten Workspace und belegen dosya-Speicher. Der wirksame Kontotarif begrenzt Verbindungen, Cloud-Aufbewahrung und Schutz wie folgt. Die Verbindungskarte zeigt die eingestellten Werte.

| Tarif | Verbundene Websites | Max. Aufbewahrung | Max. Sperre nach Upload |
| --- | ---: | ---: | ---: |
| Free | 1 | 7 Tage | 24 Stunden |
| Starter | 3 | 30 Tage | 72 Stunden |
| Plus | 10 | 90 Tage | 168 Stunden |
| Pro | 25 | 180 Tage | 336 Stunden |
| Business | Unbegrenzt | 365 Tage | 720 Stunden |

Cloud-Sperren verhindern bis zum Fristende Überschreiben und Löschen, auch durch Ihr eigenes Konto. Laden Sie keine vertraulichen Testdaten hoch, die Sie sofort wieder löschen möchten. Bei **Your dosya plan does not allow another connected site.** müssen Sie erst einen Verbindungsplatz freigeben oder den Tarif ändern.

## Erste Sicherung zur Ergebnisprüfung

Wählen Sie unter **Backups** **Back up now**, für eine Prüfung der ganzen Website **Database and files** und dann **Start backup**. Lassen Sie die Seite offen, während Sie den Fortschritt prüfen. Hintergrundaufgaben laufen über den mitgelieferten Action Scheduler. Sind Hintergrund- oder Loopback-Ausführung nicht verfügbar, kann auch die offene Verwaltungsseite die Arbeit vorantreiben. Ein eingereihter Auftrag ist kein Nachweis für einen Upload zu dosya.

Warten Sie auf eine abgeschlossene Zeile und prüfen Sie **Stored**. **dosya · verified** bedeutet, dass dosya jedes Volume bestätigt hat. **dosya · not verified** bedeutet erfolgten Upload bei ausstehender Volume-Bestätigung. Eine lokale Zeile bleibt auf Ihrem Server. Bei fehlendem Upload oder vollem Speicher ist sie keine externe Wiederherstellungskopie. Prüfen Sie das Ziel mit **Open in dosya ↗** und laden Sie eine Sicherung für einen gesonderten Wiederherstellungstest herunter, bevor Sie sich darauf verlassen.

Wählen Sie unter **Schedule**, ob Sie Sicherungen ausschalten oder täglich beziehungsweise wöchentlich ausführen lassen möchten. Prüfen Sie den nächsten Lauf. Die geplante Ausführung in WordPress erfordert, dass der Host beziehungsweise Cron die Aufgabenplanung aufruft. 03:00 Uhr ist daher die Zielzeit, keine garantierte Abschlusszeit. Prüfen Sie Ausschlüsse, lokale Aufbewahrung und Fehler-E-Mail-Zustellung. Bei laufendem Auftrag wird ein geplanter Termin übersprungen. Wiederherstellung kann die aktuelle Datenbank und Dateien überschreiben. Verwenden Sie **Restore** nicht bloß zur Installationsprüfung.

## Einrichtungsprobleme beheben

| Meldung/Zustand | Abhilfe |
| --- | --- |
| **This connect link expired or was already used. Start again.** | Starten Sie in wp-admin neu und kehren Sie nach der Freigabe zügig zurück. |
| **This connect link does not match the request this site started. Start again.** | Verwenden Sie dieselbe Website-/Browseranfrage. Verwerfen Sie den alten Rückruf. |
| **Could not reach dosya to finish connecting. Please try again.** | Prüfen Sie ausgehendes HTTPS des Hosts und starten Sie neu. |
| **Connection to dosya lost** nach Änderung der Website-Sicherheitsschlüssel | Wählen Sie **Connect again**. Mit neuen Salts lassen sich die alten verschlüsselten Zugangsdaten nicht mehr lesen. Cloud-Sicherungen bleiben erhalten. |
| **The site's folder in dosya no longer exists. Connect the site again.** | Klären Sie, wer den Ordner entfernt hat, und verbinden Sie erneut. |
| **Session expired** bei einer Verwaltungsaktion | Laden Sie wp-admin neu oder melden Sie sich an, um Sitzung und Aktions-Nonce zu erneuern. |
| Auftrag hängt oder Upload misslingt | Lesen Sie **Log**. Prüfen Sie lokalen Speicher, Planung/Cron, Netzwerk und Sicherungszeile, bevor Sie neu starten. |

## Update, Deaktivierung und Entfernung

Sichern Sie vor einem manuellen ZIP-Update eine funktionierende Kopie. Laden Sie das neue offizielle Installationsarchiv über dieselbe Plugin-Seite hoch und bestätigen Sie das Ersetzen in WordPress. Der Code aktualisiert die Auftragstabellen je nach Version. Einstellungen und Verbindung bleiben erhalten. Eine ältere Installation ohne gespeicherte Einstellungen erhält durch das Update nicht den täglichen Zeitplan einer Neuinstallation.

Deaktivierung entfernt geplante Sicherungen und eingereihte Schritte. Einstellungen, Auftragsdaten und Verbindung bleiben erhalten. Reaktivierung schaltet den gespeicherten Zeitplan wieder ein. **Disconnect** widerruft bei Erreichbarkeit die Cloud-Verbindung und entfernt lokale Zugangsdaten. Ein offener Upload wird nach Möglichkeit abgebrochen. Die Bestätigung lautet **Backups already stored in dosya are kept.** War dosya für den Widerruf nicht erreichbar, prüfen Sie auch dort die verbundene Website.

Das Löschen des Plugin-Codes bereinigt weder gespeicherte Einstellungen und Auftragstabellen noch Sicherungen durch eine eigene Deinstallationsroutine. Trennen Sie Entfernung und Datenlöschung: zuerst Verbindung trennen, Wiederherstellungskopien behalten und lokale/Cloud-Sicherungen samt Sperren gesondert verwalten. Frühere Plugin-Aktivität schützt lokale Sicherungen nicht vor Serververlust.

## Erwartetes Ergebnis

WordPress zeigt dosya Backup als aktiv. Der Zeitplan entspricht Ihrer Absicht, die erste Cloud-Kopie ist im gewählten Workspace verifiziert. Installation allein ist keine verifizierte Sicherung.

## Weitere Anleitungen

- [WordPress-Website verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
