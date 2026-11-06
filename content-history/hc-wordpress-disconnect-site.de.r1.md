---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "de",
  "revision": 1,
  "title": "WordPress-Website sicher trennen",
  "summary": "Widerrufen Sie den Website-Schlüssel einer WordPress-Website. Stoppen Sie künftige externe Uploads, erhalten Sie Sicherungen und erfahren Sie, wie Sie erneut verbinden.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Keine Produktionswebsite getrennt. Aussagen anhand von apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/[id]/disconnect.ts; apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/dosya.js; apps/wordpress/src/Wp/SiteKeyStore.php. Abbildungen zeigen den geprüften Entscheidungsablauf. Begrenzte Quellprüfung am 2026-10-23: apps/wordpress/assets/js/dosya.js verwendet window.confirm in wp-admin. apps/web/src/pages/integrations/wordpress.tsx zeigt Abbrechen und Verbindung trennen. Bestätigungsbeschreibung nach Oberfläche unterschieden. Ursprüngliches Datum der vollständigen Prüfung beibehalten.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Website trennen",
    "WordPress-Sicherungen verwalten",
    "WordPress-Website-Schlüssel widerrufen",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
Das Trennen widerruft den beschränkten dosya-Website-Schlüssel und verhindert spätere externe Uploads. Bereits in dosya gespeicherte Sicherungen, ihr Ordner, Datenbankeinträge und aktive Aufbewahrungssperren bleiben bestehen.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="WordPress-Verbindung sicher trennen: Website bestimmen, aufbewahrte Sicherungen prüfen, bestätigen und Zugriff widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie wiederherstellbare Kopien vor dem Bestätigen. Das Trennen widerruft den Zugriff dieser Website, erhält aber bewusst ihre bereits hochgeladenen Sicherungen. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie den passenden Weg. Mit dem Konto, das die Verbindung hergestellt hat, können Sie in dosya **Integrationen → WordPress** nutzen. Als WordPress-Verwaltung können Sie in Ihrer Installation **dosya Backup → dosya** öffnen.
2. Prüfen Sie vor dem Trennen Website-Namen und Host genau. Öffnen Sie den Ordner. Stellen Sie bei benötigter externer Wiederherstellung mindestens eine nutzbare gespeicherte Kopie sicher.
3. Öffnen Sie in dosya **Aktionen für _Website_** und wählen Sie **Verbindung trennen**. Lesen Sie **Verbindung von _Website_ mit dosya trennen? Bereits in dosya gespeicherte Sicherungen bleiben erhalten.** Wählen Sie in wp-admin **Disconnect** und lesen Sie die entsprechende Website-Warnung.
4. Wählen Sie im Web **Abbrechen**, um verbunden zu bleiben, oder **Verbindung trennen**, um fortzufahren. Brechen Sie in wp-admin die native Browserbestätigung ab oder nehmen Sie sie an. Deren Schaltflächen kommen vom Browser, nicht vom Plugin.
5. Warten Sie im Web auf **Website getrennt** und **_Website_ ist nicht mehr verbunden. Die Sicherungen bleiben erhalten.** Die Zeile verschwindet aus der aktiven Liste.
6. In wp-admin lädt die Seite nach der Anfrage neu. Die Verbindungskarte zeigt wieder **Store copies in dosya** mit **Connect to dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress-Integrationsübersicht mit der Aktion Verbindung trennen im Website-Zeilenmenü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Über die Weboberfläche trennen Sie die Verbindung der benannten Website. In wp-admin lässt sich die eigene Verbindung auch mit den Website-Zugangsdaten trennen. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der API-Schlüssel wird gelöscht, sein Cache-Eintrag ungültig und der Website-Datensatz als getrennt markiert. Vorhandene Cloud-Sicherungsdatensätze, Dateien, Ordner und Sperren bleiben erhalten. Lokale Sicherungen auf dem WordPress-Server bleiben unverändert.

Der Widerruf lässt sich nicht rückgängig machen. Beim erneuten Verbinden genehmigen Sie einen neuen Website-Schlüssel. Dabei kann ein weiterer Ordner mit eindeutigem Zusatz entstehen. Prüfen Sie daher die neue Angabe **Folder**, statt vom bisherigen Ordner auszugehen.

## Verhalten bei Fehlern und Wiederherstellung

- **Verbindung ließ sich nicht trennen** in dosya bedeutet, dass der Server den Widerruf nicht bestätigt hat. Behalten Sie den Dialogzustand bei, prüfen Sie die Verbindung und versuchen Sie es erneut.
- In wp-admin versucht das Plugin zuerst, offene Cloud-Uploads abzubrechen und die Cloud-Verbindung zu trennen. Danach entfernt es den lokalen Website-Schlüssel auch bei gescheitertem Cloud-Aufruf. Zeigt die Seite wieder **Store copies in dosya**, müssen Sie vor einer weiteren externen Kopie neu verbinden.
- Meldet dosya später **This site was disconnected from dosya.dev**, wählen Sie **Connect again**. Vorhandene dosya-Sicherungen bleiben während der Uploadpause erhalten.
- Das Trennen beendet nicht den lokalen WordPress-Zeitplan. Geplante Aufgaben können weiter nur auf dem Server sichern. Um auch diese zu beenden, setzen Sie unter **Schedule** die Einstellung **Automatic backups** auf **Off**.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
