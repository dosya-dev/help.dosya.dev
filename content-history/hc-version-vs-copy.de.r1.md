---
{
  "articleId": "hc-version-vs-copy",
  "locale": "de",
  "revision": 1,
  "title": "Dateiversion und Dateikopie unterscheiden",
  "summary": "Unterscheiden Sie neue Version und Kopie anhand von Datei-ID, Ordnerpfad, eigenem Verlauf, hochladender Person, Herkunft und späteren Bearbeitungsverläufen.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts und apps/api/src/pages/api/files/[id]/copy.ts geprüft. Produktivverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "Version oder Kopie",
    "Aktionen im Versionsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Eine Version gehört zu einer Datei-ID und einem Versionsverlauf. **Kopieren** erstellt einen weiteren Dateidatensatz mit eigener ID und eigenem künftigem Verlauf, auch wenn beide anfangs identische Daten und Namen haben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Übersicht in heller und dunkler Darstellung: zwei gleichnamige Datensätze finden, ihre Details und Versionsverläufe vergleichen und die Kopie bestimmen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht nutzt die beständige Datensatzidentität statt allein des Dateinamens. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie beide infrage kommenden Datensätze. Notieren Sie ihren jeweiligen Ordner- oder Gruppenkontext und öffnen Sie sie getrennt, damit Sie gleichnamige Dateien bei der Prüfung nicht verwechseln.
2. Vergleichen Sie die Datei-IDs über Datei-URL oder Informationsansicht. Verschiedene IDs belegen getrennte Datensätze. Versionszeilen ändern nie die ID ihrer zugehörigen Datei.
3. Öffnen Sie für jeden Datensatz **Versionen**. Eine hochgeladene Ersatzdatei erweitert einen Verlauf. Eine Kopie beginnt einen eigenen Verlauf und entwickelt sich unabhängig.
4. Vergleichen Sie ergänzend **Erstellt**, **Geändert**, **Hochgeladen von** und **Herkunft**. Kopieren erhält intern Quellzeitstempel und Inhaltshash, erfasst aber den kopierenden Client und die ausführende Person für den neuen Datensatz.
5. Testen Sie nur bei Bedarf: Laden Sie eine winzige Ersatzdatei in die bekannte, entbehrliche Kopie hoch. Prüfen Sie, ob nur ihre Versionsanzahl steigt.
6. Entfernen Sie nach der Zuordnung den Testdatensatz oder stellen Sie dessen frühere Daten wieder her. Löschen Sie keinen der beiden Datensätze endgültig, bevor ID und Verlauf eindeutig zugeordnet sind.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versionsbereich einer Datei-ID mit einem Verlauf aus drei Zeilen von v1 bis v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Jede Zeile in diesem Detailbereich gehört zu einem Dateidatensatz. Eine Kopie hat einen eigenen Detailbereich und eine andere Datei-ID. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Verschieben ist eine weitere Aktion.** Es ändert nur den Ordnerverweis desselben Dateidatensatzes. ID und Versionsverlauf bleiben bestehen. Kopieren erstellt einen weiteren Datensatz. Mit „Neue Version hochladen“ hängen Sie Daten an den bestehenden Datensatz an.

## Erwartetes Ergebnis

Anhand von IDs und Versionsverläufen erkennen Sie, welcher Datensatz den ursprünglichen Verlauf fortsetzt und welcher die unabhängige Kopie ist. Gleiche Namen oder Daten allein sind dafür kein Beleg.

## Weitere Anleitungen

- [Vollständigen Versionsverlauf einer Datei prüfen](/files/version-history)
- [Angaben zu Identität und Speicherort lesen](/files/file-details)