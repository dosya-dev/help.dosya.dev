---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "de",
  "revision": 1,
  "title": "Exakte Duplikate auf dem Mobilgerät prüfen",
  "summary": "Prüfen Sie inhaltsgleiche mobile Dateien, behalten Sie die neueste Kopie, beachten Sie die Anzeigegrenze von 100 Gruppen und verschieben Sie gewählte Duplikate sicher in den Papierkorb.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts und apps/api/src/pages/api/duplicates.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Mobile Duplikatprüfung",
    "Mobile Dateiwerkzeuge",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
**Duplikate** gruppiert Dateien nach Inhaltshash; gleiche Namen allein bilden keine Gruppe. Die Ansicht gilt nur für den aktiven Workspace. Solange Hashes noch berechnet werden, kann die Liste unvollständig sein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="Duplikatprüfung: Inhaltshash-Gruppen, newest-Markierungen und Ordnerpfade, All but newest, Warnung, dass keine Kopie verbleibt, und Move to trash." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Duplikatprüfung: Warten Sie auf die Hashberechnung, prüfen Sie jede inhaltsgleiche Gruppe und behalten Sie die neueste Kopie oder wählen Sie manuell. Prüfen Sie freigebbare Bytes und legen Sie die Auswahl in den Papierkorb. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Innerhalb jeder Gruppe stehen neueste Dateien zuerst. Die erste trägt **neueste**; jeder Eintrag zeigt seinen Ordnerpfad oder **Workspace-Stammordner**.

## Schritte

1. Prüfen Sie den Workspace im Kopfbereich. Öffnen Sie **Einstellungen** → **Duplikate**.
2. Bei **Noch werden _N_ Dateien gescannt. Die Liste füllt sich weiter.** warten Sie den Abfragezyklus von 15 Sekunden ab und lassen Sie die Hashes weiterberechnen.
3. Prüfen Sie je sichtbarer Gruppe Dateiname, Kopienzahl, freigebbare Bytes, Ordnerpfade und **neueste**.
4. Wählen Sie einzelne Kopien oder mit **Neueste behalten** die älteren Kopien aller sichtbaren Gruppen.
5. Prüfen Sie die Anzahl der ausgewählten Dateien und ihre Gesamtgröße in Bytes. Sind alle Kopien einer Gruppe gewählt, lesen Sie die Warnung, dass keine Kopie bleibt.
6. Wählen Sie **Papierkorb**, bestätigen Sie **In Papierkorb legen** und prüfen Sie Meldung und neu geladene Dateiliste.

### Anzeige- und Löschgrenzen

Der Server liefert die 100 größten Gruppen und die tatsächliche Gesamtzahl. Bei mehr steht dort **Die 100 größten von _N_ Gruppen werden angezeigt. Wenn Sie diese bereinigen, rücken die übrigen nach.**

Löschanfragen werden in Blöcken von 500 Datei-IDs gesendet. Gewählte Dateien landen im Papierkorb, statt sofort gelöscht zu werden. **_N_ in den Papierkorb verschoben** erscheint erst nach allen Blöcken; der aktuelle Anfrageweg liefert keine Teilerfolgszahl.

Scheitert ein späterer Block, zeigt Dosya den Anfragefehler oder ohne genaue Meldung **Diese Dateien konnten nicht in den Papierkorb verschoben werden.**. Die Duplikatabfrage wird erneuert, da frühere Blöcke schon Dateien verschoben haben können. Wiederholen Sie die gesamte alte Auswahl erst nach Prüfung des Rests. **Duplikate konnten nicht geprüft werden.** bietet **Erneut versuchen** und unterscheidet sich von **Keine Duplikate / In diesem Workspace ist keine Datei doppelt gespeichert.** Die API liefert bei deaktiviertem Duplikatscan auch `scan_enabled: false`; die veröffentlichte mobile Zuordnung verwirft das Feld. Daher erscheint **Keine Duplikate** sowohl bei einem aktiven Scan ohne Duplikatfunde als auch bei einem nie gescannten Workspace. Prüfen Sie außerhalb dieser Ansicht die Einstellung für den Duplikatscan des Workspace, bevor Sie eine leere Liste als Beweis fehlender Duplikate ansehen.

## Erwartetes Ergebnis

Nur bestätigte Datei-IDs landen im Papierkorb, gewählte Bytes werden zurückgewinnbar und die Duplikatliste wird erneuert. Mit **Neueste behalten** bleibt mindestens eine Kopie. Manuell alle Kopien auszuwählen ist nur nach ausdrücklicher Warnung erlaubt.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Duplikate prüfen](/files/review-duplicates)
