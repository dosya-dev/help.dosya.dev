---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "de",
  "revision": 1,
  "title": "Getrennte WordPress-Website erneut verbinden",
  "summary": "Verbinden Sie WordPress nach Widerruf oder Verlust lokaler Zugangsdaten erneut. Erhalten Sie Cloud-Sicherungen und prüfen Sie den neuen begrenzten Uploadpfad.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts und apps/api/src/pages/api/wp/sites/[id]/disconnect.ts im Quellcode geprüft. Produktivverhalten für „Getrennte WordPress-Website erneut verbinden“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Website erneut verbinden",
    "Fehlerbehebung bei WordPress-Sicherungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Verbinden Sie die Website erneut, wenn der gespeicherte Website-Schlüssel widerrufen wurde oder nach einer Änderung der WordPress-Sicherheitsschlüssel nicht mehr entschlüsselt werden kann. Vorhandene dosya-Sicherungen bleiben erhalten. Uploads pausieren bis zur neuen Freigabe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen unlesbare oder widerrufene Zugangsdaten, Connect again, den neuen Website-Ordner und eine zu dosya übertragene manuelle Sicherung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen unlesbare oder widerrufene Zugangsdaten, Connect again, den neuen Website-Ordner und eine zu dosya übertragene manuelle Sicherung. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **dosya Backup → dosya** und prüfen Sie den Zustand. **Connection to dosya lost** bedeutet geänderte lokale Sicherheitsschlüssel, **This site was disconnected from dosya.dev** einen widerrufenen Website-Schlüssel.
2. Halten Sie den alten Ordner, den letzten Upload sowie Aufbewahrung und Schutz fest, soweit noch sichtbar. Löschen Sie bei der Wiederherstellung des Zugriffs keine alten Sicherungsdateien.
3. Wählen Sie **Connect again**, melden Sie sich mit dem vorgesehenen dosya-Konto an und wählen Sie unter **Sicherungen im Workspace speichern** den richtigen Workspace.
4. Wählen Sie einmal **Zulassen** und kehren Sie zügig zurück. Der Freigabecode gilt einmalig für 5 Minuten, die WordPress-Anfrage für 15 Minuten.
5. Prüfen Sie die neue Karte **Connected to dosya**. Die neue Verbindung erstellt neue Website-Zugangsdaten und möglicherweise einen eindeutig benannten Website-Ordner mit Zusatz. Gehen Sie nicht davon aus, dass die alte Sicherungskette wieder angebunden wird.
6. Starten Sie eine manuelle Sicherung. Warten Sie auf **dosya · not verified** oder **dosya · verified**. Prüfen Sie den neuen Ordner über **Open in dosya ↗**, bevor Sie die aufbewahrte alte Kopie ändern.

Bei **This connect link expired or was already used. Start again.** starten Sie in wp-admin eine neue Freigabe. Verwenden Sie weder die alte URL noch einen Code aus einer anderen Browsersitzung.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Getrennte WordPress-Website erneut verbinden“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Getrennte WordPress-Website erneut verbinden“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Uploads werden mit neuen, auf den Website-Ordner begrenzten Zugangsdaten fortgesetzt. Vorhandene Sicherungen bleiben in dosya. Trennen und Neuverbinden löschen sie nicht. Die neue Verbindung beginnt mit ihrer eigenen aktuellen vollständigen Sicherung.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Sicherungen verwalten](/integrations/wordpress-backups)
