---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "de",
  "revision": 1,
  "title": "WordPress bei erreichter Website-Obergrenze verbinden",
  "summary": "Prüfen Sie bei erreichter WordPress-Website-Obergrenze aktive Verbindungen. Trennen Sie die richtige ungenutzte Website oder wählen Sie einen Kontotarif mit höherer Obergrenze.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx und apps/api/src/pages/api/wp/sites/[id]/disconnect.ts im Quellcode geprüft. Produktivverhalten für „WordPress bei erreichter Website-Obergrenze verbinden“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Website-Obergrenze",
    "Fehlerbehebung bei WordPress-Sicherungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
Eine WordPress-Verbindung belegt einen aktiven Website-Platz. Die Freigabeseite prüft die Tarifgrenze innerhalb einer Transaktion. Gleichzeitige Freigaben können sie daher nicht überschreiten. Getrennte Websites zählen nicht mehr mit. Ihre gespeicherten Sicherungen bleiben erhalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die Anzahl aktiver Websites und Tarifgrenze, eine ungenutzte Website, das Trennen mit Erhalt der Sicherungen und die Prüfung einer neuen Verbindung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die Anzahl aktiver Websites und Tarifgrenze, eine ungenutzte Website, das Trennen mit Erhalt der Sicherungen und die Prüfung einer neuen Verbindung. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in dosya **Integrationen → WordPress**. Lesen Sie die Tarifzeile über **Ihre WordPress-Websites**. Sie nennt die Anzahl aktiver Websites und die endliche Obergrenze. Für Business wird keine Höchstzahl genannt.
2. Prüfen Sie anhand der aktuellen Tarifgrenzen: Free 1, Starter 3, Plus 10, Pro 25, Business unbegrenzt viele aktive WordPress-Websites.
3. Ermitteln Sie eine ungenutzte Website anhand von URL, Status und letzter Sicherung. Die Webtabelle zeigt höchstens 20 Zeilen. Bei mehr Websites erscheint **Es werden 20 von N Websites angezeigt.** Die sichtbaren Zeilen umfassen daher nicht zwingend alle Websites.
4. Öffnen Sie zum Entfernen die Aktionen dieser Website und wählen Sie **Verbindung trennen**. Bestätigen Sie die benannte Website. Dies widerruft sofort ihren API-Schlüssel, erhält aber vorhandene Sicherungen und Ordnerdaten.
5. Ändern Sie andernfalls vor dem nächsten Versuch den Kontotarif. Auf der Verbindungsseite erscheint bei erreichter Obergrenze **Die Obergrenze Ihres Tarifs für verbundene Websites ist erreicht. Wählen Sie Tarife ansehen, um weitere Websites zu verbinden.**
6. Starten Sie **Connect to dosya** in der vorgesehenen WordPress-Installation neu und genehmigen Sie die Verbindung einmal. Prüfen Sie die neue Website und die um eins erhöhte Anzahl aktiver Websites im Tarif.

Nur der angemeldete Browser des Kontoinhabers darf die Verbindung genehmigen. Sitzungen mit Identitätsübernahme werden abgewiesen. Der Freigabe-Endpunkt erlaubt höchstens 10 Anfragen je 15 Minuten und nennt bei Drosselung eine Wartezeit.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zur WordPress-Website-Obergrenze: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur WordPress-Website-Obergrenze: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die vorgesehene Website verbindet sich innerhalb des Kontingents aktiver Websites. Das Trennen gibt einen Platz frei, ohne alte Sicherungen zu löschen. Eine abgewiesene Freigabe oberhalb der Grenze erzeugt weder einen nutzbaren Website-Schlüssel noch eine teilweise Website-Verbindung.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Sicherungen verwalten](/integrations/wordpress-backups)
