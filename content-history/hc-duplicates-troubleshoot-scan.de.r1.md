---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "de",
  "revision": 1,
  "title": "Ergebnisse der Duplikatsuche prüfen",
  "summary": "Klären Sie fehlende oder stockende Ergebnisse anhand von Scanstatus, exakter Bytegleichheit, Größen- und Wiederholungsgrenzen sowie aktueller Workspace-Sichtbarkeit.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts und apps/cron/wrangler.jsonc geprüft. Produktionswarteschlangen nicht untersucht.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Duplikatsuche Fehler beheben",
    "Bereinigung von Dateiduplikaten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
Duplikate erscheinen erst nach der Berechnung der Inhaltshashes geeigneter Dateien. Die Seite kann daher während laufender Suche leer sein oder leer bleiben, weil verdächtige Dateien nicht bytegleich sind.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Fehlerbehebung: Duplicates öffnen, Scanfortschritt abwarten, verdächtige Dateien auf exakte Gleichheit prüfen und neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht trennt Scanverzögerung vom gültigen Ergebnis, dass ähnliche Dateien keine exakten Duplikate sind. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Seitenzustand erkennen.** Solange Kandidaten ausstehen, zeigt dosya **Ihre Dateien werden geprüft** und kündigt spätere Ergebnisse an. Die Webseite ruft alle 15 Sekunden ab. Bei einem Anfragefehler erscheint **Die Duplikate ließen sich nicht laden.** mit **Wiederholen**. **Keine Duplikate gefunden** allein beweist nichts. Die Suche wird je Workspace aktiviert. Bei API-Antwort `scan_enabled: false` zeigt die Seite dieselbe Leermeldung.

## Schritte

1. Prüfen Sie Workspace und Zugriffsbereich. Mitgliedschaft und `access_files` sind nötig. Eine Ordnerbeschränkung begrenzt den Zugriff auf Ihren Unterbaum. Ausgeblendete Dateien werden herausgefiltert.
2. Bestätigen Sie die aktivierte Workspace-Duplikatsuche. Anfangs ist sie deaktiviert, bis jemand mit der Berechtigung `change_duplicate_scan` sie einschaltet. Fehlt die Einstellung auf der Seite, lassen Sie Inhaber oder Support die Antwort von `/api/duplicates?workspace_id=...` prüfen. `scan_enabled: false` bedeutet, dass noch keine Aussage über Duplikate vorliegt.
3. Warten Sie bei **Ihre Dateien werden geprüft** mindestens einen 15-Sekunden-Abruf und laden Sie dann neu. Der geplante Worker läuft alle zwei Minuten. Die Prüfung neuer Dateien startet daher nicht unbedingt sofort.
4. Vergleichen Sie Dateien außerhalb der optischen Vorschau. Eine Gruppe benötigt gleiche Bytegröße und gleichen Inhaltshash. Ähnliche Bilder, Exporte oder Dokumente mit anderen Metadaten sind keine exakten Treffer.
5. Prüfen Sie die Größe. Ein Lauf nimmt bis zu 100 Kandidaten und insgesamt 384 MiB an. Eine einzelne Datei über 256 MiB gilt für diesen Scan als zu groß. Nach drei erfolglosen Versuchen enden Wiederholungen.
6. Bei mehr als 100 Gruppen zeigt die Seite nur die größten 100. Die Summen gelten weiter für alle Gruppen. Nach Bereinigung rücken kleinere Gruppen nach.
7. Nutzen Sie **Wiederholen** nur bei Seitenladefehlern. Browserwiederholungen umgehen keine Dateigrenzen und setzen erschöpfte Hashversuche nicht zurück.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Seite Duplicates mit zwei Gruppen exakter Kopien und insgesamt 55 MB freigebbarem Speicher." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt Gruppen nach erfolgreicher Hashberechnung, getrennt von laufender Suche und Leerzustand. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Aktuelle Speicherbegrenzung.** Der geplante Scan liest unterstützte D1-Dateizeilen. Workspaces mit Dateidatensätzen oder Objektwarteschlangen ausschließlich im Durable Object werden nicht verarbeitet. Ein leeres Ergebnis kann dort die Implementierungsgrenze statt einzigartiger Inhalte zeigen.

**Angaben zur Eskalation.** Notieren Sie Workspace-ID, betroffene Datei-IDs, Bytegrößen, Uploadzeiten und den genauen Ladefehler. Halten Sie auch fest, ob **Ihre Dateien werden geprüft** weiterhin angezeigt wird. Laden Sie große Dateien nicht immer wieder zum Auslösen der Hashberechnung hoch. Das belegt zusätzlichen Speicher, ohne die Dateigrenze des Scans zu ändern.

## Erwartetes Ergebnis

Geeignete bytegleiche Dateien erscheinen gemeinsam. Andernfalls zeigt die Prüfung, ob eine ausgeschaltete Suche, der Zugriffsbereich, Sichtbarkeit, Größe, erschöpfte Versuche, eine nicht unterstützte Speicherablage oder tatsächliche Byteunterschiede die Ursache sind.

## Weitere Anleitungen

- [Exakte Duplikate nach der Suche verstehen](/files/review-duplicates)
- [Dateien nach der Duplikatprüfung zurückholen](/files/restore-deleted)
