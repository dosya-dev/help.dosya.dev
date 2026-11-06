---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "de",
  "revision": 1,
  "title": "Ladefehler beim WordPress-Sicherungsstatus prüfen",
  "summary": "Unterscheiden Sie Fehler beim Laden aller WordPress-Websites und der Sicherungen einer Website. Sichern Sie Nachweise und versuchen Sie es erneut, ohne die Verbindung zu trennen.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts und apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php im Quellcode geprüft. Produktivverhalten für „Ladefehler beim WordPress-Sicherungsstatus prüfen“ nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Statusladefehler",
    "Fehlerbehebung bei WordPress-Sicherungen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
Die WordPress-Integrationsseite fragt einmal Websites und dann je angezeigter Website deren Sicherungen ab. Eine allgemeine Fehlermeldung und eine Zeile mit unbekannten Sicherungsdetails haben daher verschiedene Ursachen. Behandeln Sie sie nicht gleich.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Vier Felder zeigen die kontoweite Warnung, eine einzelne Zeile mit unbekannten Sicherungsdetails, den Vergleich mit wp-admin und das Aufbewahren einer bereinigten Fehlerantwort." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Felder zeigen die kontoweite Warnung, eine einzelne Zeile mit unbekannten Sicherungsdetails, den Vergleich mit wp-admin und das Aufbewahren einer bereinigten Fehlerantwort. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich an und öffnen Sie **Integrationen → WordPress**. Kopieren Sie die genaue Warnung. **Ihre WordPress-Websites ließen sich nicht laden. Versuchen Sie es erneut.** bedeutet, dass schon die Website-Liste nicht geladen wurde.
2. Lädt die Tabelle, zeigt aber eine Zeile **Unbekannt** oder leere Speicherdetails, halten Sie Website-ID und URL fest. Eine gescheiterte Anfrage zum Laden der Sicherungen führt nur in dieser Zeile zu unbekannten Details. Andere Websites bleiben sichtbar.
3. Prüfen Sie die Browserverbindung und laden Sie einmal neu. Trennen Sie keine Website, nur um den Status zu aktualisieren. Das Trennen widerruft Zugangsdaten und lädt den Status nicht neu.
4. Prüfen Sie die Kontositzung. Die Website-Route meldet **Sign in required** ohne Anmeldung, **Site not found** bei fehlendem Datensatz und **You can only view your own sites** bei fremder Inhaberschaft.
5. Vergleichen Sie dieselbe Website in wp-admin. Im Tab **dosya** sehen Sie, ob der lokale Website-Schlüssel verbunden, unlesbar oder widerrufen ist. Die Liste **Backups** bleibt die Quelle für das lokale Archiv.
6. Ist weiterhin eine Zeile betroffen, bewahren Sie Anfragestatus und Antworttext für den Support auf. Sind alle Zeilen betroffen, halten Sie allgemeine Warnung, Konto, Zeit und Browser fest, bevor Sie sich erneut anmelden.

Die Seite lädt Sicherungsdetails nur für die ersten 20 angezeigten Websites. **Es werden 20 von N Websites angezeigt.** bedeutet weitere aktive Websites, deren Sicherungen in dieser Ansicht nicht abgefragt wurden.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referenz zu „Ladefehler beim WordPress-Sicherungsstatus prüfen“: Übersicht des dosya-WordPress-Plugins." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Ladefehler beim WordPress-Sicherungsstatus prüfen“: Übersicht des dosya-WordPress-Plugins. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Seite lädt wieder aktive Website-Zeilen und neueste Sicherungszustände oder die Nachweise grenzen den Fehler auf die kontoweite Website-Anfrage beziehungsweise eine Website-Sicherungsanfrage ein. Keine intakte Verbindung wird zum Aktualisieren widerrufen.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [Sicherungen verwalten](/integrations/wordpress-backups)
