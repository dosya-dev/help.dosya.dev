---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "de",
  "revision": 1,
  "title": "WordPress-Sicherungsstatus prüfen",
  "summary": "Prüfen Sie je verbundener Website letzte Sicherung, gespeicherte Bytes, Warnstatus und Schutzfrist. Unterscheiden Sie Upload und abgeschlossene Verifizierung.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 geprüft. Keine Produktionssicherung gestartet oder geändert. Aussagen anhand von apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/sites/[id]/backups.ts; apps/api/src/lib/wp/types.ts; apps/api/src/lib/plans.ts. Diagramme sind erklärende Grafiken, keine Screenshots eines aktiven Kontos.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress-Sicherungsstatus prüfen",
    "WordPress-Sicherungen verwalten",
    "WordPress-Sicherungsstatus",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
Die WordPress-Integrationsseite in dosya zeigt dem Konto, das die Verbindung hergestellt hat, den Status mehrerer Websites. Suchen Sie hier veraltete, misslungene, nicht verifizierte oder geschützte Sicherungen, bevor Sie wp-admin zur Behebung öffnen.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="Statusprüfung über Website, Letzte Sicherung, Gespeichert und Status auf der dosya-WordPress-Integrationsseite." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die ganze Website-Zeile. Aktualität, Byteanzahl und Schutzstatus beantworten unterschiedliche Fragen und gehören zusammen. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich mit dem Konto an, das die WordPress-Verbindung genehmigt hat. Öffnen Sie in dosya **Integrationen → WordPress**.
2. Suchen Sie unter **Ihre WordPress-Websites** die Zeile anhand von **Website** und Host. Die Seite lädt höchstens 20 Websites. Bei weiteren erscheint **Es werden 20 von _Gesamtanzahl_ Websites angezeigt.**
3. Lesen Sie **Letzte Sicherung**. **Noch keine** bedeutet keine zurückgegebene Sicherung, **Wird hochgeladen …** einen laufenden neuesten Auftrag. **Fehler** nennt auch den Zeitpunkt. Nach einer erfolgreichen Sicherung zeigt die Zeile eine relative Zeitangabe und **vollständig, _Größe_** oder **inkrementell, _Größe_ neu**.
4. Vergleichen Sie **Gespeichert**. dosya zeigt alle Bytes der ersten hochgeladenen oder verifizierten Sicherung im zurückgegebenen Verlauf. **Keine** bedeutet keine solche Kopie, **Unbekannt** eine gescheiterte Verlaufsanfrage dieser Website.
5. Lesen Sie **Status** getrennt von der Größe. Mögliche Angaben sind **Noch keine Sicherung**, **Die letzte Sicherung war nicht möglich.**, **Kopie erkannt, Website prüfen**, **Gesperrt bis _Datum und Uhrzeit_**, **Verbunden** oder **Unbekannt**.
6. Prüfen Sie die Tarifzeile: **Im Tarif: _Anzahl_ von _Grenze_ · Aufbewahrung in Tagen: _Tage_ · Schutz in Stunden: _Stunden_**. Gespeicherte Größen sind binär formatiert. Schutzfristen nennen genaue lokale Datums- und Uhrzeitangaben.
7. Öffnen Sie zur Untersuchung **dosya Backup → Backups** in wp-admin dieser Website. Die Webübersicht bietet bewusst keine Aktionen zum Starten, Wiederherstellen, Herunterladen oder Löschen von Sicherungen.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="dosya-WordPress-Integrationsübersicht zum Auffinden der Statustabelle verbundener Websites." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Integrationsübersicht führt zur kontoweiten Website-Tabelle. Sicherungsaktionen bleiben in der WordPress-Verwaltung jeder Website. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Sie können den neuesten Sicherungszustand, die gemeldeten Bytes einer gespeicherten Kopie und noch bestehenden Schutz aufbewahrter Sicherungen benennen. Der grüne Status **Verbunden** allein belegt keine Verifizierung des neuesten Uploads.

## Ungewöhnliche Zustände einordnen

- **Unbekannt** unter **Letzte Sicherung**, **Gespeichert** oder **Status** bedeutet: dosya konnte die Website auflisten, ihre Sicherungen aber nicht laden. Laden Sie einmal neu. Besteht der Zustand weiter, prüfen Sie wp-admin und das Plugin-Protokoll.
- **Kopie erkannt, Website prüfen** hat Vorrang vor dem Sicherungsstatus. Klären Sie die Klonwarnung, bevor die kopierte Installation unter der ursprünglichen Identität hochlädt.
- **Gesperrt bis _Datum_** nutzt das späteste Ende einer Sperrfrist im zurückgegebenen Verlauf. Währenddessen darf der Website-Schlüssel die geschützte Cloud-Kopie weder ändern noch löschen.
- Bei **Die letzte Sicherung war nicht möglich.** bleiben frühere abgeschlossene Sicherungen erhalten. Ermitteln Sie im WordPress-Protokoll die Ursache und prüfen Sie die ältere Zeile vor einem neuen Versuch.

## Weitere Anleitungen

- [WordPress verbinden](/integrations/wordpress-connect)
- [WordPress-Sicherungen verwalten](/integrations/wordpress-backups)
