---
{
  "articleId": "hc-version-compare-details",
  "locale": "de",
  "revision": 1,
  "title": "Einträge im Dateiversionsverlauf vergleichen",
  "summary": "Vergleichen Sie vor dem Wiederherstellen Versionsnummer, Aktualitätsstatus, genauen Zeitstempel, Größe, hochladende Person und Vorschauinhalt. Erfahren Sie, welche Angaben fehlen.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts und apps/api/src/pages/api/files/[id]/versions/restore.ts geprüft. Produktivverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: Sperrprüfung übergeordneter Ordner und fehlende separate Metadatenprüfung der eigenen Dateisperre in apps/api/src/pages/api/files/[id]/versions.ts und versions.folder-lock.unit.test.ts bestätigt. Verlaufsmetadaten vom Datenzugriff unterschieden. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Aktion im Produktivbetrieb.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "Versionseinträge vergleichen",
    "Aktionen im Versionsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
Der Tab **Versionen** der Vorschau listet die neueste Version zuerst. Jede Zeile zeigt Versionsnummer, Datengröße, lokales Datum und Uhrzeit sowie die hochladende Person, sofern bekannt. Nur die aktuelle oberste Zeile trägt **Neueste**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Übersicht in heller und dunkler Darstellung: Versions öffnen, nummerierte Zeilen vergleichen, ältere Fassung ansehen und ohne Wiederherstellung zu Latest zurückkehren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Der Vergleich nutzt die Metadaten und Vorschauaktionen des aktuellen Detailbereichs. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Dateivorschau und blenden Sie den Detailbereich ein. Auf schmalen Bildschirmen öffnet er sich am unteren Bildschirmrand.
2. Wählen Sie **Versionen**. Die Anzahl umfasst auch die implizite erste Version, selbst wenn eine unveränderte Datei keinen historischen Datenbankeintrag hat.
3. Vergleichen Sie `vN`, Größe, Datum, Uhrzeit und hochladende Person. Der Bereich zeigt weder Änderungszusammenfassung, Prüfsumme, Dateinamen je Fassung noch einen direkten Vergleich nebeneinander.
4. Wählen Sie eine ältere Zeile, um ihre Daten anzusehen. Bei mehreren Versionen können Sie ↑ und ↓ nutzen. Die ausgewählte Zeile wird hervorgehoben.
5. Vergleichen Sie den Vorschauinhalt mit **Neueste**. Kommentare können einer Version zugeordnet sein. Die Versionszeile fasst diese Kommentare aber nicht zusammen.
6. Kehren Sie zur obersten Zeile **Neueste** zurück, wenn Sie nur vergleichen wollten. Wählen Sie **Wiederherstellen** nur, um aus älteren Daten eine neue aktuelle Version zu erstellen.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versionsbereich für meeting-notes.txt mit v3 Latest, den Zeilen v2 und v1, Größen, Zeitstempeln, hochladender Person und Restore-Schaltflächen." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot des Detailbereichs zeigt alle Felder, anhand derer Sie zwischen drei Fassungen wählen können. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Zugriffsregeln.** Der Verlauf erfordert Workspace-Mitgliedschaft, Zugriff auf die Dateiseite, passenden Ordnerzugriff und Sichtbarkeit. Eine vollständige Sperre eines übergeordneten Ordners blockiert den Verlauf, bis dieser für die anfragende Person entsperrt ist. Der Versionslisten-Endpunkt prüft beim Metadatenabruf eine vollständige Sperre der Datei selbst nicht gesondert. Vorschau und Download folgen weiterhin den Regeln für Dateidatenzugriff.

## Erwartetes Ergebnis

Sie erkennen die gewünschte Fassung anhand von Versionsnummer, Zeitstempel, Größe, hochladender Person und tatsächlichem Vorschauinhalt. Die aktuelle Version bleibt bis zur bewussten Wiederherstellung unverändert.

## Weitere Anleitungen

- [Vollständige Anleitung zum Versionsverlauf nutzen](/files/version-history)
- [Aktuelle Dateimetadaten prüfen](/files/file-details)