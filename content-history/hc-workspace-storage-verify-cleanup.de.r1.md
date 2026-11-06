---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "de",
  "revision": 1,
  "title": "Speicher nach der Bereinigung prüfen",
  "summary": "Prüfen Sie freigegebenen Workspace-Speicher nach endgültigem Löschen. Trennen Sie Papierkorb vom Entfernen und gleichen Sie Versionen und parallele Änderungen ab.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx und apps/api/src/lib/upload/measured-quota.ts geprüft. Keine Produktionsdatei gelöscht.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "Workspace-Speicherbereinigung prüfen",
    "Workspace-Speichersteuerung",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Papierkorb senkt `storage_used_bytes` nicht. Speicher wird erst frei, wenn das gespeicherte Objekt und die berechneten Versionen endgültig entfernt wurden. Das lässt sich nicht rückgängig machen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ausgangsbelegung, nach Papierkorb unveränderter Speicher, endgültige Löschung und abgeglichene neue Bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie die Ausgangsbelegung. Entfernen Sie nur geprüfte Papierkorbeinträge endgültig und gleichen Sie neue Summen mit entfernten Bytes und parallelen Änderungen ab. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Wählen Sie nur Entbehrliches. Notieren Sie zuvor Datei- und Versionsgrößen.
- Pausieren Sie Uploads, Kopien, Importe und neue Versionen während der Messung oder berücksichtigen Sie sie.
- Eine endgültige Löschung lässt sich nicht rückgängig machen: Datei, Versionen, Freigabekontext, Kommentare und zugehöriger Verlauf sind danach nicht wiederherstellbar.

## Schritte

1. Notieren Sie vor der Bereinigung die belegten Bytes in der Speicheransicht des Ziel-Workspace.
2. Verschieben Sie das Element in den Papierkorb und prüfen Sie, ob die Belegung unverändert bleibt.
3. Prüfen Sie die Auswahl erneut, einschließlich aller Ordner sowie der darin enthaltenen Dateien und gespeicherten Versionen.
4. Wählen Sie endgültiges Löschen oder leeren Sie den Papierkorb. Bestätigen Sie, dass die Löschung endgültig ist.
5. Warten Sie, bis die Elemente entfernt und die Zähler aktualisiert sind. Laden Sie Workspace- und Kontoansichten neu.
6. Ziehen Sie den neuen Wert vom Ausgangswert ab. Gleichen Sie das Ergebnis mit entfernten Bytes und parallelen Speicheränderungen ab.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referenz zur Speicherprüfung nach Bereinigung: dosya-Aufteilung zeigt belegte und freie Workspace-Kapazität." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referenz zur Speicherprüfung nach Bereinigung: Die dosya-Aufteilung zeigt belegte und verfügbare Workspace-Kapazität. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was Kapazität freigibt

Im Papierkorb bleiben Inhalte wiederherstellbar und zählen deshalb weiter. Endgültiges Entfernen löscht Objekte, Dateizeilen und zugehörige Versionen. Danach sinkt der Workspace-Zähler, aber nie unter null. Auch das Bereinigen aufbewahrter Versionen kann unabhängig Bytes freigeben.

Gesamtsummen können gerundet sein. Kontingentangaben aus dem Cache können bis zu 60 Sekunden veraltet sein. Vergleichen Sie genaue Größen daher in einem Zeitraum ohne parallele Schreibvorgänge.

## Erwartetes Ergebnis

Nach dem Verschieben in den Papierkorb bleibt die Belegung unverändert. Erst endgültiges Entfernen senkt sie. Der Unterschied lässt sich durch gelöschte Versionen und parallele Schreibaktionen erklären.

## Fehlerbehebung

**Belegung unverändert.** Prüfen Sie, ob das Element endgültig gelöscht wurde oder noch im Papierkorb liegt. Laden Sie nach Ende der Cachefrist für das Kontingent neu.

**Weniger frei als die sichtbare Dateigröße.** Prüfen Sie verbleibende Versionen oder Ordnerinhalte und neue Uploads.

**Mehr frei als erwartet.** Möglicherweise wurden parallel Versionen entfernt oder ein anderer Admin hat eine Bereinigung vorgenommen. Prüfen Sie Aktivitätszeitstempel und genaue Elementdatensätze.

## Weitere Anleitungen

- [Speicherzuteilung prüfen](/workspaces/storage-allocation)
- [Speichernutzung verstehen](/uploading/storage-usage)
